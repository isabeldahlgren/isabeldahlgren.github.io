"use strict";

async function loadPoem() {
  const response = await fetch('text.md');
  if (!response.ok) throw new Error('Text unavailable');
  const text = (await response.text()).replace(/<!--[^]*?-->/g, '');
  document.querySelector('#poem').textContent = text.replace(/^# .+\r?\n/, '').trim();
}

loadPoem().catch(() => {
  document.querySelector('#poem').textContent = 'The words could not be loaded. Please reload the page.';
});
