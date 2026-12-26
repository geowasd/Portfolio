// Draws the mill city. makeCity(svg) fills an <svg> with the near row of mills
// and returns a function: call it with 0 to 1 to say how much of the evening
// has passed, and windows come on one by one in no pattern, like people getting home.

const INK = '#0a0608';
const LAMP = '#ffe27a';
const GROUND = 380;   // y where the mills meet the canal wall
const BAY = 26;       // space from one window to the next
const FLOOR = 32;     // height of one floor

// x and width in drawing units, floors from the ground up
const MILLS = [
  { x: -14, bays: 10, floors: 4, roof: 'monitor' },
  { x: 268, bays: 7, floors: 3, roof: 'tank' },
  { x: 566, bays: 13, floors: 5, roof: 'saw' },
  { x: 926, bays: 8, floors: 3, roof: 'gable' },
  { x: 1186, bays: 11, floors: 5, roof: 'tank' },
];

function roofOf(kind, x, y, w) {
  const middle = x + w / 2;
  if (kind === 'saw') {
    // Glass-sided sawtooth roof, to let daylight onto the looms
    const teeth = Math.floor(w / 48);
    let path = '', glass = '';
    for (let i = 0; i < teeth; i++) {
      const left = x + 10 + i * 48;
      path += `M${left} ${y}V${y - 26}L${left + 46} ${y}Z`;
      glass += `M${left + 4} ${y - 4}V${y - 17}L${left + 26} ${y - 4}Z`;
    }
    return `<path d="${path}"/><path class="brick" d="${glass}"/>`;
  }
  if (kind === 'monitor') {
    // Raised strip of windows along the ridge
    return `<path d="M${x + 24} ${y}V${y - 20}H${x + w - 24}V${y}ZM${x + 16} ${y - 20}L${x + 34} ${y - 32}H${x + w - 34}L${x + w - 16} ${y - 20}Z"/>
      <path class="brick" d="${Array.from({ length: Math.floor((w - 60) / 14) }, (_, i) => `M${x + 31 + i * 14} ${y - 15}h9v10h-9z`).join('')}"/>`;
  }
  if (kind === 'gable') {
    return `<path d="M${x - 6} ${y}L${middle} ${y - 44}L${x + w + 6} ${y}Z"/>
      <circle class="brick" cx="${middle}" cy="${y - 17}" r="9"/><path d="M${middle - 9} ${y - 17}h18M${middle} ${y - 26}v18" stroke="${INK}" stroke-width="2"/>`;
  }
  // Flat roof with a water tank on legs, plus vents
  const tank = x + w * 0.62;
  return `<path d="M${tank} ${y - 24}h38v-34h-38zM${tank - 4} ${y - 58}l23 -16l23 16zM${x + 26} ${y}v-14h14v14zM${x + 22} ${y - 14}h22v-5h-22zM${x + 58} ${y}v-9h10v9z"/>
    <path d="M${tank + 4} ${y}v-26M${tank + 34} ${y}v-26M${tank + 4} ${y}l30 -24M${tank + 34} ${y}l-30 -24" stroke="${INK}" stroke-width="3"/>
    <path class="line" d="M${tank} ${y - 34}h38M${tank} ${y - 48}h38"/>`;
}

function drawMill({ x, bays, floors, roof }) {
  const w = bays * BAY + 16;
  const h = floors * FLOOR + 24;
  const y = GROUND - h;

  let glass = '', bars = '', lit = '', piers = '', bands = '';
  for (let floor = 0; floor < floors; floor++) {
    const sill = GROUND - 12 - floor * FLOOR;
    bands += `M${x} ${sill + 5}h${w}`;
    for (let bay = 0; bay < bays; bay++) {
      const left = x + 14 + bay * BAY;
      const shape = `M${left} ${sill}v-15q7 -7 14 0v15z`;
      glass += shape;
      lit += `<path class="lit" d="${shape}"/>`;
      bars += `M${left + 7} ${sill}v-20M${left} ${sill - 9}h14`;
    }
  }
  for (let bay = 0; bay <= bays; bay += 2) piers += `M${x + 8 + bay * BAY} ${GROUND}V${y + 10}`;

  // Row of small blocks under the roof line
  const blocks = `M${x} ${y + 11}h${w}`;

  return `<g>
    ${roofOf(roof, x, y, w)}
    <path d="M${x} ${GROUND}V${y}h${w}V${GROUND}zM${x - 5} ${y - 4}h${w + 10}v9h-${w + 10}z"/>
    <path class="line" d="${bands}"/>
    <path class="line" d="${piers}" stroke-width="3"/>
    <path class="line" d="${blocks}" stroke-width="6" stroke-dasharray="4 5"/>
    <path class="brick" d="${glass}"/>${lit}
    <path d="${bars}" stroke="${INK}" stroke-width="1.6"/>
  </g>`;
}

