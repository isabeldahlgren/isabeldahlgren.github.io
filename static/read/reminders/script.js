'use strict';

(async () => {
  const poem = document.querySelector('#poem');
  try {
    const response = await fetch('text.md', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load text.md (${response.status})`);
    const source = (await response.text()).replace(/<!--[\s\S]*?-->/g, '');
    const title = source.match(/^# (.+)$/m);
    if (title) {
      document.title = title[1];
      document.querySelector('h1').textContent = title[1];
    }
    // Definition anchors, in text.md order. The poem's words stay in text.md.
    const anchors = ['gently', 'neck', 'shoulders', 'warmth', 'fervently', 'bitter', 'cheek', 'tenderness'];
    let definitionIndex = 0;
    const stanzas = source.replace(/^# .*\r?\n?/m, '').trim().split(/\n\s*\n/);
    for (const stanza of stanzas) {
      const paragraph = document.createElement('div');
      paragraph.className = 'stanza';
      const lines = stanza.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const anchor = anchors[definitionIndex];
        const start = anchor ? line.indexOf(anchor) : -1;
        if (start >= 0 && lines[i + 1]?.startsWith('(')) {
          const pair = document.createElement('div');
          pair.className = 'defined-line';
          const verse = document.createElement('p');
          verse.className = 'verse';
          const word = document.createElement('span');
          word.className = 'anchor';
          word.textContent = anchor;
          verse.append(line.slice(0, start), word, line.slice(start + anchor.length));
          const definition = document.createElement('p');
          definition.className = 'definition';
          definition.textContent = lines[++i];
          pair.append(verse, definition);
          definitionIndex++;
          // The two closing instructions descend from the last definition.
          if (definitionIndex === anchors.length) {
            let step = 0;
            while (lines[i + 1]?.startsWith('(')) {
              const closing = document.createElement('p');
              closing.className = `definition ${++step === 1 ? 'step-one' : 'step-two'}`;
              closing.textContent = lines[++i];
              pair.append(closing);
            }
          }
          paragraph.append(pair);
        } else {
          const plain = document.createElement('div');
          plain.className = 'line';
          plain.textContent = line;
          paragraph.append(plain);
        }
      }
      poem.append(paragraph);
    }
    // Follow the word's actual position when its verse wraps or the viewport changes.
    const alignDefinitions = () => {
      for (const pair of poem.querySelectorAll('.defined-line')) {
        const word = pair.querySelector('.anchor');
        const indent = word.getBoundingClientRect().left - pair.getBoundingClientRect().left;
        pair.style.setProperty('--indent', `${Math.max(0, indent)}px`);
      }
    };
    alignDefinitions();
    new ResizeObserver(alignDefinitions).observe(poem);
    document.fonts.ready.then(alignDefinitions);

  } catch (error) {
    poem.textContent = 'The poem could not be loaded. Please reload the page.';
    console.error(error);
  }
})();
