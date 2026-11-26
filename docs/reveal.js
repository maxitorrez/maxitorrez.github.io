// Aparición desde la oscuridad y barra de progreso, con Motion (vendor/motion.js); cierre del menú de celular.
// Mejora progresiva: sin JS, sin Motion o con "reducir movimiento", todo se ve igual y sin animación.
(() => {
  // El menú de celular se cierra al elegir una sección.
  document.querySelectorAll('.menu-panel a').forEach((a) => a.addEventListener('click', () => a.closest('details').removeAttribute('open')));

  const M = window.Motion;
  if (!M || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { animate, inView, scroll, stagger } = M;

  document.documentElement.classList.add('js-reveal');

  // Lo que entra junto en pantalla emerge escalonado, en orden de lectura: de la niebla a la nitidez.
  let batch = [];
  const flush = () => {
    animate(batch, { opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'], y: [12, 0] }, { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: stagger(0.07) });
    batch = [];
  };
  inView('.card, .section-title', (el) => {
    if (!batch.length) requestAnimationFrame(flush);
    batch.push(el);
  }, { margin: '0px 0px -8% 0px' });

  const bar = document.querySelector('.progress');
  if (bar) scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));
})();
