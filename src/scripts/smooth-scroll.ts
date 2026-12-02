/* Scroll com easing/momentum (Lenis). Mantém o scroll nativo por baixo, então sticky, eventos de scroll
   e scroll-margin-top continuam valendo. Toque fica nativo; prefers-reduced-motion desliga a suavização. */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.09,
  anchors: true,
});
