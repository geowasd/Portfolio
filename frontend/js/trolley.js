// A trolley like the ones in Lowell rides along the canal now and then, so the city
// is alive even when nobody touches it. ride(line) sends it across once.
// `line` is the element it rides in: the home page city, or the street under a section.

const RIDERS = [[70, 0], [104, 3], [172, 1], [206, 4]]; // x, and how far they slouch

const TROLLEY = `<svg viewBox="-6 -6 416 140">
  <path class="beam" d="M306 84L410 62V126L306 96Z"/>
  <path d="M150 22L92 -2" stroke="#0a0608" stroke-width="4"/><path d="M84 -4h14v5H84z"/>
  <path d="M14 34Q18 24 34 24H64L70 14H238L244 24H274Q290 24 294 34L302 40V108L292 118H16L6 108V40Z" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
  <path class="trim" d="M76 18H232V22H76zM9 82H299V96H9z"/><path d="M9 80H299" stroke="#fff" stroke-width="2.5"/>
  <path class="glass" d="M14 44H36V76H14zM46 44H74V76H46zM80 44H108V76H80zM114 44H142V76H114zM148 44H176V76H148zM182 44H210V76H182zM216 44H244V76H216zM258 44H294V76H258z"/>
  <path class="glow" d="M14 44H36V76H14zM46 44H74V76H46zM80 44H108V76H80zM114 44H142V76H114zM148 44H176V76H148zM182 44H210V76H182zM216 44H244V76H216zM258 44H294V76H258z"/>
  ${RIDERS.map(([x, slouch]) => `<path d="M${x - 14} 76v-${8 - slouch / 2}q4 -6 9 -7q-5 -13 5 -14q10 1 5 14q5 1 9 7v${8 - slouch / 2}z"/>`).join('')}
  <path d="M262 76q1 -12 12 -13q-5 -6 -2 -11h-3v-3h17l2 3h-3q1 8 -5 11q8 4 8 13z"/>
  <path d="M46 40H244M41 24V118M251 24V118" stroke="#fff" stroke-width="1.5" opacity=".55"/>
  <circle cx="300" cy="90" r="7" fill="#fff" stroke="#0a0608" stroke-width="3"/>
  <path d="M40 116h64l-6 10H46zM204 116h64l-6 10h-52z"/>
  ${[56, 88, 220, 252].map(x => `<circle cx="${x}" cy="121" r="8" stroke="#fff" stroke-width="2.5"/>`).join('')}
</svg>`;

const SPEED = 0.36; // city drawing units per millisecond

function makeLine(line) {
  line.innerHTML = TROLLEY;
  let trip = null;
  let away = 1; // 1 rides to the right, -1 comes back

  // passing(left) is told where the front is when it reaches the character
  return function ride({ at = null, passing = () => {} } = {}) {
    if (trip?.playState === 'running') return;
    const car = line.firstElementChild;
    const length = car.clientWidth;
    if (!length) return; // not on screen
    const distance = line.clientWidth + length;
    const unit = length / 416;
    const direction = away;
    away = -away;
    const duration = distance / unit / SPEED;
    const from = direction > 0 ? -length : line.clientWidth;
    line.style.visibility = 'visible';
    // One steady roll, with the car rocking a little on its springs
    trip = car.animate(sample(60, t => ({
      transform: `translate(${from + direction * distance * t}px, ${-Math.abs(Math.sin(t * 26)) * unit * 1.6}px) scaleX(${direction}) rotate(${Math.sin(t * 19) * 0.35}deg)`,
    })), { duration, fill: 'both' });
    trip.onfinish = () => { line.style.visibility = 'hidden'; };
    if (at !== null) {
      const share = direction > 0 ? (at + length * 0.3) / distance : (line.clientWidth - at + length * 0.3) / distance;
      setTimeout(() => passing(direction), duration * share);
    }
  };
}
