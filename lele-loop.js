(() => {
  const stage = document.querySelector('.lele-stage');
  if (!stage) return;
  const portrait = stage.querySelector('img');
  const control = stage.querySelector('button');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const still = portrait.getAttribute('src');
  let active = false;
  let clip = '';
  let pending = 0;

  function setPlaying(value) {
    active = Boolean(value && clip);
    portrait.setAttribute('src', active ? clip : still);
    stage.classList.toggle('is-playing', active);
    control.setAttribute('aria-label', active ? 'Ferma l’animazione di Lele' : 'Avvia l’animazione di Lele');
    control.title = active ? 'Ferma l’animazione' : 'Avvia l’animazione';
  }

  function preload(url) {
    return new Promise(resolve => {
      const probe = new Image();
      probe.onload = () => resolve(url);
      probe.onerror = () => resolve('');
      probe.src = url;
    });
  }

  async function start(gesture = false) {
    const sequence = ++pending;
    if (reduce.matches && !gesture) return;
    if (!clip) clip = await preload('./lele-scritta.webp') || await preload('./Lele-occhiali-Silence.gif');
    if (clip && sequence === pending && (gesture || !reduce.matches)) setPlaying(true);
  }

  control.hidden = false;
  control.addEventListener('click', () => {
    if (active) { pending++; setPlaying(false); }
    else start(true);
  });
  reduce.addEventListener?.('change', () => {
    if (reduce.matches) { pending++; setPlaying(false); }
  });
  if (!reduce.matches) start();
})();
