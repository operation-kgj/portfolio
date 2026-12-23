// The pixel city behind the opening. Its buildings are a bar chart that sorts itself from
// shortest to tallest; a trend line then runs over the roofs. The contact section reuses the
// finished skyline as a still picture. With reduced motion everything is still.
import { tocar } from './som';
import './blocos';

interface Predio {
  v: number; // rank, 0 = shortest
  h: number;
  x: number;
  semente: number;
  o: number; // shuffled position
}

const CORAL = '#FF6B57';
const QUADRO = 45; // ms between frames: game pace, light on phones
const parado = matchMedia('(prefers-reduced-motion: reduce)');
// Repeatable "random" number for an index, so the city is the same on every visit.
const acaso = (i: number) => {
  const x = Math.sin(i * 127.1 + 3.7) * 43758.5453;
  return x - Math.floor(x);
};

function cidade(tela: HTMLCanvasElement, fim: HTMLCanvasElement | null) {
  const g = tela.getContext('2d')!;
  let W = 0, H = 0; // in game pixels
  let agua = 0; // waterline
  let largo = 0; // 0 on a phone, 1 on a laptop
  let bw = 17, margem = 0;
  let ceu: HTMLCanvasElement;
  let predios: Predio[] = [];
  let ordenados = 0, espera = 0, linha = 0;
  let quente: Predio | null = null;
  let visivel = true;

  function pintarCeu() {
    ceu = document.createElement('canvas');
    ceu.width = W;
    ceu.height = H;
    const c = ceu.getContext('2d')!;
    const img = c.createImageData(W, agua);
    // Dusk gradient, dithered with a 4x4 Bayer matrix.
    const paradas = [[0, 11, 16, 38], [0.3, 24, 34, 86], [0.55, 62, 70, 142], [0.74, 168, 104, 142], [0.88, 255, 140, 112], [1, 255, 217, 160]];
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const N = 13;
    const paleta: number[][] = [];
    for (let k = 0; k <= N; k++) {
      const t = k / N;
      let a = 0;
      while (a < paradas.length - 2 && t > paradas[a + 1][0]) a++;
      const p = paradas[a], q = paradas[a + 1], f = (t - p[0]) / (q[0] - p[0]);
      paleta.push([1, 2, 3].map((j) => p[j] + (q[j] - p[j]) * f));
    }
    const sx = W * 0.7, sy = agua * (0.76 - 0.14 * largo), r = Math.min(46, W * 0.2);
    for (let y = 0; y < agua; y++) {
      for (let x = 0; x < W; x++) {
        const d = (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
        const k = Math.min(N, Math.floor(Math.pow(y / agua, 1.1) * N + d));
        let cor = paleta[k];
        const dist = Math.hypot(x - sx, y - sy);
        if (dist < r) cor = (y - sy) / r > d * 1.6 - 0.3 ? [255, 160, 122] : [255, 243, 224];
        else if (dist < r * 1.5 && (1.5 - dist / r) * 1.2 > d) cor = paleta[Math.min(N, k + 2)];
        img.data.set([cor[0], cor[1], cor[2], 255], (y * W + x) * 4);
      }
    }
    c.putImageData(img, 0, 0);

    const fundo = (semente: number, base: number, variacao: number, cor: string, janela: string) => {
      for (let x = -4, i = 0; x < W; i++) {
        const w = 8 + Math.floor(acaso(semente + i) * 14);
        const h = Math.round(base + acaso(semente + i + 50) * variacao);
        c.fillStyle = cor;
        c.fillRect(x, agua - h, w, h);
        if (acaso(semente + i + 90) > 0.6) c.fillRect(x + (w >> 1), agua - h - 6, 1, 6);
        c.fillStyle = janela;
        for (let yy = agua - h + 3; yy < agua - 2; yy += 4)
          for (let xx = x + 2; xx < x + w - 1; xx += 3) if (acaso(xx * 3 + yy * 7) > 0.72) c.fillRect(xx, yy, 1, 1);
        x += w + (acaso(semente + i + 20) > 0.7 ? 3 : 0);
      }
    };
    fundo(100, H * 0.13, H * 0.15, '#6C5590', '#FFC58F');
    fundo(300, H * 0.06, H * 0.13, '#3D3B78', '#FFD9A0');
  }

  function medir() {
    const b = tela.getBoundingClientRect();
    const escala = b.width > 1700 ? 4 : 3;
    const w = Math.ceil(b.width / escala), h = Math.ceil(b.height / escala);
    if (!w || !h || (w === W && h === H)) return;
    W = tela.width = w;
    H = tela.height = h;
    agua = Math.round(H * 0.86);
    largo = Math.max(0, Math.min(1, (b.width - 640) / 560));
    pintarCeu();
    bw = W < 220 ? 13 : 17;
    const n = Math.floor((W - 4) / (bw + 2));
    margem = Math.round((W - n * (bw + 2)) / 2);
    predios = Array.from({ length: n }, (_, i) => ({
      v: i,
      h: Math.round(H * (0.09 + (0.18 + 0.32 * largo) * Math.pow(i / (n - 1), 1.7)) + acaso(i) * 4),
      x: 0,
      semente: i * 13 + 5,
      o: i,
    }));
    comecar();
  }

  const alinhar = () => predios.forEach((p, i) => (p.x = margem + i * (bw + 2)));

  function comecar() {
    if (!predios.length) return;
    const n = predios.length;
    quente = null;
    // Finished skyline first: it is copied to the contact section.
    predios.sort((a, b) => a.v - b.v);
    alinhar();
    ordenados = n;
    linha = 1;
    if (fim) {
      desenhar(0, 0);
      const h = Math.min(H, Math.round((fim.getBoundingClientRect().height * W) / tela.getBoundingClientRect().width));
      fim.width = W;
      fim.height = h;
      fim.getContext('2d')!.drawImage(tela, 0, H - h, W, h, 0, 0, W, h);
    }
    if (!parado.matches) {
      predios.forEach((p) => (p.o = p.v + (acaso(p.v * 9 + 2) - 0.5) * n * 0.62));
      predios.sort((a, b) => a.o - b.o);
      alinhar();
      ordenados = 0;
      linha = 0;
      espera = 900;
    }
    desenhar(0, 0);
  }

  // Selection sort, one building per step.
  function avancar(dt: number) {
    const n = predios.length;
    espera -= dt;
    if (espera > 0) return;
    if (ordenados < n) {
      let m = ordenados;
      for (let j = m; j < n; j++) if (predios[j].v < predios[m].v) m = j;
      quente = predios[m];
      [predios[ordenados], predios[m]] = [predios[m], predios[ordenados]];
      tocar([[180 + (720 * quente.v) / n, 0.07]], 0.025);
      ordenados++;
      espera = 130;
      if (ordenados === n) {
        espera = 500;
        quente = null;
      }
    } else if (linha < 1) {
      if (!linha) tocar([[523, 0.09], [659, 0.09], [784, 0.09], [1047, 0.22]]);
      linha = Math.min(1, linha + dt / 900);
    }
  }

  function desenhar(agora: number, dt: number) {
    const n = predios.length;
    g.drawImage(ceu, 0, 0);

    // Stars, kept away from the headline.
    for (let i = 0; i < 40; i++) {
      const x = acaso(i) * W, y = acaso(i + 60) * agua * 0.42;
      if (Math.sin(agora / 700 + i * 2.4) <= -0.5 || (y > H * 0.1 && x < W * (0.98 - 0.3 * largo))) continue;
      g.fillStyle = i % 5 ? '#AEB9E8' : '#FFF3E0';
      g.fillRect(x | 0, y | 0, 1, 1);
    }

    predios.forEach((p, i) => {
      const destino = margem + i * (bw + 2);
      p.x += dt ? (destino - p.x) * 0.35 : destino - p.x;
      const x = Math.round(p.x), y = agua - p.h, q = p === quente;
      g.fillStyle = q ? CORAL : ['#0F1536', '#141B42', '#19214E'][p.semente % 3];
      g.fillRect(x, y, bw, p.h);
      g.fillStyle = q ? '#FFD9A0' : '#34407F';
      g.fillRect(x, y, bw, 1);
      g.fillRect(x, y, 1, p.h);
      if (p.semente % 4 === 1) g.fillRect(x + 4, y - 4, 5, 4);
      else if (p.semente % 4 === 3) {
        g.fillRect(x + (bw >> 1), y - 8, 1, 8);
        if (Math.sin(agora / 400 + p.semente) > 0) {
          g.fillStyle = CORAL;
          g.fillRect(x + (bw >> 1), y - 9, 1, 1);
        }
      }
      for (let r = 0; r * 5 + 4 < p.h - 2; r++) {
        for (let c = 0; c * 4 + 3 < bw - 2; c++) {
          const s = acaso(p.semente * 31 + r * 7 + c * 3);
          const acesa = s > 0.45 && Math.sin(agora / 2600 + s * 90) > -0.85;
          g.fillStyle = q ? '#0B1026' : acesa ? (s > 0.9 ? '#8FE3C4' : '#FFC36B') : '#26306A';
          g.fillRect(x + 3 + c * 4, y + 4 + r * 5, 2, 3);
        }
      }
    });

    if (linha > 0) {
      const P = predios.map((p, i) => [margem + i * (bw + 2) + (bw >> 1), agua - p.h - 12]);
      const ate = linha * (n - 1);
      const em = (t: number) => {
        const i = Math.min(n - 2, Math.floor(t)), f = t - i;
        return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
      };
      g.fillStyle = CORAL;
      for (let t = 0; t <= ate; t += 0.04) {
        const [x, y] = em(t);
        g.fillRect(Math.round(x), Math.round(y), 2, 2);
      }
      for (let i = 0; i <= ate; i++) {
        const [x, y] = P[i];
        g.fillStyle = '#0B1026';
        g.fillRect(x - 2, y - 2, 6, 6);
        g.fillStyle = '#FFF3E0';
        g.fillRect(x - 1, y - 1, 4, 4);
        g.fillStyle = CORAL;
        g.fillRect(x, y, 2, 2);
      }
      if (linha === 1 && agora) {
        const [x, y] = em((agora / 260) % (n - 1));
        g.fillStyle = '#FFF3E0';
        g.fillRect((x - 1) | 0, (y - 1) | 0, 4, 4);
      }
    }

    // Reflection on the water.
    for (let y = 0; y < H - agua; y++) {
      const dx = Math.round(Math.sin(y * 0.9 + agora / 420) * (1 + y / 14));
      g.drawImage(tela, 0, Math.max(0, agua - 1 - y * 2), W, 1, dx, agua + y, W, 1);
    }
    g.fillStyle = `rgba(14,20,48,${0.68 - 0.18 * largo})`;
    g.fillRect(0, agua, W, H - agua);
    g.fillStyle = '#FFD9A0';
    for (let i = 0; i < 26; i++) {
      const y = agua + 2 + ((acaso(i + 7) * (H - agua - 4)) | 0);
      g.fillRect((acaso(i) * W + Math.sin(agora / 900 + i) * 5) | 0, y, 2 + (i % 5), 1);
    }
    g.fillStyle = '#0B1026';
    g.fillRect(0, agua - 1, W, 2);
  }

  new ResizeObserver(medir).observe(tela);
  new IntersectionObserver((e) => (visivel = e[e.length - 1].isIntersecting)).observe(tela);
  parado.addEventListener('change', comecar);
  medir();

  let ultimo = 0;
  const quadro = (agora: number) => {
    requestAnimationFrame(quadro);
    if (agora - ultimo < QUADRO || !visivel || parado.matches || !predios.length) return;
    const dt = Math.min(100, agora - ultimo);
    ultimo = agora;
    avancar(dt);
    desenhar(agora, dt);
  };
  requestAnimationFrame(quadro);
}

const tela = document.querySelector<HTMLCanvasElement>('[data-cidade]');
if (tela) cidade(tela, document.querySelector('[data-cidade-fim]'));
