// Opening a card. It cracks where you tapped, bursts into pieces, and its picture
// flies up to fill the screen and plays its animation.
//   const show = crackOpen(card, x, y, art);  show.done is a promise, show.skip() ends
//   it early, and show.remove() takes everything away.

const HIT = 230;    // the cracks spread
const ZOOM = 520;   // the picture flies up
const WATCH = 1350; // you watch it play

// Cracks run out from the tap like a star, in zigzags. The pieces are what is left
// between them, so pieces and cracks always line up.
function shatter(w, h, x, y) {
  const M = 26; // a margin, so the tilted corners and the shadow belong to a piece too
  const COUNT = 8;
  const toEdge = angle => {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const reach = Math.min(
      cos > 0 ? (w + M - x) / cos : cos < 0 ? (-M - x) / cos : Infinity,
      sin > 0 ? (h + M - y) / sin : sin < 0 ? (-M - y) / sin : Infinity,
    );
    return { reach, angle, point: [x + cos * reach, y + sin * reach] };
  };
  const rays = Array.from({ length: COUNT }, (_, i) => {
    const edge = toEdge((i + 0.15 + Math.random() * 0.7) / COUNT * Math.PI * 2);
    // Zigzag points on the way out. The second one is where cracks join up.
    const zigzag = [0.14, 0.4, 0.62, 0.82].map((share, k) => {
      const along = edge.reach * (share + (Math.random() - 0.5) * 0.1);
      const aside = (k % 2 ? 1 : -1) * (4 + Math.random() * 9);
      return [
        x + Math.cos(edge.angle) * along - Math.sin(edge.angle) * aside,
        y + Math.sin(edge.angle) * along + Math.cos(edge.angle) * aside,
      ];
    });
    return { ...edge, inner: zigzag.slice(0, 2), outer: [zigzag[1], ...zigzag.slice(2), edge.point] };
  });
  const corners = [[-M, -M], [w + M, -M], [w + M, h + M], [-M, h + M]]
    .map(point => ({ point, angle: (Math.atan2(point[1] - y, point[0] - x) + Math.PI * 2) % (Math.PI * 2) }));

  const pieces = [];
  rays.forEach((ray, i) => {
    const next = rays[(i + 1) % COUNT];
    const end = next.angle + (i === COUNT - 1 ? Math.PI * 2 : 0);
    const between = corners
      .map(({ point, angle }) => ({ point, angle: angle < ray.angle ? angle + Math.PI * 2 : angle }))
      .filter(({ angle }) => angle < end)
      .sort((a, b) => a.angle - b.angle)
      .map(({ point }) => point);
    const inside = [[x, y], ...ray.inner, ...[...next.inner].reverse()];
    const outside = [...ray.outer, ...between, ...[...next.outer].reverse()];
    if (i % 2) pieces.push(inside, outside);
    else pieces.push([[x, y], ray.inner[0], ...outside, next.inner[0]]);
  });
  const cracks = rays.map((ray, i) => {
    const across = i % 2 ? `M${ray.inner[1]}L${rays[(i + 1) % COUNT].inner[1]}` : '';
    return `M${x} ${y}L${ray.inner.join('L')}L${ray.outer.slice(1).join('L')}${across}`;
  });
  return { pieces, cracks };
}

// The outline of a card lying at its usual tilt, so cracks stop where the card does
function cardOutline(w, h) {
  const turn = -5 * Math.PI / 180;
  return [[0.09, 0], [1, 0.03], [0.91, 1], [0, 0.96]].map(([u, v]) => {
    const dx = (u - 0.5) * w, dy = (v - 0.5) * h;
    return [w / 2 + dx * Math.cos(turn) - dy * Math.sin(turn), h / 2 + dx * Math.sin(turn) + dy * Math.cos(turn)];
  });
}

const IMPACT = 'M0 -60L9 -17L38 -44L20 -9L66 -4L22 9L44 40L10 20L3 64L-9 21L-40 46L-20 10L-62 6L-21 -8L-42 -40L-10 -20Z';

