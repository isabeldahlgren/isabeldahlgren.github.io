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
    const stanzas = source.replace(/^# .*\r?\n?/m, '').trim().split(/\n\s*\n/);
    for (const stanza of stanzas) {
      const paragraph = document.createElement('p');
      paragraph.textContent = stanza.trim();
      poem.append(paragraph);
    }
  } catch (error) {
    poem.textContent = 'The poem could not be loaded. Please reload the page.';
    console.error(error);
  }
})();
