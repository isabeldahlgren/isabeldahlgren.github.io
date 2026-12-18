fetch('text.md')
  .then(response => {
    if (!response.ok) throw new Error('Could not load poem');
    return response.text();
  })
  .then(text => {
    const title = text.match(/^# (.+)$/m);
    if (title) {
      document.title = title[1];
      document.querySelector('h1').textContent = title[1];
    }
    document.getElementById('poem').textContent = text.replace(/^# .+\r?\n/, '').trim();
    document.getElementById('load-status').remove();
  })
  .catch(() => {
    const status = document.getElementById('load-status');
    status.textContent = 'Could not load the poem. ';
    const link = document.createElement('a');
    link.href = 'text.md';
    link.textContent = 'Read the text';
    status.append(link);
  });
