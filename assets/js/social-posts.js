(() => {
  const dialog = document.getElementById('social-post-dialog');
  if (!dialog) return;
  const content = document.getElementById('social-post-content');
  let trigger;
  let previousOverflow = '';
  document.querySelectorAll('[data-post-src]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      const frame = document.createElement('iframe');
      frame.src = button.dataset.postSrc;
      frame.title = button.dataset.postTitle;
      frame.width = '500';
      frame.height = button.dataset.postHeight;
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      document.getElementById('social-post-title').textContent = button.dataset.postTitle;
      content.replaceChildren(frame);
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      dialog.querySelector('button').focus();
    });
  });
  dialog.querySelector('[data-close-social]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    content.replaceChildren();
    document.body.style.overflow = previousOverflow;
    trigger?.focus();
  });
})();
