// The page is one day over the city. Scrolling the cards gives a single number,
// `progress` (0 = first card, morning; 4 = last card, midnight), and draw()
// works out the colour, clock, sun and city from it.
// STOPS comes from content.js, makeCity from city.js, gust and shout from wind.js,
// Sound from sound.js, play and watchPictures from pictures.js, brawl and swat from fight.js,
// makeLine from trolley.js, grabCard from grab.js.

const $ = id => document.getElementById(id);
const track = $('track');
const nav = document.querySelector('nav');
const sheet = $('sheet');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const LAST = STOPS.length - 1;

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const mix = (from, to, t) => from + (to - from) * t;
const rgb = channels => `rgb(${channels.map(Math.round).join(', ')})`;

/* ---------- Build the page from STOPS ---------- */

// Letters cut from different papers. Screen readers get the plain word.
function cutOut(element, text) {
  const tilt = [-5, 4, -2, 6, -4, 3];
  const plain = document.createElement('span');
  plain.className = 'read-only';
  plain.textContent = text;
  const letters = document.createElement('span');
  letters.className = 'cut-out';
  letters.setAttribute('aria-hidden', 'true');
  letters.append(...[...text].map((letter, i) => {
    const piece = document.createElement('i');
    piece.dataset.letter = letter;
    piece.className = ['white', 'ink', 'white', 'sky', 'ink'][i % 5];
    piece.style.setProperty('--turn', `${tilt[i % 6]}deg`);
    piece.style.setProperty('--size', [1.12, 0.96, 1.04, 1, 1.08, 0.94, 1.02][i % 7]);
    return piece;
  }));
  element.replaceChildren(plain, letters);
}
cutOut($('surname'), 'Arias');

track.innerHTML = STOPS.map((stop, i) => `
  <button class="card" data-i="${i}" aria-label="Open ${stop.name}" style="--tone: ${rgb(stop.sky)}">
    <div>
      <svg viewBox="0 0 200 276" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stop.art}</svg>
      <span class="big" data-name="${stop.name}">${stop.name}</span>
    </div>
  </button>`).join('');

const arrow = path => `<svg width="18" height="18" aria-hidden="true"><path d="${path}" fill="#fff"/></svg>`;

nav.innerHTML = `
  <button data-go="-1" aria-label="Earlier">${arrow('M15 1V17L2 9Z')}</button>
  ${STOPS.map((stop, i) => `<button class="stop" data-i="${i}" aria-label="${stop.part}, ${stop.name}"><span>${stop.part}</span></button>`).join('')}
  <button data-go="1" aria-label="Later">${arrow('M3 1V17L16 9Z')}</button>`;

const cards = [...track.children];
const stopButtons = [...nav.querySelectorAll('.stop')];

// Clock face: a long mark every hour, a short one every minute
$('ticks').innerHTML = Array.from({ length: 60 }, (_, i) => i % 5
  ? `<path d="M0-88V-84" transform="rotate(${i * 6})" stroke-width="1.5"/>`
  : `<path d="M0-88V-${i % 15 ? 76 : 68}" transform="rotate(${i * 6})" stroke-width="5"/>`).join('');

$('stars').innerHTML = Array.from({ length: 34 }, (_, i) => {
  const x = (i * 397) % 1440, y = 20 + (i * 211) % 420, r = 4 + (i * 7) % 9;
  return `<path fill="#fff" d="M${x} ${y - r}L${x + r / 4} ${y - r / 4}L${x + r} ${y}L${x + r / 4} ${y + r / 4}L${x} ${y + r}L${x - r / 4} ${y + r / 4}L${x - r} ${y}L${x - r / 4} ${y - r / 4}Z"/>`;
}).join('');

