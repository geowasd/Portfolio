// The page is one day over the city. Scrolling the cards gives a single number,
// `progress` (0 = first card, morning; 4 = last card, midnight), and draw()
// works out the colour, clock, sun and windows from it.
// STOPS comes from content.js.

const $ = id => document.getElementById(id);
const track = $('track');
const nav = document.querySelector('nav');
const sheet = $('sheet');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const LAST = STOPS.length - 1;
const INK = '#0a0608';

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const mix = (from, to, t) => from + (to - from) * t;
const rgb = channels => `rgb(${channels.map(Math.round).join(', ')})`;

/* ---------- Build the page from STOPS ---------- */

track.innerHTML = STOPS.map((stop, i) => `
  <button class="card" data-i="${i}" aria-label="Open ${stop.name}" style="--tone: ${rgb(stop.sky)}">
    <div>
      <svg viewBox="0 0 200 180" aria-hidden="true">${stop.art}</svg>
      <span class="big">${stop.name}</span>
    </div>
  </button>`).join('');

const arrow = path => `<svg width="18" height="18" aria-hidden="true"><path d="${path}" fill="#fff"/></svg>`;

nav.innerHTML = `
  <button data-go="-1" aria-label="Earlier">${arrow('M15 1V17L2 9Z')}</button>
  ${STOPS.map((stop, i) => `<button class="stop" data-i="${i}" aria-label="${stop.part}, ${stop.name}"><span>${stop.part}</span></button>`).join('')}
  <button data-go="1" aria-label="Later">${arrow('M3 1V17L16 9Z')}</button>`;

const cards = [...track.children];
const stopButtons = [...nav.querySelectorAll('.stop')];

// Mill buildings: x, y, width, height, rows of windows
const MILLS = [
  [0, 120, 300, 140, 5],
  [320, 150, 250, 110, 4],
  [640, 105, 330, 155, 5],
  [1000, 140, 220, 120, 4],
  [1240, 95, 200, 165, 6],
];

function buildCity() {
  const walls = MILLS.map(([x, y, w, h]) => `<path d="M${x} ${y}h${w}v${h}h-${w}z"/>`).join('');
  const ground = 'M0 222H1440V260H0Z';
  const clockTower = 'M462 260V74H454V64H468L491 26L494 4L497 26L520 64H534V74H526V260Z';
  const smokestack = 'M1100 150L1105 20H1099V10H1131V20H1125L1130 150Z';
  const sawtoothRoof = 'M700 105L730 86L760 105L790 86L820 105L850 86L880 105Z';

  let windows = '';
  for (const [x, y, w, , rows] of MILLS) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < Math.floor(w / 30); col++) {
        windows += `<path class="window" d="M${x + 12 + col * 30} ${y + 29 + row * 24}v-9q4.5-6 9 0v9z" fill="#ffe27a"/>`;
      }
    }
  }

  $('city').innerHTML = `
    <g fill="${INK}">${walls}<path d="${ground}${clockTower}${smokestack}${sawtoothRoof}"/></g>
    <circle cx="494" cy="98" r="19" fill="#fff"/>
    <path d="M494 85V98L503 103" fill="none" stroke="${INK}" stroke-width="3.5"/>
    ${windows}`;
}
buildCity();

// Give each window a fixed "random" moment (0 to 1) to switch on
const windows = [...document.querySelectorAll('.window')]
  .map((element, i) => ({ element, turnsOnAt: ((i * 37) % 101) / 101 }));

$('ticks').innerHTML = Array.from({ length: 12 }, (_, i) =>
  `<path d="M0-90V-${i % 3 ? 80 : 70}" transform="rotate(${i * 30})"/>`).join('');

/* ---------- Draw the time of day ---------- */

let current = -1; // index of the card in the middle

const cardStep = () => cards[1].offsetLeft - cards[0].offsetLeft;

function getProgress() {
  const raw = clamp(track.scrollLeft / cardStep(), 0, LAST);
  const nearest = Math.round(raw);
  return Math.abs(raw - nearest) < 0.02 ? nearest : raw; // land exactly on a card
}

function draw() {
  const progress = getProgress();
  const i = Math.min(LAST - 1, Math.floor(progress));
  const t = progress - i;
  const from = STOPS[i];
  const to = STOPS[i + 1];

  // Sky: blend between the two nearest colours
  const sky = rgb(from.sky.map((channel, k) => mix(channel, to.sky[k], t)));
  document.documentElement.style.setProperty('--sky', sky);
  $('pack').style.fill = sky;

  // Clock
  const minutes = Math.round(mix(from.minutes, to.minutes, t));
  const hour = Math.floor(minutes / 60);
  $('hhmm').textContent = `${(hour + 11) % 12 + 1}:${String(minutes % 60).padStart(2, '0')}`;
  $('hour').setAttribute('transform', `rotate(${minutes / 2})`);
  $('min').setAttribute('transform', `rotate(${minutes * 6})`);

  // Sun crosses the sky, then a shadow turns it into a moon
  const day = progress / LAST;
  const size = $('disc').clientWidth;
  const x = mix(-0.22 * size, innerWidth - 0.8 * size, day);
  const y = innerHeight * (0.3 - 0.2 * Math.sin(day * Math.PI * 0.8));
  $('disc').style.transform = `translate(${x}px, ${y}px)`;
  $('shade').setAttribute('cx', mix(230, 62, Math.max(0, progress - 2.4) / 1.6));

  // Windows light up through the evening
  const evening = (progress - 0.9) / 3.6;
  for (const { element, turnsOnAt } of windows) element.style.opacity = turnsOnAt < evening ? 1 : 0;

  // Cards tilt and shrink away from the middle
  cards.forEach((card, k) => {
    const distance = clamp(k - progress, -1, 1);
    card.style.setProperty('--d', distance);
    card.style.setProperty('--a', Math.abs(distance));
  });

  const nearest = Math.round(progress);
  if (nearest !== current) {
    current = nearest;
    $('part').textContent = STOPS[current].part;
    stopButtons.forEach((button, k) => button.setAttribute('aria-current', k === current));
  }
}