const polygon = points => `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;

function crackOpen(card, tapX, tapY, { art, name }) {
  const box = card.getBoundingClientRect();
  const w = card.offsetWidth, h = card.offsetHeight;
  const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  const left = middle.x - w / 2, top = middle.y - h / 2;
  // From the keyboard there is no tap, so it cracks near the middle
  const x = clamp((tapX || middle.x + w * 0.08) - left, w * 0.2, w * 0.8);
  const y = clamp((tapY || middle.y - h * 0.08) - top, h * 0.2, h * 0.8);
  const { pieces, cracks } = shatter(w, h, x, y);

  const stage = document.createElement('div');
  stage.id = 'crack';
  stage.setAttribute('aria-hidden', 'true');
  stage.style.setProperty('--tone', card.style.getPropertyValue('--tone'));
  stage.innerHTML = `
    <div class="flood"><div class="burst"></div></div>
    <div class="scene"><svg viewBox="0 0 200 276" preserveAspectRatio="xMidYMid slice">${art}</svg></div>
    <div class="pieces" style="left:${left}px;top:${top}px;width:${w}px;height:${h}px">
      ${pieces.map(points => `<div class="piece" style="clip-path:${polygon(points)}"><div class="${card.className}">${card.innerHTML}</div></div>`).join('')}
      <svg class="cracks" width="${w}" height="${h}" style="clip-path:${polygon(cardOutline(w, h))}">${['under', 'over'].map(name => cracks.map(d => `<path class="${name}" d="${d}" pathLength="1"/>`).join('')).join('')}</svg>
      <svg class="impact" viewBox="-70 -70 140 140" style="left:${x}px;top:${y}px;width:${w * 0.62}px"><path d="${IMPACT}" stroke="#0a0608" stroke-width="16"/><path d="${IMPACT}" fill="#fff"/></svg>
    </div>
    <h2 class="big title" style="font-size:min(${150 / name.length}vw, 24vh, 230px)"></h2>`;
  const word = soundWord('Krak!', 'krak');
  word.style.cssText = `left:${middle.x}px;top:${top + h * 0.02}px;font-size:${w * 0.42}px`;
  stage.append(word);
  cutOut(stage.querySelector('.title'), name);
  document.body.append(stage);
  card.style.visibility = 'hidden';

  const find = selector => stage.querySelector(selector);
  const scene = find('.scene');

  // 1. Crack: the card jolts, and the lines shoot out in two bursts
  find('.pieces').animate(sample(12, t => ({
    transform: `translate(${Math.sin(t * 40) * 9 * (1 - t)}px, ${Math.cos(t * 33) * 6 * (1 - t)}px) scale(${1 - 0.05 * bump(span(t, 0, 0.5))})`,
  })), { duration: HIT });
  stage.querySelectorAll('.cracks path').forEach((path, i) => path.animate([
    { strokeDasharray: '0 1' },
    { strokeDasharray: '.45 1', offset: 0.3 },
    { strokeDasharray: '.45 1', offset: 0.55 },
    { strokeDasharray: '1 1' },
  ], { duration: HIT * 0.8, delay: (i % cracks.length) * 5, fill: 'both' }));

  find('.impact').animate(sample(12, t => ({ transform: `translate(-50%, -50%) scale(${1.4 * spring(span(t, 0, 0.8)) * (1 - ease(span(t, 0.3, 0.75)))}) rotate(${40 * t}deg)` })), { duration: HIT, fill: 'both' });
  word.animate([
    { transform: 'translate(-50%, -50%) rotate(-12deg) scale(.4)', easing: 'cubic-bezier(.1, .9, .3, 1)' },
    { transform: 'translate(-50%, -50%) rotate(-7deg) scale(1.1)', offset: 0.3 },
    { transform: 'translate(-50%, -50%) rotate(-7deg) scale(1)', offset: 0.62, easing: 'cubic-bezier(.6, 0, 1, .7)' },
    { transform: 'translate(-50%, -100vh) rotate(-26deg) scale(1.7)' },
  ], { duration: 520, fill: 'both' });

  // 2. Burst: pieces fly at you, away from the tap
  stage.querySelectorAll('.piece').forEach((piece, i) => {
    const points = pieces[i];
    const cx = points.reduce((sum, p) => sum + p[0], 0) / points.length;
    const cy = points.reduce((sum, p) => sum + p[1], 0) / points.length;
    const away = Math.atan2(cy - y, cx - x);
    const far = Math.max(innerWidth, innerHeight) * (0.75 + Math.random() * 0.45);
    const spin = (Math.random() - 0.5) * 260;
    piece.style.transformOrigin = `${cx}px ${cy}px`;
    piece.animate([
      { transform: 'none' },
      { transform: `translate(${Math.cos(away) * 16}px, ${Math.sin(away) * 16}px) rotate(${spin * 0.03}deg)`, offset: 0.16, easing: 'cubic-bezier(.45, .1, .8, .6)' },
      { transform: `translate(${Math.cos(away) * far}px, ${Math.sin(away) * far}px) rotate(${spin}deg) scale(1.9)` },
    ], { duration: 620, delay: HIT, fill: 'both' });
  });
  find('.cracks').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 60, delay: HIT, fill: 'both' });

  // 3. Zoom: the picture was behind the pieces all along
  const tilt = 'rotate(-5deg)';
  const endTilt = innerWidth / innerHeight > 0.75 ? -5 : 0; // stays tilted where you can see its edges
  const small = h / scene.offsetHeight;
  const from = `translate(${middle.x - innerWidth / 2}px, ${middle.y - innerHeight / 2}px)`;
  scene.animate(sample(30, t => {
    const go = spring(t);
    return { transform: `translate(${(middle.x - innerWidth / 2) * (1 - go)}px, ${(middle.y - innerHeight / 2) * (1 - go)}px) rotate(${mix(-5, endTilt, go)}deg) scale(${small * 0.94 + (1 - small * 0.94) * go})` };
  }), { duration: ZOOM * 1.5, delay: HIT, fill: 'both' });
  find('.flood').animate([
    { transform: `${from} ${tilt} scale(0)`, easing: 'cubic-bezier(.2, .7, .3, 1)' },
    { transform: `${from} rotate(8deg) scale(1)` },
  ], { duration: ZOOM * 0.8, delay: HIT, fill: 'both' });

  // 4. Watch it play, with its name dropping in letter by letter
  stage.querySelectorAll('.title i').forEach((letter, i) => letter.animate(sample(24, t => ({
    transform: `translateY(${(1 - spring(t)) * 60}vh) rotate(${(1 - spring(t)) * (i % 2 ? 50 : -50)}deg)`,
  })), { duration: 620, delay: HIT + ZOOM * 0.45 + i * 32, fill: 'backwards' }));
  play(scene, HIT + ZOOM * 0.55);

  let finish;
  const done = new Promise(resolve => { finish = resolve; });
  const timer = setTimeout(finish, HIT + ZOOM + WATCH);
  const skip = () => { clearTimeout(timer); finish(); };
  // A quick double tap is still one tap, so it only skips once the card has burst
  setTimeout(() => stage.addEventListener('click', skip), HIT + 200);
  return {
    done,
    skip,
    remove() {
      clearTimeout(timer);
      stage.remove();
      card.style.visibility = '';
    },
  };
}