const lightCity = makeCity($('near'));
const lightStreet = makeCity($('street'));
const towerHours = document.querySelectorAll('.tower-hour');
const towerMinutes = document.querySelectorAll('.tower-minute');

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
  // The clock tower tells the same time
  towerHours.forEach(hand => hand.setAttribute('transform', `rotate(${minutes / 2} 513 112)`));
  towerMinutes.forEach(hand => hand.setAttribute('transform', `rotate(${minutes * 6} 513 112)`));

  // Sun crosses the sky, then a shadow turns it into a moon
  const day = progress / LAST;
  Sound.setDay(day);
  const size = $('disc').clientWidth;
  const x = mix(-0.22 * size, innerWidth - 0.8 * size, day);
  const y = innerHeight * (0.3 - 0.2 * Math.sin(day * Math.PI * 0.8));
  $('disc').style.transform = `translate(${x}px, ${y}px)`;
  $('shade').setAttribute('cx', mix(230, 62, Math.max(0, progress - 2.4) / 1.6));

  // Windows come on one by one. Birds leave, stars arrive.
  const evening = (progress - 0.8) / 3.2;
  lightCity(evening);
  $('home').style.setProperty('--glow', clamp(evening * 3, 0, 1));
  $('stars').style.opacity = clamp((progress - 2.4) / 1.2, 0, 1);
  $('birds').style.opacity = clamp(2.2 - progress, 0, 1);
  $('clouds').style.opacity = mix(0.75, 0.2, day);

  // Closer layers slide further, which gives the city its depth
  $('clouds').style.transform = `translateX(${progress * 14}px)`;
  $('far').style.transform = `translateX(${progress * -5}px)`;
  $('mid').style.transform = `translateX(${progress * -13}px)`;
  $('near').style.transform = `translateX(${progress * -26}px)`;

  // The first card is already a portrait, so the character waits off screen
  // and comes in as the day starts moving
  const arrival = clamp((progress - 0.1) / 0.8, 0, 1);
  $('geo').style.transform = `translateX(${(1 - arrival * arrival * (3 - 2 * arrival)) * 130}%)`;
  lean(progress);

  // Cards tilt and shrink away from the middle
  cards.forEach((card, k) => {
    const distance = clamp(k - progress, -1, 1);
    card.style.setProperty('--d', distance);
    card.style.setProperty('--a', Math.abs(distance));
  });

  const nearest = Math.round(progress);
  if (nearest !== current) {
    if (current >= 0 && sheet.hidden) Sound.play('wind', Math.sign(nearest - current));
    const blows = current >= 0 && sheet.hidden && !reducedMotion.matches;
    if (blows) gust(Math.sign(nearest - current), STOPS[nearest].wind);
    current = nearest;
    $('part').textContent = STOPS[current].part;
    stopButtons.forEach((button, k) => button.setAttribute('aria-current', k === current));
    cards.forEach((card, k) => card.classList.toggle('chosen', k === current));
  }
}

// The cards hold still. Pictures in a section play again when a mouse goes over
// them, or when you tap one.
const replay = event => {
  const picture = event.target.closest(PICTURES);
  if (picture && !event.target.closest('button') && !picture.contains(event.relatedTarget)) play(picture);
};
sheet.addEventListener('click', replay);
sheet.addEventListener('pointerover', event => { if (event.pointerType === 'mouse') replay(event); });

// The character is pushed by how fast the day moves and springs back upright.
// One spring that never restarts, so quick swipes can't make it jump.
const body = { angle: 0, speed: 0, last: null, push: 0, running: false, time: 0 };

function lean(progress) {
  body.push += (progress - (body.last ?? progress)) * -28;
  body.last = progress;
  startSwing();
}

function startSwing() {
  if (body.running || reducedMotion.matches || Math.abs(body.push) < 0.01) return;
  body.running = true;
  body.time = performance.now();
  requestAnimationFrame(swing);
}

function swing(now) {
  // Small fixed steps keep the spring the same at any frame rate
  let left = Math.min(50, now - body.time);
  body.time = now;
  body.speed += body.push;
  body.push = 0;
  for (; left > 0; left -= 4) {
    const seconds = Math.min(4, left) / 1000;
    body.speed += (-70 * body.angle - 11 * body.speed) * seconds;
    body.angle += body.speed * seconds;
  }
  const moving = Math.abs(body.angle) > 0.02 || Math.abs(body.speed) > 0.05;
  if (!moving) body.angle = body.speed = 0;
  $('figure').style.transform = `rotate(${body.angle}deg)`;
  $('geo').style.setProperty('--hair', `${body.angle * 1.6}deg`);
  body.running = moving;
  if (moving) requestAnimationFrame(swing);
}

/* ---------- The trolley ---------- */

const rideHome = makeLine($('line'));
const rideStreet = makeLine($('street-line'));
let streetInView = false;