// A number from 0 to 1 that looks random but is the same on every visit
const scatter = seed => {
  const n = Math.sin(seed * 127.1 + 31.7) * 43758.5453;
  return n - Math.floor(n);
};

function makeCity(svg) {
  const clockTower = `
    <path d="M476 ${GROUND}V150h74V${GROUND}zM468 150h90v-10h-90zM474 140V84h78v56zM466 84h94v-9h-94zM476 75L508 30L510 4h6l2 26l32 45z"/>
    <path class="line" d="M486 ${GROUND}V160M540 ${GROUND}V160M476 214h74M476 270h74M476 326h74M490 68l20 -30M536 68l-20 -30" stroke-width="3"/>
    <path class="line" d="M468 146h90M466 80h94" stroke-width="4" stroke-dasharray="4 5"/>
    <path class="brick" d="M505 206v-24q8 -9 16 0v24zM505 262v-24q8 -9 16 0v24zM505 318v-24q8 -9 16 0v24zM500 ${GROUND}v-34q13 -14 26 0v34z"/>
    ${[318, 262, 206].map(y => `<path class="lit" d="M505 ${y}v-24q8 -9 16 0v24z"/>`).join('')}
    <circle cx="513" cy="112" r="24" fill="#fff"/>
    <path d="M513 94v5M513 125v5M495 112h5M526 112h5" stroke="${INK}" stroke-width="3"/>
    <path class="tower-hour" d="M513 114V102" stroke="${INK}" stroke-width="4"/><path class="tower-minute" d="M513 115V96" stroke="${INK}" stroke-width="2.5"/>`;

  const smokestack = `
    <path d="M1150 ${GROUND}L1156 96h-5V84h30v12h-5l6 284z"/>
    <path class="line" d="M1155 118h22M1154 146h24M1154 154h24M1153 230h26M1152 300h28" stroke-width="3"/>`;

  const lampPosts = [252, 462, 912, 1138, 1420].map(x => `
    <path d="M${x - 2} ${GROUND + 4}v-46h4v46zM${x - 7} ${GROUND - 42}h14l-3 -13h-8z"/>
    <path class="lit lamp" d="M${x - 5} ${GROUND - 43}h10l-2 -9h-6z"/>`).join('');

  const canal = `
    <path class="water" d="M-20 ${GROUND + 14}H1480V440H-20Z"/>
    <path d="M-20 ${GROUND}H1480V${GROUND + 15}H-20Z"/>
    <path class="line" d="M-20 ${GROUND + 5}H1480" stroke-dasharray="26 3"/>
    <path class="line" d="M-20 ${GROUND - 125}H1480"/>
    <g class="shine" fill="${LAMP}">${Array.from({ length: 36 }, (_, i) =>
      `<path d="M${i * 41} ${GROUND + 21 + (i % 3) * 5}h${14 + (i % 4) * 5}l-4 3h-${10 + (i % 4) * 5}z"/><path d="M${i * 41 + 7} ${GROUND + 37 + (i % 2) * 6}h${8 + (i % 3) * 4}l-3 2h-${6 + (i % 3) * 4}z"/>`).join('')}</g>`;

  svg.innerHTML = `${smokestack}${MILLS.map(drawMill).join('')}${clockTower}${canal}${lampPosts}`;

  // Every window gets its own moment to switch on. About one in eight stays dark
  // all night, and some are a little dimmer. Street lamps come on first.
  const windows = [...svg.querySelectorAll('.lit')].map((element, i) => {
    if (element.matches('.lamp')) return { element, at: 0.02, glow: 1 };
    const chance = scatter(i);
    return { element, at: chance > 0.88 ? Infinity : 0.04 + chance, glow: scatter(i + 500) > 0.75 ? 0.7 : 1 };
  });
  const shine = svg.querySelector('.shine');

  return function light(evening) {
    for (const { element, at, glow } of windows) element.style.opacity = evening >= at ? glow : 0;
    shine.style.opacity = Math.max(0, Math.min(0.75, evening));
  };
}
