// Wind and comic sound words. gust() blows a word across the city when the day
// moves. shout() shows one over a screen change.

const CURL = 'M0 60H470q70 0 68 -36q-3 -26 -34 -22q-24 6 -16 28q10 14 26 4';
const LEAF = 'M0 10Q12 -8 34 0Q22 18 0 10Z';

// One word, each letter its own piece so they can fly one after the other
function soundWord(text, className) {
  const word = document.createElement('div');
  word.className = `sound big ${className}`;
  word.append(...[...text].map((letter, i) => {
    const piece = document.createElement('span');
    piece.textContent = letter;
    piece.style.fontSize = `${0.7 + 0.6 * Math.sin((i + 0.6) / text.length * Math.PI)}em`;
    return piece;
  }));
  return word;
}

// direction: 1 when the day moves forward (wind blows left), -1 when it goes back
function gust(direction, text) {
  const wind = document.getElementById('wind');
  const from = direction * 100;

  wind.innerHTML = [[21, 0.9], [34, 0.6], [48, 1.1], [64, 0.75]].map(([top, size]) => `
    <svg class="streak" viewBox="-4 -4 550 72" style="top:${top}%;width:${size * 60}vw;left:${(top * 7) % 45}%;scale:${-direction} 1">
      <path d="${CURL}" pathLength="1" stroke="#0a0608" stroke-width="9"/><path d="${CURL}" pathLength="1" stroke="#fff" stroke-width="5"/>
    </svg>`).join('') + Array.from({ length: 7 }, (_, i) => `
    <svg class="leaf" viewBox="-2 -10 38 30" style="top:${18 + (i * 29) % 58}%"><path d="${LEAF}"/><path d="M2 9L28 1" stroke="#fff" stroke-width="2"/></svg>`).join('');

  wind.querySelectorAll('.streak path').forEach((path, i) => path.animate([
    { strokeDasharray: '0 1', strokeDashoffset: 0 },
    { strokeDasharray: '.7 1', strokeDashoffset: -0.15, offset: 0.5 },
    { strokeDasharray: '0 1', strokeDashoffset: -1 },
  ], { duration: 900, delay: Math.floor(i / 2) * 70, easing: 'ease-in-out', fill: 'both' }));

  wind.querySelectorAll('.leaf').forEach((leaf, i) => leaf.animate([
    { transform: `translate(${direction > 0 ? 105 : -10}vw, 0) rotate(0deg)` },
    { transform: `translate(50vw, ${i % 2 ? -50 : 40}px) rotate(${from * -2}deg)`, offset: 0.5 },
    { transform: `translate(${direction > 0 ? -10 : 105}vw, 20px) rotate(${from * -5}deg)` },
  ], { duration: 950 + i * 90, delay: i * 45, easing: 'linear', fill: 'both' }));

  const word = soundWord(text, 'gust');
  wind.append(word);
  const letters = [...word.children];
  letters.forEach((letter, i) => letter.animate([
    { transform: `translateX(${from}vw) skewX(${direction * 40}deg) scaleX(1.8)`, easing: 'cubic-bezier(.1, .8, .3, 1)' },
    { transform: 'none', offset: 0.3 },
    { transform: `translateX(${direction * -24}px)`, offset: 0.68, easing: 'cubic-bezier(.7, 0, .9, .4)' },
    { transform: `translateX(${-from}vw) skewX(${direction * 40}deg) scaleX(1.8)` },
  ], {
    duration: 1250,
    delay: (direction > 0 ? i : letters.length - 1 - i) * 35,
    fill: 'both',
  }));

  // The student leans into it
  document.getElementById('geo').animate(
    [{ transform: 'none' }, { transform: `skewX(${direction * 4}deg)`, offset: 0.35 }, { transform: 'none' }],
    { duration: 900, easing: 'ease-in-out' },
  );
}

function shout(text) {
  const word = soundWord(text, 'shout');
  document.querySelectorAll('.shout').forEach(old => old.remove()); // only one at a time
  document.getElementById('cut').append(word);
  word.animate([
    { transform: 'rotate(-14deg) scale(.3)', opacity: 0 },
    { transform: 'rotate(-7deg) scale(1.12)', opacity: 1, offset: 0.3 },
    { transform: 'rotate(-7deg) scale(1)', opacity: 1, offset: 0.7 },
    { transform: 'rotate(-4deg) translateX(110vw)', opacity: 1 },
  ], { duration: 760, delay: 90, easing: 'ease-out', fill: 'both' }).finished.then(() => word.remove());
}