function sendTrolley() {
  if (reducedMotion.matches || document.hidden) return;
  if (!sheet.hidden) {
    if (streetInView) rideStreet();
    return;
  }
  // Its wind ruffles the character as it goes by
  const { left, width } = $('geo').getBoundingClientRect();
  rideHome({ at: left + width / 2, passing: direction => {
    if (sheet.hidden && current > 0) {
      body.push += direction * 24;
      startSwing();
    }
  } });
}
setTimeout(function next() {
  sendTrolley();
  setTimeout(next, 12000 + Math.random() * 5000);
}, 2600);

// In a section it comes by when you reach the street
new IntersectionObserver(([entry]) => {
  streetInView = entry.isIntersecting;
  if (streetInView) setTimeout(sendTrolley, 700);
}, { root: sheet, threshold: 0.4 }).observe($('end'));

/* ---------- Moving between cards ---------- */

// The card we are on the way to, so quick presses add up instead of repeating
let heading = null;
const step = direction => goTo((heading ?? current) + direction);

function goTo(index, instantly = false) {
  if (!instantly) hideHint();
  const target = clamp(index, 0, LAST);
  heading = instantly ? null : target;
  track.scrollTo({
    left: target * cardStep(),
    behavior: instantly || reducedMotion.matches ? 'instant' : 'smooth',
  });
}

track.addEventListener('scroll', () => {
  draw();
  if (getProgress() === heading) heading = null; // arrived
}, { passive: true });

// A mouse wheel only goes up and down, so each turn moves one card.
// Trackpads that swipe sideways scroll on their own.
let wheelRest = 0;
track.addEventListener('wheel', event => {
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || event.ctrlKey) return;
  event.preventDefault();
  if (event.timeStamp < wheelRest) return;
  wheelRest = event.timeStamp + 350;
  step(Math.sign(event.deltaY));
}, { passive: false });

// Moving by hand cancels the trip
track.addEventListener('pointerdown', () => { heading = null; });

addEventListener('resize', () => {
  goTo(current, true);
  draw();
});

nav.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.go) step(Number(button.dataset.go));
  else goTo(Number(button.dataset.i));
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
  // Ignore the click that ends this drag, but not the next one
  setTimeout(() => { wasDragged = false; });
}
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);

/* ---------- Sound ---------- */

const soundButtons = document.querySelectorAll('.sound-button');
function switchSound() {
  const on = Sound.toggle();
  try { localStorage.sound = on ? 'on' : 'off'; } catch { /* private browsing: just forget it */ }
  soundButtons.forEach(each => {
    each.classList.toggle('playing', on);
    each.querySelector('span').textContent = on ? 'Stop music' : 'Play music';
  });
}
soundButtons.forEach(button => button.addEventListener('click', switchSound));

// Browsers need a click before any sound, so a returning visitor who left the
// music on hears it from their first click.
try {
  if (localStorage.sound === 'on') addEventListener('click', event => {
    if (!event.target.closest('.sound-button')) switchSound();
  }, { once: true });
} catch { /* no storage, no memory */ }

/* ---------- Opening a section ---------- */

// The address decides what is open (#projects), so links and the back button work.
const closeSection = () => { location.hash = 'city'; };

let tapped = null; // the card that was just tapped
let letGo = null; // ends the grab early

track.addEventListener('click', event => {
  const card = event.target.closest('.card');
  if (!card || wasDragged) return;
  const index = Number(card.dataset.i);
  if (index !== current) return goTo(index);
  tapped = card;
  location.hash = STOPS[index].id;
});

function showFromAddress(grabbed = false) {
  const index = STOPS.findIndex(stop => `#${stop.id}` === location.hash);

  if (index >= 0) {
    goTo(index, true);
    draw();
    cutOut($('st'), STOPS[index].name);
    $('body-in').innerHTML = STOPS[index].body;
    // Every section shows its card's picture. Some have a place for it in their text.
    let portrait = document.querySelector('.portrait');
    if (!portrait) {
      portrait = document.createElement('div');
      portrait.className = 'portrait hero in-turn';
      $('body-in').prepend(portrait);
    }
    portrait.innerHTML = `<svg viewBox="0 0 200 276" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${STOPS[index].art}</svg>`;
    hideHint();
    sheet.hidden = false;
    sheet.scrollTop = 0;
    if ($('demo-run')) setUpDemo();
    const route = document.querySelector('.route');
    if (route) setUpRoute(route);
    lightStreet(index === LAST ? 1 : (index - 0.4) / 3.2);
    $('end').style.setProperty('--glow', clamp(index - 1, 0, 1));
    slideIn(grabbed);
    watchPictures(sheet, grabbed && portrait);
    $('home').inert = true;
    $('st').focus({ preventScroll: true });
  } else if (!sheet.hidden) {
    sheet.hidden = true;
    $('home').inert = false;
    cards[current].focus({ preventScroll: true });
  }
}

