const btn = document.getElementById('backToTop');
const progressCircle = btn.querySelector('.progress');
const circumference = 2 * Math.PI * 20;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let lastProgress = -1;

function update() {
  const doc = document.documentElement;
  const scrolled = window.scrollY ?? window.pageYOffset ?? doc.scrollTop;
  const scrollable = doc.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrolled / scrollable)) : 0;

  if (Math.abs(progress - lastProgress) > 0.01) {
    progressCircle.style.strokeDashoffset = circumference * (1 - progress);
    lastProgress = progress;
  }

  btn.classList.toggle('visible', scrolled > 300);
}

window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update, { passive: true });

btn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion.matches ? 'auto' : 'smooth'
  });
});

update();
