// Opening a card. The character leaps up and grabs it, and then one of two things:
// - Most cards he pulls right at you, until the picture fills the screen and you go
//   through it into the page.
// - When the page has a place for the card's picture (About, Contact), he yanks the
//   card up and the page comes up with it. He lets go and the card drops into place.
// grabCard() moves things only while it runs: afterwards the page is as it was.
//
// Everything follows one clock, in milliseconds. To change the pace, change these.
const GRAB = 210; // his hand closes on the card
const PULL = 275; // he yanks
const APEX = 570; // top of the pull: he lets go
const LAND = 780; // the card is in its place
const OVER = 900; // the last bits have faded

// His leap, drawn on the same grid as the standing figure. The fist is at 3, -30.
const LEAP_BODY = `
  <path d="M-11 -14L-14 -33L-6 -43H13L20 -34L17 -14Z"/>
  <path d="M32 92L20 66L-14 38L-20 28L-12 -18H17L14 20L46 48Z"/>
  <path d="M80 54L98 62L127 92L143 126L134 138L122 132L107 104L88 88Z"/>
  <path d="M50 44H73L82 55L96 62L91 168H32L28 84L38 58Z"/>
  <path d="M33 158H64L60 214L40 262L47 275L40 283L10 271L15 261L24 255L32 208Z"/>
  <path d="M58 158H91L124 197L120 211L105 241L114 254L106 261L79 254L80 243L93 208L70 198Z"/>`;
const leapSvg = inside => `<svg viewBox="-40 -60 200 360">${inside}</svg>`;

function leaper() {
  const curls = document.getElementById('curls').innerHTML;
  const folds = [...document.querySelectorAll('#geo .curl')].map(each => each.outerHTML).join('');
  const body = `<g>${curls}</g>${LEAP_BODY}`;
  return leapSvg(`
    <g fill="#fff" stroke="#fff" stroke-width="0" transform="translate(-4 -1)">${body}</g>
    <g stroke="#0a0608" stroke-width="0">${body}</g>${folds}
    <path class="fold" d="M-6 4L8 8M2 34L16 24M108 96L118 84M40 168H88M84 184L98 196M40 214L54 218"/>
    <path d="M-7 -36V-24M0 -38V-25M7 -38V-25M13 -36V-25" stroke="#fff" stroke-width="2.5"/>
    <path d="M12 274L42 283M80 256L108 261" stroke="#fff" stroke-width="3"/>
    <g transform="rotate(-6 61 100)"><path class="tone" d="M43 70L49 62H75L81 70L83 128L77 137H47L41 128Z"/>
    <path d="M41 128L83 90V128L77 137H47Z" fill="url(#dots)" opacity=".45"/>
    <path d="M46 102H78V127H46ZM44 78H80M53 62V54H71V62M62 78V92M50 110H74" fill="none" stroke="#0a0608" stroke-width="2.5"/></g>`);
}

const CRACKLE = 'M0 -70L7 -22L30 -58L22 -20L68 -34L28 -6L74 12L26 12L48 52L14 24L8 72L-8 24L-44 56L-24 14L-74 18L-28 -4L-66 -36L-20 -20L-26 -60L-6 -24Z';
const TORN = Array.from({ length: 41 }, (_, i) => `${i * 2.5}% ${[34, 8, 26, 0, 40, 14][i % 6]}%`).join(', ');