// Notes API demo: the notes fight it out in a cloud and come out in order.
// Pressed again, a cat knocks them over.
function setUpDemo() {
  const list = $('demo-notes');
  const button = $('demo-run');
  const desk = list.parentElement;
  let planned = false;

  const minutesOf = note => {
    const [, hour, minute, half] = note.time.match(/(\d+):(\d+) (AM|PM)/);
    return (hour % 12 + (half === 'PM' ? 12 : 0)) * 60 + Number(minute);
  };
  const items = DEMO_NOTES.map((note, i) => {
    const item = document.createElement('li');
    item.style.setProperty('--lean', `${[-3, 2, -1.5, 3, -2][i % 5]}deg`);
    item.style.setProperty('--slip', `${[0, 26, 8, 30, 4][i % 5]}px`);
    const time = document.createElement('b');
    time.textContent = note.time;
    item.append(time, note.text);
    list.append(item);
    return { item, minutes: minutesOf(note) };
  });

  const change = () => {
    const order = planned ? [...items].sort((a, b) => a.minutes - b.minutes) : items;
    list.classList.toggle('planned', planned);
    list.append(...order.map(({ item }) => item));
  };

  button.addEventListener('click', async () => {
    if (desk.classList.contains('busy')) return; // one thing at a time
    planned = !planned;
    Sound.play('paper');
    if (reducedMotion.matches) {
      change();
    } else {
      desk.classList.add('busy');
      button.textContent = planned ? 'Sorting it out…' : 'Hey, get down!';
      await (planned ? brawl : swat)(list, items.map(({ item }) => item), change);
      desk.classList.remove('busy');
    }
    button.textContent = planned ? 'Mess it up again' : 'Plan my day';
  });
}

// Experience: a little bus follows the route while you scroll, and each stop turns
// over when the bus gets there.
const BUS = `<svg viewBox="0 0 44 72"><path d="M5 8Q22 0 39 8V62Q22 70 5 62Z" stroke="#fff" stroke-width="3"/>
  <path d="M10 50Q22 57 34 50V60Q22 65 10 60Z" fill="#fff"/><path class="tone" d="M10 12h24v5h-24zM10 22h24v22h-24z"/><path d="M14 27h16M14 33h16M14 39h16" stroke="#0a0608" stroke-width="3"/>
  <path d="M1 46h5v7H1zM38 46h5v7h-5z" fill="#fff"/></svg>`;

function setUpRoute(route) {
  const bus = document.createElement('div');
  bus.id = 'route-bus';
  bus.setAttribute('aria-hidden', 'true');
  bus.innerHTML = BUS;
  route.append(bus);
  const stops = [...route.querySelectorAll('.stop-row')];
  const placeOf = stop => stop.offsetTop + 28;

  if (reducedMotion.matches) { // parked where you are now
    bus.style.transform = `translateY(${placeOf(route.querySelector('.here'))}px)`;
    return;
  }

  let y = placeOf(stops[0]);
  let last = 0;
  let reached = 0;
  const goal = () => {
    const eyeLine = sheet.clientHeight * 0.42 - (route.getBoundingClientRect().top - sheet.getBoundingClientRect().top);
    // the end of the page is always the last stop
    const atEnd = sheet.scrollTop + sheet.clientHeight > sheet.scrollHeight - 40;
    return atEnd ? placeOf(stops.at(-1)) : clamp(eyeLine, placeOf(stops[0]), placeOf(stops.at(-1)));
  };
  const follow = now => {
    const target = goal();
    const step = 1 - Math.exp(-Math.min(50, now - last) / 130); // same speed at any frame rate
    last = now;
    const before = y;
    y += (target - y) * step;
    const arrived = Math.abs(target - y) < 0.3;
    if (arrived) y = target;
    bus.style.transform = `translateY(${y}px) rotate(${clamp((y - before) * 0.5, -5, 5)}deg)`;
    const passed = stops.filter(stop => placeOf(stop) <= y + 6).length;
    if (passed !== reached) {
      const stop = stops[Math.max(passed, reached) - 1];
      if (reached) stop.animate(sample(24, t => ({ transform: `rotate(${45 + 180 * spring(t)}deg) scale(${1 + 0.35 * bump(t)})` })), { duration: 700, pseudoElement: '::before' });
      reached = passed;
    }
    if (arrived || !route.isConnected) last = 0;
    else requestAnimationFrame(follow);
  };
  const wake = () => {
    if (!route.isConnected) return sheet.removeEventListener('scroll', wake);
    if (last) return;
    last = performance.now();
    requestAnimationFrame(follow);
  };
  sheet.addEventListener('scroll', wake, { passive: true });
  wake();
}

