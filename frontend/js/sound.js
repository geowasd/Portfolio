// Calm music and sound effects, all made in the browser with the Web Audio API,
// so there are no audio files. Nothing plays until someone presses a sound button.

const BEAT = 60 / 66; // slow: 66 beats a minute
const BAR = BEAT * 4;

// Four gentle jazz chords as piano key numbers (60 is middle C), with a bass note
const CHORDS = [
  { bass: 38, notes: [54, 57, 61, 64] }, // D major 9
  { bass: 35, notes: [54, 57, 61, 62] }, // B minor 9
  { bass: 43, notes: [54, 57, 59, 62] }, // G major 9
  { bass: 33, notes: [55, 59, 62, 66] }, // A 13 sus
];
const MELODY = [74, 76, 78, 81, 83, 86]; // every one of these fits every chord

const pitch = key => 440 * 2 ** ((key - 69) / 12);

function makeNoise(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

// The room: everything runs through a soft echo, then out
function makeStudio(context) {
  const music = new BiquadFilterNode(context, { type: 'lowpass', frequency: 2400 });
  const effects = new GainNode(context, { gain: 1.8 });
  const master = new GainNode(context, { gain: 0.8 });

  const length = context.sampleRate * 2.4;
  const tail = context.createBuffer(2, length, context.sampleRate);
  for (const side of [0, 1]) {
    const data = tail.getChannelData(side);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  const echo = new ConvolverNode(context, { buffer: tail });
  const echoLevel = new GainNode(context, { gain: 0.35 });

  music.connect(master);
  music.connect(echo).connect(echoLevel).connect(master);
  effects.connect(master);
  master.connect(context.destination);
  return { context, music, effects, master, noise: makeNoise(context) };
}

// One soft electric piano note
function playNote({ context, music }, key, when, length, volume) {
  const level = new GainNode(context, { gain: 0 });
  level.gain.setValueAtTime(0, when);
  level.gain.linearRampToValueAtTime(volume, when + 0.03);
  level.gain.exponentialRampToValueAtTime(0.0005, when + length);
  level.connect(music);
  for (const [type, multiple, share] of [['sine', 1, 1], ['triangle', 1, 0.35], ['sine', 2, 0.18]]) {
    const tone = new OscillatorNode(context, { type, frequency: pitch(key) * multiple, detune: (Math.random() - 0.5) * 7 });
    tone.connect(new GainNode(context, { gain: share })).connect(level);
    tone.start(when);
    tone.stop(when + length);
  }
}

// Noise swept through a filter: wind, paper and brushes are all this
function playAir({ context, noise }, output, { when, length, from, to, volume, width = 1, pan = 0 }) {
  const source = new AudioBufferSourceNode(context, { buffer: noise, loop: true });
  const filter = new BiquadFilterNode(context, { type: 'bandpass', frequency: from, Q: width });
  filter.frequency.setValueAtTime(from, when);
  filter.frequency.exponentialRampToValueAtTime(to, when + length * 0.45);
  filter.frequency.exponentialRampToValueAtTime(from, when + length);
  const level = new GainNode(context, { gain: 0 });
  level.gain.setValueAtTime(0.0001, when);
  level.gain.exponentialRampToValueAtTime(volume, when + length * 0.4);
  level.gain.exponentialRampToValueAtTime(0.0001, when + length);
  const side = new StereoPannerNode(context, { pan });
  side.pan.setValueAtTime(pan, when);
  side.pan.linearRampToValueAtTime(-pan, when + length);
  source.connect(filter).connect(level).connect(side).connect(output);
  source.start(when, Math.random());
  source.stop(when + length);
}

function playBar(studio, bar, when) {
  const chord = CHORDS[bar % CHORDS.length];
  playNote(studio, chord.bass, when, BAR * 0.95, 0.2);
  playNote(studio, chord.bass + 12, when + BEAT * 2.5, BEAT * 1.4, 0.07);
  chord.notes.forEach((key, i) => {
    playNote(studio, key, when + i * 0.045, BAR, 0.075); // rolled, like a hand on the keys
    playNote(studio, key, when + BEAT * 2.5 + i * 0.02, BEAT * 1.5, 0.035);
  });

  // A few melody notes, with plenty of silence
  let step = Math.floor(Math.random() * MELODY.length);
  for (const beat of [0.5, 1.5, 2, 3, 3.5]) {
    if (Math.random() > 0.42) continue;
    step = Math.max(0, Math.min(MELODY.length - 1, step + Math.floor(Math.random() * 3) - 1));
    playNote(studio, MELODY[step], when + beat * BEAT, BEAT * 2.2, 0.05);
  }

  // Brushes on beats two and four
  for (const beat of [1, 3]) {
    playAir(studio, studio.music, { when: when + beat * BEAT, length: 0.22, from: 1800, to: 2600, volume: 0.03 });
  }
}

const EFFECTS = {
  // Wind crossing the city, following the direction it blows
  wind: (studio, direction) => {
    const when = studio.context.currentTime;
    playAir(studio, studio.effects, { when, length: 1.2, from: 220, to: 1100, volume: 0.6, width: 1.4, pan: direction * 0.8 });
    playAir(studio, studio.effects, { when: when + 0.08, length: 0.9, from: 700, to: 2600, volume: 0.16, width: 3, pan: direction * 0.8 });
  },
  // A card flicked open
  card: studio => playAir(studio, studio.effects, { when: studio.context.currentTime, length: 0.3, from: 500, to: 3800, volume: 0.6 }),
  // Notes shuffled on a desk
  paper: studio => [0, 1, 2, 3].forEach(i => playAir(studio, studio.effects, {
    when: studio.context.currentTime + i * 0.07, length: 0.09, from: 1800, to: 4200, volume: 0.3, pan: i % 2 ? 0.3 : -0.3,
  })),
};

const Sound = (() => {
  let studio = null;
  let on = false;
  let timer = 0;
  let bar = 0;
  let nextBar = 0;
  let warmth = 2400;

  // Browsers slow timers down, so notes are always lined up two seconds ahead
  function keepPlaying() {
    while (nextBar < studio.context.currentTime + 2) {
      playBar(studio, bar++, nextBar);
      nextBar += BAR;
    }
  }

  function toggle() {
    on = !on;
    if (on) {
      if (!studio) {
        studio = makeStudio(new AudioContext());
        studio.music.frequency.value = warmth;
      }
      studio.context.resume();
      nextBar = Math.max(nextBar, studio.context.currentTime + 0.1);
      keepPlaying();
      timer = setInterval(keepPlaying, 500);
    } else {
      clearInterval(timer);
      studio.context.suspend();
    }
    return on;
  }

  // Stay quiet while the page is in the background
  document.addEventListener('visibilitychange', () => {
    if (on) document.hidden ? studio.context.suspend() : studio.context.resume();
  });

  return {
    toggle,
    play: (effect, detail) => { if (on) EFFECTS[effect](studio, detail); },
    // The music gets darker and softer towards midnight. day runs from 0 to 1.
    setDay: day => {
      warmth = 2400 - day * 1500;
      if (studio) studio.music.frequency.setTargetAtTime(warmth, studio.context.currentTime, 0.6);
    },
  };
})();
