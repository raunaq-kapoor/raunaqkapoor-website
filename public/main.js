document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

const reveal = (el) => el.classList.add('in');
const items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach(reveal);
}
