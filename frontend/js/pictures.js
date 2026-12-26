// The moving parts of every drawing. play(picture) runs them once, and they always
// finish exactly on the drawing as it is written in content.js.
//
// Each move is a function of t, from 0 (start) to 1 (end), and is sampled into many
// small keyframes. That way a swing is one curve from start to finish, without the
// little stop at every keyframe that hand-written keyframes have.

const TURN = Math.PI * 2;

// How far t is between two points, from 0 to 1
const span = (t, from, to) => Math.max(0, Math.min(1, (t - from) / (to - from)));
// Starts and stops gently
const ease = t => t * t * t * (t * (6 * t - 15) + 10);
// Goes up and comes back
const bump = t => Math.sin(Math.PI * t) ** 2;
// Swings from side to side and dies out
const sway = (t, size, swings) => size * Math.sin(TURN * swings * t) * ease(span(t, 0, 0.18)) * (1 - t) ** 2;
// Goes from 0 to 1, a bit too far, and settles
const spring = t => (t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(9 * t) * (1 - t * t));
// Shrinks away, then springs back
const comeBack = (t, gone) => (t < gone ? 1 - ease(t / gone) : spring(span(t, gone + 0.06, 1)));

const sample = (count, at) => Array.from({ length: count + 1 }, (_, i) => at(i / count));

// The bus, the road and the city share one drive
const drive = t => ease(span(t, 0, 0.8));
const pull = t => { const u = span(t, 0, 0.8); return 10.4 * u * (1 - u) * (1 - 2 * u); }; // 1 speeding up, -1 braking

// selector: [milliseconds, move, pivot, delay between parts]. The pivot is a point in
// the drawing, or a place on the part itself when it is given in percent.
const MOVES = {
  // About: a nod, a blink and a glint
  '.nod': [1700, t => ({ transform: `rotate(${sway(t, -8, 1.5)}deg) translateY(${sway(t, 4, 1.5)}px)` }), '101px 166px'],
  '.brows': [1700, t => ({ transform: `translateY(${-4.5 * bump(span(t, 0.1, 0.7))}px)` })],
  '.blink': [1700, t => ({ transform: `scaleY(${1 - 0.94 * (bump(span(t, 0.16, 0.28)) + bump(span(t, 0.32, 0.44)))})` }), '101px 106px'],
  '.spark': [1700, t => ({ opacity: t > 0.5 && t < 1 ? 1 : 0, transform: `scale(${1.15 * bump(span(t, 0.5, 0.98))}) rotate(${-60 + 120 * t}deg)` }), '137px 89px'],

  // Projects: the code clears and types itself again
  '.typed': [2300, (t, i) => {
    const cleared = ease(span(t, i * 0.015, i * 0.015 + 0.13));
    const typed = span(t, 0.28 + i * 0.075, 0.28 + i * 0.075 + 0.11);
    return { strokeDasharray: '60 60', strokeDashoffset: 60 * (cleared - typed) };
  }],
  '.memo': [1700, t => ({ transform: `rotate(${sway(t, 11, 2)}deg)` }), '50% 0%', 120],
  '.steam': [2200, t => ({ opacity: Math.abs(1 - 2 * ease(t)), transform: `translateY(${t < 0.5 ? -12 * ease(t) * 2 : 8 * (2 - 2 * ease(t))}px)` })],

  // Experience: these travel whole repeats, so the last frame matches the first
  '.road': [2600, t => ({ transform: `translate(${-360 * drive(t)}px, ${60 * drive(t)}px)` })],
  '.skyline': [2600, t => ({ transform: `translateX(${-200 * drive(t)}px)` })],
  '.wheel': [2600, t => ({ transform: `rotate(${1440 * drive(t)}deg)` }), '50% 50%'],
  '.bus': [2600, t => ({
    transform: `translateY(${1.3 * Math.sin(TURN * 6 * t) * bump(span(t, 0, 0.8))}px) rotate(${-1.7 * pull(t) + sway(span(t, 0.74, 1), 1.6, 1)}deg)`,
  }), '100px 160px'],

  // Skills: the lamp swings and the tools hop
  '.lamp': [2600, t => ({ transform: `rotate(${sway(t, 14, 2)}deg)` }), '100px 0px'],
  '.tool': [800, (t, i) => {
    const air = span(t, 0.18, 0.74);
    const crouch = 3 * bump(span(t, 0, 0.22)) + 3.5 * bump(span(t, 0.7, 0.96));
    return { transform: `translateY(${crouch - 76 * air * (1 - air)}px) rotate(${(i % 2 ? 7 : -7) * bump(air)}deg)` };
  }, '50% 100%', 190],
  '.badge': [2000, t => ({ transform: `rotate(${360 * ease(span(t, 0.45, 1))}deg) scale(${1 + 0.3 * bump(span(t, 0.45, 1))})` }), '100px 163px'],

  // Contact: the phone buzzes and the messages come in again
  '.phone': [1500, t => ({ transform: `rotate(${2.4 * Math.sin(TURN * 13 * t) * (bump(span(t, 0, 0.42)) + bump(span(t, 0.5, 0.92)))}deg)` }), '98px 122px', 0, 120],
  '.message': [2300, (t, i) => ({
    transform: `scale(${1 - ease(span(t, i * 0.03, i * 0.03 + 0.12)) + spring(span(t, 0.28 + i * 0.16, 0.62 + i * 0.16))})`,
  }), '20% 85%'],
  '.ring': [1700, t => ({ opacity: 0.55 + 0.45 * Math.cos(TURN * 3 * t) }), null, 130],
  '.star': [1100, t => ({ transform: `scale(${1 - 0.7 * bump(t)}) rotate(${90 * ease(t)}deg)` }), '50% 50%', 260],

  // The Notes API desk: the messy notes fidget
  '.demo:not(.busy) ul:not(.planned) li': [900, t => ({ rotate: `${sway(t, 5, 2)}deg` }), null, 70],

  // Livlis: the host shows an item and the buyers move up
  '.host': [2200, t => ({ transform: `rotate(${sway(t, 5, 1.5)}deg)` }), '126px 290px'],
  '.item': [2200, t => ({ transform: `rotate(${sway(t, -26, 2.5)}deg)` }), '142px 208px'],
  '.live-dot': [2200, t => ({ opacity: 0.55 + 0.45 * Math.cos(TURN * 3 * t) })],
  '.buyer': [900, t => ({ transform: `translateX(${-9 * bump(span(t, 0, 0.5))}px) scale(${1 + 0.05 * bump(t)})` }), '0% 50%', 170],
  '.spent': [1000, t => ({ transform: `scaleX(${comeBack(t, 0.25)})` }), '0% 50%', 170],
  '.heart': [1700, t => ({
    opacity: t < 0.55 ? 1 - ease(span(t, 0.25, 0.55)) : 1,
    transform: t < 0.55
      ? `translate(${7 * Math.sin(TURN * t * 2)}px, ${-70 * ease(t / 0.55)}px)`
      : `scale(${spring(span(t, 0.57, 1))})`,
  }), '50% 100%', 220],

  // Customer pipeline: the tanks slosh, the data flows and the needle finds its place
  '.liquid': [2400, t => ({ transform: `scaleY(${1 - 0.45 * bump(t)}) skewY(${sway(t, 7, 3)}deg)` }), '50% 100%', 120],
  '.flow': [2400, t => ({ strokeDashoffset: -208 * ease(t) })],
  '.needle': [2400, t => ({ transform: `rotate(${-96 * comeBackSlow(t)}deg)` }), '214px 312px'],

  // This site: a day goes by
  '.minute-hand': [2400, t => ({ transform: `rotate(${1440 * ease(t)}deg)` }), '110px 142px'],
  '.hour-hand': [2400, t => ({ transform: `rotate(${360 * ease(t)}deg)` }), '110px 142px'],
  '.tile': [1700, t => ({ transform: `translateX(${-30 * bump(t)}px) rotate(${sway(t, -7, 1.5)}deg)` }), '50% 50%', 110],
  '.lit': [900, t => ({ opacity: 1 - 0.85 * bump(t) }), null, 170],

  // Skills: a drawer is pulled and everything in it hops
  '.threads li': [900, t => ({ translate: `0 ${sway(t, 7, 1.5)}px`, scale: `${1 + 0.025 * bump(t)}` })],
  '.threads span': [700, t => ({ translate: `0 ${-28 * span(t, 0, 0.7) * (1 - span(t, 0, 0.7)) - 10 * span(t, 0.7, 1) * (1 - span(t, 0.7, 1))}px` }), null, 70],
};

