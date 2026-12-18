const poem = document.querySelector('.poem');

readWork().then(({ title, intro }) => {
  document.title = document.querySelector('h1').textContent = title;
  poem.textContent = intro;
}).catch(() => {
  poem.textContent = 'The text could not be loaded.';
});
