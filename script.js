// =========================================================
//  Animace a interakce webu
// =========================================================

// 1) Úvodní loader: po načtení stránky odjede nahoru
document.body.classList.add('is-loading');
function hideLoader() {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-loaded');
}
window.addEventListener('load', () => setTimeout(hideLoader, 700));
setTimeout(hideLoader, 3000); // pojistka, kdyby se něco načítalo moc dlouho

// 2) Objevování prvků při scrollování
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // animuje se jen jednou
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 3) Menu se schová při scrollu dolů a ukáže při scrollu nahoru
const nav = document.querySelector('.nav');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('is-hidden', y > lastY && y > 200);
  nav.classList.toggle('is-solid', y > 50);
  lastY = y;
});

// Na mobilech a při vypnutých animacích efekty s myší vynecháme
const canHover = window.matchMedia('(hover: hover)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canHover && !reduceMotion) {
  // 4) Vlastní kurzor, který plynule následuje myš
  const cursor = document.querySelector('.cursor');
  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
  (function follow() {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  })();
  // nad projekty se kurzor zvětší a ukáže "Zobrazit"
  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-big'));
  });

  // 5) "Magnetická" tlačítka, která se přitahují k myši
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1), color .4s';
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // 6) Jemné 3D naklonění karet projektů
  document.querySelectorAll('.card').forEach((card) => {
    const media = card.querySelector('.card__media');
    media.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), clip-path 1.2s cubic-bezier(.22,1,.36,1)';
    card.addEventListener('mousemove', (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      media.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => { media.style.transform = ''; });
  });
}

// 7) Aktuální rok v patičce
document.getElementById('year').textContent = new Date().getFullYear();
