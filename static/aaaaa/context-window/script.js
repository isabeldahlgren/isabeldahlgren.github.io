'use strict';

const field = document.querySelector('#window');
let x = 0;
let y = 0;

function reveal(nextX, nextY) {
  const width = field.clientWidth;
  const height = field.clientHeight;
  const size = Math.min(250, width, height);
  x = Math.max(size / 2, Math.min(width - size / 2, nextX));
  y = Math.max(size / 2, Math.min(height - size / 2, nextY));
  field.style.setProperty('--top', `${y - size / 2}px`);
  field.style.setProperty('--right', `${width - x - size / 2}px`);
  field.style.setProperty('--bottom', `${height - y - size / 2}px`);
  field.style.setProperty('--left', `${x - size / 2}px`);
  field.classList.add('is-active');
  field.classList.remove('is-hidden');
}

function point(event) {
  const bounds = field.getBoundingClientRect();
  reveal(event.clientX - bounds.left, event.clientY - bounds.top);
}

field.addEventListener('pointermove', point);
field.addEventListener('pointerdown', point);
field.addEventListener('pointerleave', () => field.classList.add('is-hidden'));
field.addEventListener('focus', () => reveal(x, y));
field.addEventListener('blur', () => field.classList.add('is-hidden'));
field.addEventListener('keydown', event => {
  const steps = { ArrowLeft: [-32, 0], ArrowRight: [32, 0], ArrowUp: [0, -32], ArrowDown: [0, 32] };
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  reveal(x + step[0], y + step[1]);
  const bounds = field.getBoundingClientRect();
  const screenY = bounds.top + y;
  if (screenY > innerHeight - 140) window.scrollBy(0, screenY - innerHeight + 140);
  if (screenY < 140) window.scrollBy(0, screenY - 140);
});
window.addEventListener('resize', () => {
  const hidden = field.classList.contains('is-hidden');
  reveal(x, y);
  field.classList.toggle('is-hidden', hidden);
});
// text.md: a # title, then the portrait's paragraphs separated by blank lines.
fetch('text.md', { cache: 'no-store' })
  .then(response => { if (!response.ok) throw new Error(`Could not load text.md (${response.status})`); return response.text(); })
  .then(source => {
    const body = source.replace(/^# .*$/m, '').replace(/<!--[\s\S]*?-->/g, '').trim();
    for (const paragraph of body.split(/\r?\n\s*\r?\n/)) {
      const p = document.createElement('p');
      p.textContent = paragraph.replace(/\r?\n/g, ' ');
      document.querySelector('#portrait').append(p);
    }
    reveal(field.clientWidth / 2, 125);
  })
  .catch(error => console.error(error));
