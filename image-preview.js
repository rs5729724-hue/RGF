const previewLinks = document.querySelectorAll('.image-preview-link');
if (previewLinks.length && typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function') {
  document.body.insertAdjacentHTML('beforeend', "\u003cdialog id=\"image-preview\" aria-label=\"Enlarged gallery image\"\u003e\n  \u003cform method=\"dialog\"\u003e\u003cbutton autofocus\u003eClose\u003c/button\u003e\u003c/form\u003e\n  \u003cimg alt=\"\"\u003e\n\u003c/dialog\u003e");
  const preview = document.getElementById('image-preview');
  const enlarged = preview.querySelector('img');

  previewLinks.forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlarged.alt = link.dataset.previewAlt || link.querySelector('img').alt;
      enlarged.src = link.href;
      preview.showModal();
    });
  });

  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });
}
