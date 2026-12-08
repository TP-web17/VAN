document.documentElement.classList.add('js-ready');

const button = document.querySelector('#kiss-button');
const hearts = document.querySelector('.hearts');
const toast = document.querySelector('.toast');
const progress = document.querySelector('.scroll-progress span');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let toastTimer;

function updateProgress() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  const amount = range > 0 ? (window.scrollY / range) * 100 : 0;
  progress.style.width = `${amount}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
  reveals.forEach((item) => observer.observe(item));
} else {
  reveals.forEach((item) => item.classList.add('is-visible'));
}

button.addEventListener('click', () => {
  if (!reduceMotion.matches) sendHearts();
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2200);
});

function sendHearts() {
  for (let index = 0; index < 16; index += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = Math.random() > 0.5 ? '♡' : '♥';
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.setProperty('--duration', `${2 + Math.random() * 1.5}s`);
    heart.style.setProperty('--drift', `${-55 + Math.random() * 110}px`);
    heart.style.fontSize = `${13 + Math.random() * 13}px`;
    hearts.append(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
}
