// The Notes API desk. brawl() throws the notes into a cartoon fight cloud and they
// come out in order. swat() is a cat's paw that knocks them all over again.
// Both call `change` while the notes are out of sight, which is when the list is
// really reordered. soundWord comes from wind.js, the curves from pictures.js.

const OUTLINE = 'stroke="#0a0608" stroke-width="4" stroke-linejoin="round"';

// Things that stick out of the cloud. Each is drawn pointing right.
const ELBOWS = {
  fist: `<path d="M-60 -9H6V9H-60Z"/><path d="M2 -15q18 -7 27 2q9 7 5 18q-4 13 -20 12q-12 -1 -13 -13z" fill="#fff" ${OUTLINE}/><path d="M14 -15q3 7 0 11M23 -13q2 6 -1 10" fill="none" ${OUTLINE}/>`,
  shoe: `<path d="M-60 -8H8V8H-60Z"/><path d="M4 -13h15v13q12 3 12 14h-27z" fill="#fff" ${OUTLINE}/><path d="M4 8h27" ${OUTLINE}/>`,
  pencil: `<path d="M-60 -7H20L34 0L20 7H-60Z" fill="#ffe27a" ${OUTLINE}/><path d="M27 -3.5L36 0L27 3.5Z"/>`,
  note: `<path d="M-20 -17L26 -20L30 15L-18 20Z" fill="#fff" ${OUTLINE}/><path d="M-6 -7l24 -2M-5 3l16 -1" ${OUTLINE}/>`,
  clock: `<path d="M-60 -4H0V4H-60Z"/><circle cx="14" r="17" fill="#fff" ${OUTLINE}/><path d="M14 -10V0L21 4" fill="none" ${OUTLINE}/>`,
};
const PAW = `<svg viewBox="0 0 460 120"><path d="M470 22H120Q92 4 52 10Q8 18 6 58Q6 98 50 108Q92 116 120 98H470Z" stroke="#fff" stroke-width="5"/>
  <path d="M62 14Q14 20 12 58Q12 96 58 103Q84 92 84 58T62 14Z" fill="#fff"/><path d="M14 42q18 -2 26 6M12 62h28M17 82q14 0 24 -7" fill="none" ${OUTLINE}/></svg>`;

function stageOver(list, className, html = '') {
  const stage = document.createElement('div');
  stage.className = className;
  stage.setAttribute('aria-hidden', 'true');
  Object.assign(stage.style, {
    left: `${list.offsetLeft}px`, top: `${list.offsetTop}px`, width: `${list.offsetWidth}px`, height: `${list.offsetHeight}px`,
  });
  stage.innerHTML = html;
  list.parentElement.append(stage);
  return stage;
}

// Runs a function of t as an animation
const run = (element, ms, move, options) => element.animate(sample(Math.round(ms / 25), move), { duration: ms, ...options });

