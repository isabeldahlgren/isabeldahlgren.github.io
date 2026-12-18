const paragraphs = [];
const breaks = new Set();
const letter = document.querySelector('#letter');
function render(focus=null) {
  letter.replaceChildren();
  let i = 0;
  for (const words of paragraphs) {
    const paragraph = document.createElement('p');
    letter.append(paragraph);
    for (const word of words) {
      const index = i++;
      const b = document.createElement('button'); b.textContent = word;
      b.className = breaks.has(index) ? 'word break' : 'word';
      b.setAttribute('aria-label',`${breaks.has(index)?'Mend':'Break'} after “${word}”`);
      b.setAttribute('aria-pressed',String(breaks.has(index))); b.dataset.index=index;
      b.onclick=()=>{breaks.has(index)?breaks.delete(index):breaks.add(index);render(index)};
      paragraph.append(b); if(breaks.has(index)) paragraph.append(document.createElement('br'));
    }
  }
  document.querySelector('#status').textContent=breaks.size?`${breaks.size} break${breaks.size===1?'':'s'}. No words changed.`:'';
  if(focus!==null) letter.querySelector(`[data-index="${focus}"]`).focus({preventScroll:true});
}
document.querySelector('#reset').onclick = () => { breaks.clear(); render(); };

async function loadLetter() {
  const response = await fetch('text.md');
  if (!response.ok) throw new Error(`text.md returned ${response.status}`);
  const [heading, ...blocks] = (await response.text()).trim().split(/\r?\n/);
  const title = heading.replace(/^#\s+/, '').trim();
  document.title = title;
  document.querySelector('h1').textContent = title;
  for (const block of blocks.join('\n').trim().split(/\n[ \t]*\n+/)) {
    if (block.trim()) paragraphs.push(block.trim().split(/\s+/));
  }
  render();
}

loadLetter().catch(error => {
  console.error(error);
  document.querySelector('#status').textContent = 'Could not load text.md.';
});
