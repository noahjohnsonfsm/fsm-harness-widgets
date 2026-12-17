document.getElementById('fsm-w').innerHTML="\u003ch2 class=\"sr-only\"\u003eFSM Harness version 0.5.0 is booting.\u003c/h2\u003e\n\u003cdiv style=\"display:flex;align-items:flex-start;gap:12px;padding:0.25rem 0;overflow:hidden\"\u003e\n\u003cpre aria-hidden=\"true\" style=\"margin:0;color:#F05323;font-family:\u0027Courier New\u0027,Consolas,var(--font-mono);font-size:12px;line-height:1.2;flex:none\"\u003e███ ███ █   █   █ █  █  ██  █  █ ███ ███ ███\n█   █   ██ ██   █ █ █ █ █ █ ██ █ █   █   █\n██  ███ █ █ █   ███ ███ ██  █ ██ ██  ███ ███\n█     █ █   █   █ █ █ █ █ █ █  █ █     █   █\n█   ███ █   █   █ █ █ █ █ █ █  █ ███ ███ ███\n\u003cspan style=\"color:var(--text-secondary)\"\u003ev0.5.0\u003c/span\u003e\u003c/pre\u003e\n\u003ccanvas id=\"fsm-clawd\" width=\"104\" height=\"36\" aria-hidden=\"true\" style=\"flex:none;margin-top:calc(6em - 36px);font-size:12px;image-rendering:pixelated\"\u003e\u003c/canvas\u003e\n\u003c/div\u003e";
(() => {
  const c = document.getElementById('fsm-clawd'), g = c.getContext('2d'), P = 4;
  const C = { '#': '#D97757', 'e': '#141413' };
  const draw = ({ eyes = 1, wave = 0, legs = 0, x = 0, y = 0 }) => {
    const e = eyes ? 'e' : '#', w = wave ? '##' : '..', a = wave ? '..' : '##';
    const rows = [
      '..########' + w,
      '..#' + e + '####' + e + '#' + w,
      '##########' + a,
      '##########' + a,
      '..########..',
      '..########..',
      ['..#.#..#.#..', '..#.#..#.#..', '..#.#..#.#..'][legs],
      ['..#.#..#.#..', '..#....#....', '....#....#..'][legs]
    ];
    g.clearRect(0, 0, c.width, c.height);
    const top = y ? 0 : 1;
    rows.forEach((row, j) => [...row].forEach((ch, k) => {
      if (C[ch]) { g.fillStyle = C[ch]; g.fillRect((x + k) * P, (top + j) * P, P, P); }
    }));
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw({}); return; }
  const seq = [];
  const add = (f, ms) => seq.push([f, ms]);
  const blink = x => { add({ x }, 900); add({ x, eyes: 0 }, 140); add({ x }, 600); };
  const walk = (from, to) => { const s = from < to ? 1 : -1; for (let x = from + s, i = 0; s > 0 ? x <= to : x >= to; x += s, i++) add({ x, legs: 1 + (i % 2) }, 110); add({ x: to }, 200); };
  blink(0);
  for (let i = 0; i < 3; i++) { add({ wave: 1 }, 220); add({}, 220); }
  walk(0, 12);
  blink(12);
  for (let i = 0; i < 2; i++) { add({ x: 12, y: 1 }, 200); add({ x: 12 }, 200); }
  walk(12, 0);
  let n = 0;
  (function tick() {
    if (n >= seq.length * 2) { draw({}); return; }
    const [f, ms] = seq[n++ % seq.length]; draw(f); setTimeout(tick, ms);
  })();
})();
