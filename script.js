const intro = document.querySelector('#intro');
const bouquet = document.querySelector('#bouquet');
const openButton = document.querySelector('#open-card');
const againButton = document.querySelector('#again');
const confetti = document.querySelector('#confetti');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Crea piezas de confeti con color, deriva y velocidad ligeramente distintas.
function makeConfetti() {
  confetti.replaceChildren();
  const colors = ['#ffd84d', '#fb8290', '#9c82e8', '#80c986', '#fff2d6'];

  for (let i = 0; i < 44; i++) {
    const piece = document.createElement('span');
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
    piece.style.setProperty('--duration', `${2.4 + Math.random() * 2.2}s`);
    piece.style.animationDelay = `${Math.random() * .45}s`;
    confetti.append(piece);
  }

  // Limpia las piezas cuando ya han terminado de caer.
  window.setTimeout(() => confetti.replaceChildren(), 5200);
}

// Al abrir, CSS anima la solapa y luego desliza la carta hacia arriba.
// Después de esa secuencia cambiamos de escena para mostrar el ramo floreciendo.
openButton.addEventListener('click', () => {
  if (intro.classList.contains('is-opening')) return;
  intro.classList.add('is-opening');
  const revealDelay = reduceMotion ? 50 : 2100;

  window.setTimeout(() => {
    intro.hidden = true;
    intro.classList.remove('is-opening');
    bouquet.hidden = false;
    makeConfetti();
  }, revealDelay);
});

// El botón de volver deja que se repita la animación desde el principio.
againButton.addEventListener('click', () => {
  bouquet.hidden = true;
  intro.hidden = false;
});