/* ---------- Moving between cards ---------- */

function goTo(index, instantly = false) {
  if (!instantly) hideHint();
  track.scrollTo({
    left: clamp(index, 0, LAST) * cardStep(),
    behavior: instantly || reducedMotion.matches ? 'instant' : 'smooth',
  });
}

track.addEventListener('scroll', draw, { passive: true });

addEventListener('resize', () => {
  goTo(current, true);
  draw();
});

nav.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  goTo(button.dataset.go ? current + Number(button.dataset.go) : Number(button.dataset.i));
});

// The hint has done its job once someone moves or opens a card.
function hideHint() {
  $('hint').classList.add('done');
}
track.addEventListener('touchmove', hideHint, { passive: true });

// Touch scrolls on its own. This adds dragging with a mouse.
let drag = null;
let wasDragged = false;

track.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse') return;
  drag = { x: event.clientX, scroll: track.scrollLeft };
  wasDragged = false;
});

addEventListener('pointermove', event => {
  if (!drag) return;
  const moved = event.clientX - drag.x;
  if (Math.abs(moved) > 6) {
    wasDragged = true;
    track.classList.add('drag');
    hideHint();
  }
  if (wasDragged) track.scrollLeft = drag.scroll - moved * 1.3;
});

function endDrag() {
  if (!drag) return;
  drag = null;
  if (!wasDragged) return;
  const target = current;
  track.classList.remove('drag');
  goTo(target);
}
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);

/* ---------- Opening a section ---------- */

// The address decides what is open (#projects), so links and the back button work.
const closeSection = () => { location.hash = 'city'; };

track.addEventListener('click', event => {
  const card = event.target.closest('.card');
  if (!card || wasDragged) {
    wasDragged = false; // this click was the end of a drag
    return;
  }
  const index = Number(card.dataset.i);
  if (index === current) location.hash = STOPS[index].id;
  else goTo(index);
});

function showFromAddress() {
  const index = STOPS.findIndex(stop => `#${stop.id}` === location.hash);

  if (index >= 0) {
    goTo(index, true);
    draw();
    $('st').textContent = STOPS[index].name;
    $('body-in').innerHTML = STOPS[index].body;
    hideHint();
    if ($('demo-run')) setUpDemo();
    sheet.hidden = false;
    sheet.scrollTop = 0;
    $('home').inert = true;
    $('st').focus({ preventScroll: true });
  } else if (!sheet.hidden) {
    sheet.hidden = true;
    $('home').inert = false;
    cards[current].focus({ preventScroll: true });
  }
}

// Notes API demo: messy notes slide into a schedule, and back again.
function setUpDemo() {
  const list = $('demo-notes');
  const button = $('demo-run');
  let planned = false;

  const minutesOf = note => {
    const [, hour, minute, half] = note.time.match(/(\d+):(\d+) (AM|PM)/);
    return (hour % 12 + (half === 'PM' ? 12 : 0)) * 60 + Number(minute);
  };
  const items = DEMO_NOTES.map(note => {
    const item = document.createElement('li');
    const time = document.createElement('b');
    time.textContent = note.time;
    item.append(time, note.text);
    list.append(item);
    return { item, minutes: minutesOf(note) };
  });

  button.addEventListener('click', () => {
    planned = !planned;
    const before = items.map(({ item }) => item.offsetTop);
    const order = planned ? [...items].sort((a, b) => a.minutes - b.minutes) : items;

    list.classList.toggle('planned', planned);
    list.append(...order.map(({ item }) => item));
    button.textContent = planned ? 'Mess it up again' : 'Plan my day';

    if (reducedMotion.matches) return;
    items.forEach(({ item }, i) => item.animate(
      [{ transform: `translateY(${before[i] - item.offsetTop}px)` }, { transform: 'none' }],
      { duration: 450, delay: i * 40, fill: 'backwards', easing: 'cubic-bezier(.3, 1.3, .5, 1)' },
    ));
  });
}

// Three slanted bands sweep across, and the screen changes behind them
function cutTo(change) {
  if (reducedMotion.matches) return change();
  [...$('cut').children].forEach((band, i) => band.animate([
    { transform: 'translateX(-130%) skewX(-16deg)' },
    { transform: 'translateX(0) skewX(-16deg)', offset: 0.45 },
    { transform: 'translateX(0) skewX(-16deg)', offset: 0.55 },
    { transform: 'translateX(130%) skewX(-16deg)' },
  ], { duration: 620, delay: i * 70, easing: 'cubic-bezier(.6, 0, .3, 1)' }));
  setTimeout(change, 345);
}

$('back').addEventListener('click', closeSection);
addEventListener('hashchange', () => cutTo(showFromAddress));

addEventListener('keydown', event => {
  if (!sheet.hidden) {
    if (event.key === 'Escape') closeSection();
    return;
  }
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  goTo(current + direction);
});

draw();
showFromAddress();
