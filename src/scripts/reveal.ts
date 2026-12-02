/* Reveal no scroll: elementos com [data-reveal] sobem e aparecem ao entrar na viewport.
   Quem entra junto no mesmo lote (ex.: hero no load, linha de cards) ganha atraso em cascata, na ordem do DOM.
   O estado escondido só existe com html.js-reveal (posto no <head>), então sem JS ou com reduced motion tudo fica visível. */
const root = document.documentElement;

if (root.classList.contains('js-reveal')) {
  const STEP = 90; // ms entre itens do mesmo lote
  const io = new IntersectionObserver(
    (entries) => {
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty('--reveal-delay', `${i++ * STEP}ms`);
        el.classList.add('is-in');
        io.unobserve(el);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
