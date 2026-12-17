const scoreDisplay = document.querySelector('#score');
const bestDisplay = document.querySelector('#best');
const tap = document.querySelector('#tap');
const key = 'tap-attack.best';
let score = 0;
let best = 0;

function loadBest() {
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isSafeInteger(saved)) best = Math.max(best, saved);
  } catch {
    // Storage may be disabled. Keep the record for this session.
  }
  bestDisplay.textContent = best;
}

loadBest();
window.addEventListener('storage', loadBest);

function showPoint() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const point = document.createElement('span');
  point.className = 'point';
  point.textContent = '+1';
  point.ariaHidden = 'true';
  point.style.left = score % 2 ? '87%' : '-4%';
  tap.parentElement.append(point);
  const animation = point.animate([
    { transform: 'translateY(12px)' },
    { transform: 'translateY(-48px)', opacity: 0 }
  ], { duration: 440, easing: 'ease-out' });
  animation.onfinish = () => point.remove();
}

tap.addEventListener('click', () => {
  scoreDisplay.textContent = ++score;
  if (score > best) {
    bestDisplay.textContent = best = score;
    try {
      localStorage.setItem(key, String(best));
    } catch {
      // Continue playing when storage is unavailable.
    }
  }
  showPoint();
});

document.querySelector('#reset').addEventListener('click', () => {
  score = 0;
  scoreDisplay.textContent = score;
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.error);
}
