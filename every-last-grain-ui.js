document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const play = event.target.closest('[data-grain-play]');
  if (play instanceof HTMLAnchorElement && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
    const stage = play.closest('.grain-stage');
    if (!stage) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Play Every Last Grain';
    frame.src = play.href;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    stage.replaceChildren(frame);
    frame.focus();
    return;
  }
  const launch = event.target.closest('[data-grain-load-video]');
  if (launch instanceof HTMLButtonElement) {
    const template = launch.parentElement?.querySelector('template');
    if (!(template instanceof HTMLTemplateElement)) return;
    const content = template.content.cloneNode(true);
    const player = content.querySelector('iframe');
    launch.replaceWith(content);
    player?.focus();
  }
  const toggle = event.target.closest('[data-grain-ticker-toggle]');
  if (toggle instanceof HTMLButtonElement) {
    const paused = toggle.closest('.grain-ticker').toggleAttribute('data-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    const action = paused ? 'Resume game updates' : 'Pause game updates';
    toggle.setAttribute('aria-label', action);
    toggle.title = action;
    toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  }
});