// Pieces of a section slide in from alternating sides
function slideIn(grabbed) {
  if (reducedMotion.matches) return;
  const wait = grabbed ? PULL + 30 : 0; // the page is still on its way up
  document.querySelectorAll('#st i').forEach((letter, i) => letter.animate(
    [{ transform: `translateY(${i % 2 ? 80 : -80}px) rotate(${i % 2 ? 40 : -40}deg)`, opacity: 0 }, {}],
    { duration: 380, delay: wait + 200 + i * 35, fill: 'backwards', easing: 'cubic-bezier(.2, 1.5, .4, 1)' },
  ));
  // Chat messages pop up one by one, from the side of whoever wrote them
  document.querySelectorAll('.bubble').forEach((bubble, i) => {
    bubble.style.transformOrigin = bubble.matches('.mine') ? '100% 60%' : '0% 60%';
    bubble.animate(sample(28, t => ({ transform: `scale(${spring(t)})` })), { duration: 700, delay: wait + 380 + i * 170, fill: 'backwards' });
  });
  document.querySelectorAll(`#body-in .in-turn:not(.bubble${grabbed ? ', .portrait' : ''})`).forEach((piece, i) => piece.animate(
    [{ transform: `translateX(${i % 2 ? 60 : -60}px) rotate(${i % 2 ? 2 : -2}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
    { duration: 420, delay: wait + 180 + Math.min(i, 6) * 70, fill: 'backwards', easing: 'cubic-bezier(.2, .9, .3, 1)' },
  ));
}

// Three slanted bands sweep across, and the screen changes behind them. Two white
// slashes shoot over the bands and snap shut once the new screen is there.
function cutTo(change, word) {
  if (reducedMotion.matches) return change();
  $('cut').querySelectorAll('i').forEach((band, i) => band.animate([
    { transform: 'translateX(-130%) skewX(-16deg)' },
    { transform: 'translateX(0) skewX(-16deg)', offset: 0.45 },
    { transform: 'translateX(0) skewX(-16deg)', offset: 0.55 },
    { transform: 'translateX(130%) skewX(-16deg)' },
  ], { duration: 620, delay: i * 70, easing: 'cubic-bezier(.6, 0, .3, 1)' }));
  $('cut').querySelectorAll('b').forEach((slash, i) => slash.animate([
    { transform: 'scaleX(0)', transformOrigin: '0 50%', easing: 'cubic-bezier(.1, .8, .3, 1)' },
    { transform: 'scaleX(1)', transformOrigin: '0 50%', offset: 0.36 },
    { transform: 'scaleX(1)', transformOrigin: '50% 50%', offset: 0.5, easing: 'cubic-bezier(.7, 0, .9, .5)' },
    { transform: 'scaleX(1) scaleY(0)', transformOrigin: '50% 50%' },
  ], { duration: 560, delay: 190 + i * 70 }));
  if (word) shout(word);
  setTimeout(change, 345);
}

$('back').addEventListener('click', closeSection);
addEventListener('hashchange', () => {
  const card = tapped;
  tapped = null;
  letGo?.(); // leaving halfway: everything goes back to its place first
  letGo = null;
  if (!card || reducedMotion.matches) {
    Sound.play('card');
    return cutTo(showFromAddress, STOPS.some(stop => `#${stop.id}` === location.hash) ? 'Fwip!' : 'Swish!');
  }
  showFromAddress(true);
  letGo = grabCard(card, document.querySelector('.portrait'), STOPS[card.dataset.i]);
  const mine = letGo;
  setTimeout(() => { if (letGo === mine) Sound.play('card'); }, PULL);
});

addEventListener('keydown', event => {
  if (event.key === 'Escape' && STOPS.some(stop => `#${stop.id}` === location.hash)) closeSection();
  if (!sheet.hidden) return;
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  step(direction);
});

draw();
showFromAddress();