// 0 to 1 while the needle drops, then back to 0 with a wobble
function comeBackSlow(t) {
  return t < 0.4 ? ease(t / 0.4) : 1 - spring(span(t, 0.4, 1));
}

const playing = new WeakSet();

function play(picture, delay = 0) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || playing.has(picture)) return;
  const runs = [];
  for (const [selector, [ms, move, pivot, gap = 0, frames]] of Object.entries(MOVES)) {
    const parts = [...picture.querySelectorAll(selector)];
    if (picture.matches(selector)) parts.push(picture);
    parts.forEach((part, i) => {
      if (pivot) {
        part.style.transformBox = pivot.includes('%') ? 'fill-box' : 'view-box';
        part.style.transformOrigin = pivot;
      }
      runs.push(part.animate(sample(frames ?? Math.round(ms / 25), t => move(t, i)), { duration: ms, delay: delay + i * gap }).finished);
    });
  }
  playing.add(picture);
  Promise.allSettled(runs).then(() => playing.delete(picture));
}

// Inside a section, each picture plays when it scrolls into view
const PICTURES = '.portrait, .picture, .threads li';
let watcher = null;

// The card's own picture stays still when it has just played on the way in
function watchPictures(sheet, sawPicture) {
  watcher?.disconnect();
  let delay = 500; // the first ones wait for the section to finish sliding in
  watcher = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, i) => play(entry.target, delay + i * 160));
    delay = 0;
  }, { root: sheet, threshold: 0.55 });
  sheet.querySelectorAll(PICTURES).forEach(picture => {
    if (!sawPicture || !picture.matches('.portrait')) watcher.observe(picture);
  });
}
