const ACTIVE_LINE = 0.4;

export const initActiveLink = () => {
  const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  if (!sections.length) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const line = window.innerHeight * ACTIVE_LINE;

    let current = atBottom ? sections.at(-1) : null;
    if (!current) {
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section;
      }
    }

    for (const link of links) {
      link.toggleAttribute('aria-current', link.hash === `#${current?.id}`);
    }
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
};
