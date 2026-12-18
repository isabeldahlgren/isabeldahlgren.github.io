'use strict';
// Edit text.md to change the poem: a # title line, then the paragraph on the page, then ---,
// then what comes out when you type.
(async () => {
  const PAUSE = 2000; // how long you may hesitate, in milliseconds
  const RETURN = 90;  // how quickly each letter then comes back

  const voice = document.querySelector('#voice');
  const field = document.querySelector('#field');
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  const split = text => segmenter
    ? Array.from(segmenter.segment(text), item => item.segment) : Array.from(text);

  let theirs, vision;
  try {
    const response = await fetch('text.md', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load text.md (${response.status})`);
    const [text, answer] = (await response.text()).replace(/^# .*$/m, '').split(/^---\s*$/m).map(part => part.trim());
    if (!text || !answer) throw new Error('text.md needs two texts, separated by ---');
    vision = split(answer.replace(/\s+/g, ' '));
    theirs = split(text.split(/\r?\n\s*\r?\n/).map(p => p.replace(/\s+/g, ' ').trim()).join('\n\n'));
  } catch (error) {
    voice.textContent = 'The text could not be loaded. Please reload the page.';
    console.error(error);
    return;
  }

  const yours = new Array(theirs.length).fill(null); // letters that came out over theirs
  let order = [];       // where you spoke, oldest first
  let position = 0;
  let said = 0;         // how much of the vision has come out
  let lastSpoke = 0;
  let composing = false;

  const before = document.createTextNode('');
  const after = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');
  voice.replaceChildren(before, caret, after);

  function render() {
    const letters = theirs.map((letter, i) => yours[i] ?? letter);
    before.data = letters.slice(0, position).join('');
    after.data = letters.slice(position).join('');
    // Keep the hidden field beside the caret, so phones scroll to the right place.
    field.style.top = `${caret.offsetTop}px`;
  }

  function giveBack(i) {
    yours[i] = null;
    order = order.filter(j => j !== i);
  }

  function speak() {
    while (theirs[position] === '\n') position++;
    if (position >= theirs.length) return;
    giveBack(position);
    yours[position] = vision[said++ % vision.length];
    order.push(position++);
    lastSpoke = performance.now();
  }

  function retract() {
    do { position = Math.max(0, position - 1); } while (position && theirs[position] === '\n');
    if (yours[position] !== null) said = Math.max(0, said - 1);
    giveBack(position);
    lastSpoke = performance.now();
  }

  // The field always holds one invisible character, so that backspace is never lost.
  const SEED = '​';
  let heard = SEED;
  function seed() {
    field.value = heard = SEED;
    field.setSelectionRange(1, 1);
  }

  // Comparing values rather than keys also copes with phone keyboards and input methods.
  function listen() {
    const old = split(heard);
    const now = split(field.value);
    let same = 0;
    while (same < old.length && same < now.length && old[same] === now[same]) same++;
    for (let i = same; i < old.length; i++) retract();
    for (let i = same; i < now.length; i++) speak();
    heard = field.value;
    if (!composing && (!heard.startsWith(SEED) || heard.length > 300)) seed();
    render();
  }

  function move(to) {
    position = Math.max(0, Math.min(theirs.length, to));
    seed();
    render();
  }

  field.addEventListener('compositionstart', () => { composing = true; });
  field.addEventListener('compositionend', () => { composing = false; listen(); });
  field.addEventListener('input', listen);
  field.addEventListener('keydown', event => {
    if (composing) return;
    const steps = { ArrowLeft: -1, ArrowRight: 1, Home: -Infinity, End: Infinity };
    if (event.key in steps) move(position + steps[event.key]);
    else if (!['Enter', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
  });

  // Begin speaking wherever you point.
  voice.addEventListener('click', event => {
    if (!getSelection().isCollapsed) return;
    let node, offset;
    if (document.caretPositionFromPoint) {
      const point = document.caretPositionFromPoint(event.clientX, event.clientY);
      if (point) { node = point.offsetNode; offset = point.offset; }
    } else if (document.caretRangeFromPoint) {
      const range = document.caretRangeFromPoint(event.clientX, event.clientY);
      if (range) { node = range.startContainer; offset = range.startOffset; }
    }
    field.focus({ preventScroll: true });
    if (!node || !voice.contains(node)) return;
    const range = document.createRange();
    range.setStart(voice, 0);
    range.setEnd(node, offset);
    move(split(range.toString()).length);
  });

  // Or simply begin.
  document.addEventListener('keydown', event => {
    if (event.target === document.body && event.key.length === 1
        && !event.metaKey && !event.ctrlKey && !event.altKey) field.focus({ preventScroll: true });
  });

  setInterval(() => {
    if (!order.length || composing || performance.now() - lastSpoke < PAUSE) return;
    giveBack(order[0]);
    if (!order.length) { said = 0; move(0); }
    render();
  }, RETURN);

  window.addEventListener('resize', render);
  seed();
  render();
  field.focus({ preventScroll: true });
})();
