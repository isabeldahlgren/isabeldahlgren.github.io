'use strict';

async function loadPoem() {
  const response = await fetch('text.md');
  if (!response.ok) throw new Error('Text unavailable');
  const text = (await response.text()).replace(/^# .+\r?\n/, '').trim();
  const poem = document.querySelector('#poem');
  for (const paragraph of text.split(/\n\s*\n/)) {
    const p = document.createElement('p');
    p.textContent = paragraph.replace(/\s*\n\s*/g, ' ');
    poem.append(p);
  }
}

loadPoem().catch(() => {
  document.querySelector('#poem').textContent = 'The words could not be loaded. Please reload the page.';
});