// A word that slams in, holds and leaves
function hit(stage, text, left, top, tilt, delay) {
  const word = soundWord(text, 'hit');
  Object.assign(word.style, { left, top });
  stage.append(word);
  run(word, 620, t => ({
    opacity: t > 0 && t < 1 ? 1 : 0,
    transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(${t < 0.8 ? 0.3 + 0.7 * spring(span(t, 0, 0.6)) : 1 - ease(span(t, 0.8, 1))})`,
  }), { delay, fill: 'both' });
}

const wait = ms => new Promise(done => setTimeout(done, ms));

async function brawl(list, notes, change) {
  const stage = stageOver(list, 'fight');
  const width = list.offsetWidth, height = list.offsetHeight;
  const rx = Math.min(width * 0.27, 150), ry = Math.min(height * 0.31, 105);
  const middle = note => `${width / 2 - note.offsetLeft - note.offsetWidth / 2}px ${height / 2 - note.offsetTop - note.offsetHeight / 2}px`;
  const FIGHT = 2100, BURST = 0.8; // the cloud bursts at 80% of the fight

  // The notes lean back, then dive in one after the other
  const dives = notes.map((note, i) => note.animate([
    { translate: '0 0', rotate: '0deg', scale: 1, easing: 'cubic-bezier(.3, 0, .4, 1)' },
    { translate: `${i % 2 ? 16 : -16}px 0`, rotate: `${i % 2 ? 5 : -5}deg`, scale: 1.03, offset: 0.38, easing: 'cubic-bezier(.6, 0, .9, .5)' },
    { translate: middle(note), rotate: `${i % 2 ? 230 : -230}deg`, scale: 0.12 },
  ], { duration: 560, delay: i * 55, fill: 'both' }));

  // Limbs come out from under the cloud, stars fly off over it
  const layer = name => { const box = document.createElement('div'); box.className = name; stage.append(box); return box; };
  const under = layer('under'), ink = layer('ink'), paper = layer('paper'), over = layer('over');
  const start = 330;

  [['fist', -28, 0.16, 0.36], ['shoe', 158, 0.2, 0.42], ['pencil', -118, 0.28, 0.5], ['note', 28, 0.36, 0.56], ['fist', -160, 0.44, 0.64],
    ['clock', -62, 0.52, 0.74], ['shoe', 62, 0.56, 0.78], ['fist', 118, 0.6, 0.8]].forEach(([name, angle, from, to]) => {
    const limb = document.createElement('div');
    limb.innerHTML = `<svg viewBox="-60 -40 120 80">${ELBOWS[name]}</svg>`;
    under.append(limb);
    const x = Math.cos(angle * Math.PI / 180) * rx, y = Math.sin(angle * Math.PI / 180) * ry;
    run(limb, FIGHT, t => {
      const out = bump(span(t, from, to));
      const reach = 0.4 + 1.3 * out;
      return { transform: `translate(${x * reach}px, ${y * reach}px) rotate(${angle + 16 * Math.sin(TURN * 7 * t)}deg) scale(${0.5 + 0.65 * out})`, opacity: out > 0.02 ? 1 : 0 };
    }, { delay: start, fill: 'both' });
  });

  // The cloud: white puffs over slightly bigger black ones, so together they get one outline
  const PUFFS = 10;
  for (let i = 0; i <= PUFFS; i++) {
    const core = i === PUFFS;
    const size = (core ? 1.75 : 0.8 + 0.24 * ((i * 7) % 5) / 4) * ry;
    const move = t => {
      const grow = spring(span(t, 0, 0.2));
      const burst = span(t, BURST, 1);
      const angle = TURN * (i / PUFFS + 0.42 * t);
      const reach = core ? 0 : (0.84 + 0.1 * Math.sin(TURN * (4 * t + i * 0.37))) * grow * (1 + 1.1 * (1 - (1 - burst) ** 3));
      const scale = (1 + 0.1 * Math.sin(TURN * (5 * t + i * 0.61))) * grow * (core ? 1 - ease(span(burst, 0, 0.45)) : 1 - ease(burst));
      return { transform: `translate(${Math.cos(angle) * rx * reach}px, ${Math.sin(angle) * ry * reach}px) scale(${scale})` };
    };
    for (const box of [ink, paper]) {
      const puff = document.createElement('i');
      puff.style.setProperty('--size', `${size}px`);
      box.append(puff);
      run(puff, FIGHT, move, { delay: start, fill: 'both' });
    }
  }

  // An angry scribble in the middle
  const scribble = document.createElement('div');
  scribble.innerHTML = `<svg viewBox="-60 -40 120 80"><path d="M-34 6q-2 -26 24 -26t26 20t-22 18t-14 -14t14 -10M24 -18l12 -8M28 -4l15 2M20 14l10 9" fill="none" stroke="#0a0608" stroke-width="5" stroke-linecap="round"/></svg>`;
  over.append(scribble);
  run(scribble, FIGHT, t => ({
    transform: `translate(${6 * Math.sin(TURN * 6 * t)}px, ${5 * Math.cos(TURN * 5 * t)}px) rotate(${-300 * t}deg) scale(${1.15 * spring(span(t, 0.08, 0.3)) * (1 - ease(span(t, 0.72, BURST)))})`,
  }), { delay: start, fill: 'both' });

  for (let i = 0; i < 9; i++) {
    const star = document.createElement('div');
    star.innerHTML = `<svg viewBox="-60 -40 120 80"><path d="M0 -19L5 -5L19 0L5 5L0 19L-5 5L-19 0L-5 -5Z" fill="${i % 3 ? '#fff' : '#ffe27a'}" ${OUTLINE}/></svg>`;
    over.append(star);
    const last = i > 4; // the last four leave with the burst
    const from = last ? BURST - 0.02 : 0.18 + i * 0.11;
    const angle = TURN * (i * 0.387 + 0.08);
    run(star, FIGHT, t => {
      const u = span(t, from, Math.min(1, from + (last ? 0.22 : 0.28)));
      return { opacity: u > 0 && u < 1 ? 1 : 0, transform: `translate(${Math.cos(angle) * rx * (0.6 + 1.1 * u)}px, ${Math.sin(angle) * ry * (0.6 + 1.1 * u) - 34 * u * (1 - u)}px) rotate(${240 * u}deg) scale(${bump(0.15 + 0.85 * u)})` };
    }, { delay: start, fill: 'both' });
  }

  hit(stage, 'Bonk!', '24%', '16%', -14, start + 480);
  hit(stage, 'Pow!', '78%', '82%', 9, start + 1050);

  // The desk rattles
  run(list.parentElement, FIGHT, t => {
    const force = 2.6 * bump(span(t, 0.08, 0.95));
    return { translate: `${force * Math.sin(TURN * 19 * t)}px ${force * Math.sin(TURN * 23 * t + 1)}px` };
  }, { delay: start });

  // Everyone is inside, so nobody sees the list being sorted
  await wait(900);
  change();
  dives.forEach(dive => dive.cancel());
  const out = start + FIGHT * BURST - 900;
  const exits = notes.slice().sort((a, b) => a.offsetTop - b.offsetTop).map((note, i) => run(note, 620, t => ({
    translate: middle(note).split(' ').map(v => `${parseFloat(v) * (1 - spring(t))}px`).join(' '),
    rotate: `${(i % 2 ? 1 : -1) * 170 * (1 - ease(span(t, 0, 0.6)))}deg`,
    scale: 0.12 + 0.88 * spring(span(t, 0, 0.9)),
  }), { delay: out + i * 75, fill: 'backwards' }));
  await Promise.allSettled(exits.map(exit => exit.finished));
  stage.remove();
}

async function swat(list, notes, change) {
  const stage = stageOver(list, 'cat', `<div class="paw">${PAW}</div>`);
  const paw = stage.firstElementChild;
  const width = list.offsetWidth, height = list.offsetHeight;
  const CAT = 1900;

  // Peeks in from the right, wiggles, winds up, swats down and slips away
  const from = 0.46, to = 0.62;
  run(paw, CAT, t => {
    const away = 1 - 0.5 * ease(span(t, 0, 0.2)) - 0.5 * ease(span(t, 0.36, 0.52)) + ease(span(t, 0.7, 1));
    const angle = 12 + 5 * Math.sin(TURN * 3 * span(t, 0.18, 0.38)) * bump(span(t, 0.18, 0.38)) + 20 * ease(span(t, 0.34, from)) - 66 * ease(span(t, from, to)) + 24 * ease(span(t, 0.7, 1));
    return { transform: `translateX(${away * 112}%) rotate(${angle}deg)` };
  }, { fill: 'both' });
  hit(stage, 'Mrow!', '34%', '50%', -10, CAT * 0.5);

  // Each note flies off as the paw reaches it, top one first
  const flights = notes.slice().sort((a, b) => a.offsetTop - b.offsetTop).map((note, i) => run(note, 520, t => ({
    translate: `${-(width + 120) * t ** 1.4}px ${-90 * t + 150 * t * t * (i / 4)}px`,
    rotate: `${(i % 2 ? -1 : 1) * 300 * t ** 1.2}deg`,
  }), { delay: CAT * (from + 0.045) + i * CAT * 0.022, fill: 'both', easing: 'linear' }));
  await Promise.allSettled(flights.map(flight => flight.finished));
  change();
  flights.forEach(flight => flight.cancel());

  // They flutter back down like paper, wherever they like
  const falls = notes.map((note, i) => run(note, 950, t => {
    const left = 1 - ease(t) * 0.55 - t * 0.45;
    return {
      translate: `${50 * left * Math.sin(TURN * (1.4 * t + i * 0.3))}px ${-(note.offsetTop + 70) * left}px`,
      rotate: `${26 * left * Math.sin(TURN * (1.4 * t + i * 0.3) + 1)}deg`,
    };
  }, { delay: (notes.length - 1 - i) * 60, fill: 'backwards' }));
  await Promise.allSettled(falls.map(fall => fall.finished));
  stage.remove();
}
