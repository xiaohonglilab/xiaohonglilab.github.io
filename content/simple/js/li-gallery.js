/* New gallery only. Without dialog support the links still open the original photographs. */
(() => {
  const viewer = document.getElementById('li-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const links = Array.from(document.querySelectorAll('#li-albums .li-open'));
  const photo = viewer.querySelector('img');
  const caption = document.getElementById('li-caption');
  const original = document.getElementById('li-original');
  const close = document.getElementById('li-close');
  let current = 0;
  let previousFocus;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    photo.src = original.href = link.href;
    photo.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption;
    document.getElementById('li-count').textContent = (current + 1) + ' / ' + links.length;
  }
  links.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    previousFocus = link;
    show(i);
    viewer.showModal();
    close.focus({preventScroll:true});
  }));
  document.getElementById('li-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('li-next').addEventListener('click', () => show(current + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => { if(previousFocus) previousFocus.focus({preventScroll:true}); });
  viewer.addEventListener('keydown', event => {
    if(event.key === 'ArrowLeft') show(current - 1);
    if(event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
})();
