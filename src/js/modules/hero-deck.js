const INTERVAL = 6000;

export const initHeroDeck = () => {
  const deck = document.querySelector('.deck');
  if (!deck) return;

  const windows = [...deck.querySelectorAll('.deck-window')];
  const dots = [...document.querySelectorAll('.deck-dot')];
  const caption = document.querySelector('.deck-caption');
  const pauseButton = document.querySelector('.deck-pause');
  const pauseLabel = pauseButton?.querySelector('.visually-hidden');

  let front = 0;
  let timer;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = index => {
    front = (index + windows.length) % windows.length;

    windows.forEach((win, i) => {
      const pos = (i - front + windows.length) % windows.length;
      win.dataset.pos = pos;
      win.tabIndex = pos === 0 ? 0 : -1;
      win.setAttribute('aria-hidden', String(pos !== 0));
    });

    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === front)));
    caption.textContent = windows[front].dataset.caption;
  };

  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    if (!paused) timer = setInterval(() => show(front + 1), INTERVAL);
  };

  const select = index => {
    show(index);
    start();
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));

  windows.forEach((win, i) =>
    win.addEventListener('click', event => {
      if (win.dataset.pos === '0') return;
      event.preventDefault();
      select(i);
    }),
  );

  deck.addEventListener('pointerenter', stop);
  deck.addEventListener('pointerleave', start);
  deck.addEventListener('focusin', stop);
  deck.addEventListener('focusout', start);

  const setPaused = value => {
    paused = value;
    deck.classList.toggle('is-paused', value);
    pauseButton.setAttribute('aria-pressed', String(value));
    pauseLabel.textContent = value ? 'Retomar animação' : 'Pausar animação';
    start();
  };

  pauseButton.addEventListener('click', () => setPaused(!paused));

  show(0);
  setPaused(paused);
};
