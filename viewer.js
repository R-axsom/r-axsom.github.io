const viewer = document.querySelector('.viewer');
if (viewer) {
  const model = viewer.querySelector('.model');
  const print = viewer.querySelector('.print');
  const controls = viewer.querySelector('.rotate');
  const caption = viewer.querySelector('.viewer-caption');
  const modes = [...viewer.querySelectorAll('[data-mode]')];
  const cache = new Map();
  let frame = 0;
  let dragStart;
  const url = index => 'assets/angle-' + String(index).padStart(2,'0') + '.webp';
  function preload() {
    for (let i = 1; i < 36; i++) {
      if (cache.has(i)) continue;
      const image = new Image();
      image.src = url(i);
      cache.set(i, image);
    }
  }
  function turn(value) {
    frame = (value % 36 + 36) % 36;
    model.src = url(frame);
  }
  modes.forEach(button => button.addEventListener('click', () => {
    const showPrint = button.dataset.mode === 'print';
    modes.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    model.hidden = showPrint;
    print.hidden = !showPrint;
    controls.hidden = showPrint;
    caption.textContent = showPrint ? 'Finished test print · side view' : 'Drag to rotate the model';
  }));
  controls.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    preload();
    turn(frame + Number(button.dataset.step));
  }));
  model.addEventListener('pointerdown', event => {
    preload();
    dragStart = { x: event.clientX, frame };
    model.setPointerCapture(event.pointerId);
  });
  model.addEventListener('pointermove', event => {
    if (dragStart) turn(dragStart.frame + Math.round((event.clientX - dragStart.x) / 8));
  });
  model.addEventListener('lostpointercapture', () => { dragStart = undefined; });
  viewer.addEventListener('pointerenter',preload,{once:true});
}
