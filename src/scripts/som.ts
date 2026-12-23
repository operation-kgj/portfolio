// 8-bit beeps made with Web Audio. Off until the visitor turns them on.
type Nota = [frequencia: number, segundos: number];

let ctx: AudioContext | undefined;
let ligado = false;

export function tocar(notas: Nota[], volume = 0.035) {
  if (!ligado) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    let t = ctx.currentTime;
    for (const [f, d] of notas) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'square';
      o.frequency.value = f;
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + d);
      t += d;
    }
  } catch {
    // No audio device: the site works the same without sound.
  }
}

const botao = document.querySelector<HTMLButtonElement>('[data-botao-som]');
if (botao) {
  botao.hidden = false;
  botao.addEventListener('click', () => {
    ligado = !ligado;
    botao.setAttribute('aria-pressed', String(ligado));
    tocar([[660, 0.08], [880, 0.1]]);
  });
}
document.querySelectorAll('[data-som]').forEach((el) => el.addEventListener('click', () => tocar([[660, 0.08]])));
