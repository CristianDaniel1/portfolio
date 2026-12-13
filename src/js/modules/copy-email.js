const FEEDBACK_DURATION = 2000;

export const initCopyEmail = () => {
  const button = document.querySelector('#copy-email');
  const label = button?.querySelector('.contact-copy-label');
  const status = document.querySelector('#copy-status');
  if (!button || !label || !status) return;

  const defaultLabel = label.textContent.trim();
  let resetTimer;

  const showFeedback = (message, copied) => {
    label.textContent = message;
    status.textContent = message;
    button.classList.toggle('is-copied', copied);

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = defaultLabel;
      status.textContent = '';
      button.classList.remove('is-copied');
    }, FEEDBACK_DURATION);
  };

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      showFeedback('E-mail copiado', true);
    } catch {
      showFeedback('Não foi possível copiar', false);
    }
  });
};
