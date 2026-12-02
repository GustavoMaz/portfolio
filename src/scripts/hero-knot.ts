
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, TorusKnotGeometry,
  MeshMatcapMaterial, CanvasTexture, SRGBColorSpace,
  } from 'three';

export function initKnot(stage: HTMLElement) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 3D: nó de vidro verde */
  const ok = (() => {
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch { return false; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const rg = (x: number, y: number, r: number, stops: [number, string][]) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      stops.forEach(([o, col]) => gr.addColorStop(o, col));
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    };
    const rgb = '198,255,61';
    g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, 256, 256);
    rg(128, 128, 128, [[0, 'rgba(0,0,0,0)'], [.72, `rgba(${rgb},.08)`], [.93, `rgba(${rgb},.95)`], [1, `rgba(${rgb},.3)`]]);
    rg(180, 196, 70, [[0, `rgba(${rgb},.55)`], [1, `rgba(${rgb},0)`]]);
    rg(86, 72, 54, [[0, 'rgba(255,255,255,.95)'], [.35, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]);
    const matcap = new CanvasTexture(c);
    /* Mantém as cores do matcap iguais às do canvas com o color management do three atual */
    matcap.colorSpace = SRGBColorSpace;
    const mesh = new Mesh(new TorusKnotGeometry(1, .34, 240, 40), new MeshMatcapMaterial({ matcap }));
    scene.add(mesh);
    stage.appendChild(renderer.domElement);
    if (!reduce) stage.classList.add('glitch'); /* dispara o reveal glitch (CSS em Hero.astro) */
    const size = () => {
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    new ResizeObserver(size).observe(stage);
    const ptr = { x: 0, y: 0 };
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; });
    /* Rotação acumulada por delta (limitado), não por tempo absoluto: ao voltar da aba não "recupera" o tempo perdido */
    let spin = 0, last = 0;
    const tick = (t: number) => {
      requestAnimationFrame(tick);
      if (document.hidden) { last = 0; return; }
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;
      spin += dt * .00025;
      mesh.rotation.y += (spin + ptr.x * .7 - mesh.rotation.y) * .06;
      mesh.rotation.x += (ptr.y * .5 - mesh.rotation.x) * .06;
      renderer.render(scene, camera);
    };
    size();
    if (!reduce) requestAnimationFrame(tick);
    return true;
  })();
  if (!ok) stage.classList.add('nogl');
}
