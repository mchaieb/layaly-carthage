{
  const root = document.querySelector('.ask-root');
  if (root) {
    const launcher = root.querySelector('.ask-launch');
    const panel = root.querySelector('dialog');
    if (typeof panel?.showModal === 'function') {
      const choices = [...panel.querySelectorAll('[data-ask-topic]')];
      const answers = [...panel.querySelectorAll('[data-ask-answer]')];
      function choose(topic) {
        choices.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.askTopic === topic)));
        answers.forEach(el => { el.hidden = el.dataset.askAnswer !== topic; });
      }
      launcher.addEventListener('click', () => { choose(''); panel.showModal(); });
      panel.querySelector('.ask-close').addEventListener('click', () => panel.close());
      panel.addEventListener('close', () => launcher.focus());
      choices.forEach(el => el.addEventListener('click', () => choose(el.dataset.askTopic)));
      root.querySelector('.sticky-wa').hidden = true;
      launcher.hidden = false;
    }
  }
}
