// The 37x chart: loose pieces fall and lock together until they form one solid base,
// the way scattered data becomes something you can build on.
import { tocar } from './som';

// Each shape lists [column, row] offsets from its lowest, leftmost cell. Bigger ones are tried first.
const FORMAS = [
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 0], [1, 0], [2, 0], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 0]],
  [[0, 0], [1, 0], [2, 0], [0, 1]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [1, 0], [0, 1]],
  [[0, 0], [1, 0]],
  [[0, 0], [0, 1]],
  [[0, 0]],
];
const MAIORES = 6; // shapes with four cells

// Splits the grid into pieces, in an order where every piece lands on the ground or on others.
function pecas(total: number, colunas: number): number[][] {
  const cheio = new Set<number>();
  const lista: number[][] = [];
  for (let vez = 0; cheio.size < total; vez++) {
    const livre = Array.from({ length: total }, (_, i) => i).find((i) => !cheio.has(i))!;
    const c0 = livre % colunas, l0 = Math.floor(livre / colunas);
    const ordem = [...FORMAS.slice(0, MAIORES).map((_, i) => FORMAS[(i + vez) % MAIORES]), ...FORMAS.slice(MAIORES)];
    for (const forma of ordem) {
      if (forma.some(([c]) => c0 + c >= colunas)) continue;
      const peca = forma.map(([c, l]) => (l0 + l) * colunas + c0 + c);
      const cabe = peca.every((i) => i < total && !cheio.has(i) && (i < colunas || cheio.has(i - colunas) || peca.includes(i - colunas)));
      if (!cabe) continue;
      peca.forEach((i) => cheio.add(i));
      lista.push(peca);
      break;
    }
  }
  return lista;
}

function montar(grade: HTMLElement) {
  const blocos = [...grade.children] as HTMLElement[];
  const chao = blocos[0].offsetTop;
  const colunas = blocos.filter((b) => b.offsetTop === chao).length;
  const passo = blocos[0].offsetHeight + 5;
  const topo = blocos[blocos.length - 1].offsetTop;
  const lista = pecas(blocos.length, colunas);
  grade.classList.remove('espera');
  lista.forEach((peca, vez) => {
    // The whole piece starts just above the frame and falls one row at a time.
    const queda = Math.round((Math.max(...peca.map((i) => blocos[i].offsetTop)) - topo) / passo) + 1;
    const inicio = vez * 170;
    const tempo = queda * 55;
    for (const i of peca) {
      blocos[i].animate([{ transform: `translateY(${-queda * passo}px)` }, { transform: 'none' }], {
        delay: inicio, duration: tempo, easing: `steps(${queda})`, fill: 'backwards',
      });
      // Lit while falling, coral once it locks.
      blocos[i].animate([{ backgroundColor: '#ffd9a0' }, { backgroundColor: '#ff6b57' }], { delay: inicio, duration: tempo + 140, easing: 'steps(1)' });
    }
    setTimeout(() => tocar([[196 + vez * 32, 0.06]], 0.025), inicio + tempo);
  });
  setTimeout(() => tocar([[523, 0.08], [784, 0.08], [1047, 0.18]]), lista.length * 170 + 400);
}

const grade = document.querySelector<HTMLElement>('[data-blocos]');
if (grade && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  grade.classList.add('espera');
  const io = new IntersectionObserver(
    (e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      montar(grade);
    },
    { threshold: 0.6 },
  );
  io.observe(grade);
}
