const PhongAnh = (() => {
  const dialog = document.querySelector('#zoom-dialog');
  const viewport = dialog.querySelector('.zoom-viewport');
  const frame = dialog.querySelector('.zoom-frame');
  const percent = dialog.querySelector('.zoom-percent');
  const out = dialog.querySelector('[data-zoom="out"]');
  const reset = dialog.querySelector('[data-zoom="reset"]');
  const plus = dialog.querySelector('[data-zoom="in"]');
  const close = dialog.querySelector('[data-zoom="close"]');
  const scales = [1, 1.25, 1.5, 2, 2.5, 3];
  let step = 0;
  let photo;
  let drag;

  function resize() {
    if (!dialog.open || !photo?.naturalWidth || !viewport.clientWidth || !viewport.clientHeight) return;
    const { clientWidth, clientHeight, scrollLeft, scrollTop } = viewport;
    const x = frame.offsetWidth ? (scrollLeft + clientWidth / 2) / frame.offsetWidth : 0.5;
    const y = frame.offsetHeight ? (scrollTop + clientHeight / 2) / frame.offsetHeight : 0.5;
    const fit = Math.min(clientWidth / photo.naturalWidth, clientHeight / photo.naturalHeight);
    const width = Math.floor(photo.naturalWidth * fit * scales[step]);
    const height = Math.floor(photo.naturalHeight * fit * scales[step]);
    photo.style.width = width + 'px';
    photo.style.height = height + 'px';
    frame.style.width = Math.max(clientWidth, width) + 'px';
    frame.style.height = Math.max(clientHeight, height) + 'px';
    viewport.scrollLeft = frame.offsetWidth * x - clientWidth / 2;
    viewport.scrollTop = frame.offsetHeight * y - clientHeight / 2;
  }

  function zoom(index) {
    step = Math.min(scales.length - 1, Math.max(0, index));
    percent.textContent = Math.round(scales[step] * 100) + '%';
    out.setAttribute('aria-disabled', step === 0);
    plus.setAttribute('aria-disabled', step === scales.length - 1);
    viewport.classList.toggle('is-zoomed', step > 0);
    resize();
  }

  function mo(trigger) {
    const source = trigger.querySelector('img');
    if (!source || dialog.open) return;
    photo = new Image();
    photo.alt = source.alt;
    photo.draggable = false;
    for (const key of ['product', 'color', 'original']) photo.dataset[key] = source.dataset[key];
    photo.addEventListener('load', resize);
    photo.src = source.getAttribute('src');
    frame.replaceChildren(photo);
    frame.style.width = '';
    frame.style.height = '';
    dialog.showModal();
    viewport.scrollTop = viewport.scrollLeft = 0;
    zoom(0);
    if (Number(photo.dataset.color)) AnhMau.apply(photo);
    close.focus();
  }

  out.addEventListener('click', () => zoom(step - 1));
  reset.addEventListener('click', () => zoom(0));
  plus.addEventListener('click', () => zoom(step + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    frame.replaceChildren();
    photo = null;
    drag = null;
    viewport.classList.remove('is-dragging');
  });
  dialog.addEventListener('keydown', event => {
    const actions = { '+': step + 1, '=': step + 1, '-': step - 1, '0': 0 };
    if (event.ctrlKey || event.metaKey || !Object.hasOwn(actions, event.key)) return;
    event.preventDefault();
    zoom(actions[event.key]);
  });

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || step === 0) return;
    if (!event.target.closest('img')) return;
    drag = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-dragging');
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag) return;
    viewport.scrollLeft = drag.left - event.clientX + drag.x;
    viewport.scrollTop = drag.top - event.clientY + drag.y;
  });
  viewport.addEventListener('lostpointercapture', () => {
    drag = null;
    viewport.classList.remove('is-dragging');
  });
  new ResizeObserver(resize).observe(viewport);
  return { mo };
})();
