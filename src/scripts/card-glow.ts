/* Brilho dos .glow-card, em coordenadas locais de cada card:
   --gx/--gy = posição do mouse (glow interno); --bx/--by = esfera do cursor (--mx/--my no body, vindos do Cursor.astro).
   Recalcula por frame só os cards visíveis e só quando algo mudou (mouse, esfera ou posição do card, ex.: trilho horizontal). */
const visible = new Set<HTMLElement>();
const lastPos = new WeakMap<HTMLElement, string>();
let px = -9999, py = -9999, lastKey = '', raf = 0;

const frame = () => {
  raf = visible.size ? requestAnimationFrame(frame) : 0;
  const mx = document.body.style.getPropertyValue('--mx');
  const my = document.body.style.getPropertyValue('--my');
  const key = `${px},${py},${mx},${my}`;
  const bx = parseFloat(mx), by = parseFloat(my);
  for (const c of visible) {
    const r = c.getBoundingClientRect();
    const pos = `${r.left},${r.top}`;
    if (key === lastKey && lastPos.get(c) === pos) continue;
    lastPos.set(c, pos);
    c.style.setProperty('--gx', `${px - r.left}px`);
    c.style.setProperty('--gy', `${py - r.top}px`);
    if (!isNaN(bx) && !isNaN(by)) {
      c.style.setProperty('--bx', `${bx - r.left}px`);
      c.style.setProperty('--by', `${by - r.top}px`);
    }
  }
  lastKey = key;
};

addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; }, { passive: true });

const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    const el = en.target as HTMLElement;
    if (en.isIntersecting) visible.add(el); else visible.delete(el);
  }
  if (visible.size && !raf) raf = requestAnimationFrame(frame);
});
document.querySelectorAll<HTMLElement>('.glow-card').forEach((el) => io.observe(el));