// card: the card on the home page. slot: where its picture lives on the open page, or null.
function grabCard(card, slot, { name, art }) {
  const home = card.getBoundingClientRect();
  const u = document.getElementById('geo').clientHeight / 330; // one unit of the figure
  const standing = document.getElementById('geo').getBoundingClientRect();
  const W = innerWidth, H = innerHeight;
  // Big enough that the picture alone, without its frame, covers the screen
  const cover = 1.05 * Math.max(W / 0.84, H / 0.99);
  // Drawn close to the size it ends at, so it stays sharp
  const w = slot ? slot.offsetWidth : cover / 1.6;
  const h = w * 1.38;

  const start = { x: home.left + home.width / 2, y: home.top + home.height / 2, size: card.offsetWidth / w };

  /* Where the card is at a moment */
  const weightAt = ms => bump(span(ms, GRAB, PULL + 70)); // it sags when he hangs on to it

  function dropIn() {
    const place = slot.getBoundingClientRect();
    // A card's paper leans a little to the right and has a thinner frame than the picture
    const end = { x: place.left + place.width / 2, y: place.top + place.height / 2 + (h - slot.offsetHeight) / 2 - h * 0.012, turn: -1, size: 0.96 };
    const top = Math.min(start.y, end.y) - H * 0.4;
    return ms => {
      const up = Math.sin(span(ms, PULL, APEX) * Math.PI / 2);
      const down = span(ms, APEX, LAND);
      const fall = down * down * (3 - 2 * down);
      const across = ease(span(ms, PULL, LAND));
      const thud = Math.sin(span(ms, LAND, OVER) * Math.PI);
      return {
        x: mix(start.x, end.x, across),
        y: mix(mix(start.y, top, up), end.y, fall) + weightAt(ms) * 16,
        turn: mix(-5, end.turn, across) + weightAt(ms) * 5 - 13 * Math.sin(Math.PI * span(ms, PULL, LAND)),
        size: mix(start.size, end.size, across) + 0.16 * bump(span(ms, PULL, LAND)) - 0.025 * thud,
      };
    };
  }

  function zoomIn() {
    const last = cover * 1.4 / w;
    return ms => {
      const near = ease(span(ms, PULL - 30, OVER + 60));
      const size = start.size * (last / start.size) ** near; // grows by the same share every moment
      const middle = ease(span(ms, PULL - 30, OVER - 190));
      return {
        x: mix(start.x, W / 2, middle),
        // the middle of the picture sits a bit above the middle of the card
        y: mix(start.y, H / 2, middle) + h * size * 0.08 * middle - H * 0.1 * bump(span(ms, PULL, OVER - 190)) + weightAt(ms) * 16,
        turn: -5 * (1 - middle) + weightAt(ms) * 5 - 8 * bump(span(ms, PULL, OVER - 150)),
        size,
      };
    };
  }

  const cardAt = slot ? dropIn() : zoomIn();
  // The moment the picture covers the whole screen, and the page can be put behind it
  const covers = ms => {
    const { x, y, turn, size } = cardAt(ms);
    const angle = -turn * Math.PI / 180;
    return [[0, 0], [W, 0], [0, H], [W, H]].every(([px, py]) => {
      const dx = (px - x) / size, dy = (py - y) / size;
      return Math.abs(dx * Math.cos(angle) - dy * Math.sin(angle)) < w * 0.42 && Math.abs(dx * Math.sin(angle) + dy * Math.cos(angle)) < h * 0.455;
    });
  };
  let covered = PULL;
  while (!slot && covered < OVER - 60 && !covers(covered)) covered += 5;

  // The spot on its top edge that he holds
  function gripAt(ms) {
    const { x, y, turn, size } = cardAt(ms);
    const angle = turn * Math.PI / 180;
    const dx = w * size * 0.2, dy = -h * size * 0.485;
    return { x: x + dx * Math.cos(angle) - dy * Math.sin(angle), y: y + dx * Math.sin(angle) + dy * Math.cos(angle) };
  }
  /* Where his fist is, and how he hangs from it */
  const rest = { x: standing.left + 17 * u, y: standing.top - 14 * u };
  const grown = 1.3;
  const sharp = slot ? 1.3 : 2.4; // drawn this much bigger, so growing doesn't blur him
  const v = u * sharp;
  function heAt(ms) {
    if (ms < GRAB) {
      const t = ms / GRAB;
      const go = 1 - (1 - t) ** 2;
      const grip = gripAt(GRAB);
      return { x: mix(rest.x, grip.x, go), y: mix(rest.y, grip.y, go) - H * 0.05 * Math.sin(Math.PI * t), turn: mix(24, -8, go), size: mix(1, grown, go) };
    }
    const swing = -8 + 22 * ease(span(ms, GRAB, APEX));
    if (!slot) {
      // Pulling it at you, he grows with the card, then swings off past your shoulder
      const off = span(ms, APEX - 40, OVER - 110) ** 2;
      const grip = gripAt(ms);
      return { x: grip.x + W * 1.1 * off, y: grip.y - H * 1.1 * off, turn: swing + 40 * off, size: grown * (cardAt(ms).size / start.size) ** 0.8 };
    }
    if (ms <= APEX) return { ...gripAt(ms), turn: swing, size: grown };
    const free = (ms - APEX) / (OVER - APEX);
    const last = gripAt(APEX);
    return { x: last.x + W * 0.12 * free, y: last.y - H * 0.25 * free - H * 1.1 * free * free, turn: swing + 50 * free, size: grown + 0.2 * free };
  }

  const stage = document.createElement('div');
  stage.id = 'grab';
  stage.setAttribute('aria-hidden', 'true');
  stage.style.setProperty('--tone', card.style.getPropertyValue('--tone'));
  stage.innerHTML = `
    ${slot ? `<div class="torn" style="clip-path:polygon(0 100%, ${TORN}, 100% 100%)"></div>` : ''}
    <div class="held card chosen" style="--card:${w}px"><div><svg viewBox="0 0 200 276" preserveAspectRatio="xMidYMid slice">${art}</svg><span class="big" data-name="${name}">${name}</span></div></div>
    <svg class="crackle" viewBox="-80 -80 160 160"><path d="${CRACKLE}" stroke="#0a0608" stroke-width="12"/><path d="${CRACKLE}" fill="#fff"/></svg>
    ${['ghost', 'ghost', ''].map((kind, i) => `<div class="he ${kind}" style="width:${200 * v}px;height:${360 * v}px;transform-origin:${43 * v}px ${30 * v}px">${kind ? leapSvg(`<g class="${i ? 'pale' : 'paper'}"><g>${document.getElementById('curls').firstElementChild.outerHTML}</g>${LEAP_BODY}</g>`) : leaper()}</div>`).join('')}`;
  const word = soundWord('Yoink!', 'yoink');
  word.style.fontSize = `${card.offsetWidth * 0.35}px`;
  stage.append(word);

  const runs = [];
  const run = (element, pose) => {
    runs.push(element.animate(sample(Math.round(OVER / 12), t => pose(t * OVER)), { duration: OVER, fill: 'both' }));
  };
  document.body.append(stage);
  card.style.visibility = 'hidden';
  if (slot) slot.style.visibility = 'hidden';
  document.getElementById('geo').style.visibility = 'hidden';

  const held = stage.querySelector('.held');
  run(held, ms => {
    const { x, y, turn, size } = cardAt(ms);
    return { transform: `translate(${x - w / 2}px, ${y - h / 2}px) rotate(${turn}deg) scale(${size})` };
  });
  stage.querySelectorAll('.he').forEach((he, i) => run(he, ms => {
    const { x, y, turn, size } = heAt(Math.max(0, ms - (2 - i) * 34)); // the ghosts are a little behind
    return { transform: `translate(${x - 43 * v}px, ${y - 30 * v}px) rotate(${turn}deg) scale(${size / sharp})` };
  }));

  const spark = gripAt(GRAB);
  run(stage.querySelector('.crackle'), ms => {
    const t = span(ms, GRAB - 20, GRAB + 170);
    return { transform: `translate(${spark.x}px, ${spark.y}px) translate(-50%, -50%) scale(${1.25 * Math.sin(Math.PI * t ** 0.6)}) rotate(${-20 + 50 * t}deg)` };
  });
  run(word, ms => {
    const t = span(ms, GRAB, GRAB + 170);
    const gone = span(ms, PULL + 60, APEX + 40);
    return { transform: `translate(${start.x}px, ${start.y + card.offsetHeight * 0.12 - H * 1.2 * gone * gone}px) translate(-50%, -50%) rotate(${-9 - 12 * gone}deg) scale(${t && spring(t)})` };
  });

  // These wait on the same clock as the motion, so a slow phone can't cut it short
  const at = (ms, then) => {
    const timer = stage.animate(null, { duration: ms });
    timer.onfinish = then;
    runs.push(timer);
  };
  if (slot) {
    // The page comes up with the card, torn edge first
    const pageAt = ms => 1 - ease(span(ms, PULL - 20, APEX + 90));
    run(sheet, ms => ({ transform: `translateY(${pageAt(ms) * 100}%)` }));
    run(stage.querySelector('.torn'), ms => ({ transform: `translateY(${pageAt(ms) * (H + 40)}px)` }));
    // The card's name stays on the way up and is gone when it lands, because the page has a title
    runs.push(held.querySelector('.big').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay: LAND - 170, fill: 'both' }));
    // Landed: swap the held card for the real picture, which starts to play
    at(LAND, () => {
      slot.style.visibility = '';
      play(slot);
      runs.push(held.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OVER - LAND, fill: 'both' }));
    });
  } else {
    // The page waits behind the picture and settles as the picture clears
    run(sheet, ms => ({ opacity: ms >= covered ? 1 : 0, transform: `scale(${1 - 0.1 * (1 - span(ms, covered, OVER)) ** 3})` }));
    runs.push(held.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OVER - covered - 20, delay: covered + 20, fill: 'both', easing: 'ease-in-out' }));
  }

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    runs.forEach(motion => motion.cancel());
    stage.remove();
    card.style.visibility = document.getElementById('geo').style.visibility = '';
    if (slot) slot.style.visibility = '';
  };
  at(OVER, finish);
  return finish;
}
