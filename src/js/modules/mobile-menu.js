const MOBILE_QUERY = '(max-width: 860px)';

export const initMobileMenu = () => {
  const menu = document.querySelector('.nav-list');
  if (!menu?.hidePopover) return;

  const close = () => {
    if (menu.matches(':popover-open')) menu.hidePopover();
  };

  menu.addEventListener('click', ({ target }) => {
    if (target.closest('.nav-link')) close();
  });

  window.matchMedia(MOBILE_QUERY).addEventListener('change', ({ matches }) => {
    if (!matches) close();
  });
};
