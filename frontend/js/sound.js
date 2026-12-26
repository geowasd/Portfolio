// Calm music and sound effects. The music and the page turn are files in audio/,
// and the wind and paper are made in the browser with the Web Audio API.
// Nothing loads or plays until someone presses a sound button.

const LOOP = 24 * 4 * 60 / 88; // the music is 24 bars at 88 beats a minute, in seconds
const MUSIC_VOLUME = 0.45; // well under the effects
const EFFECTS_VOLUME = 1.8;

function makeNoise(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function makeStudio(context) {
  const music = new GainNode(context, { gain: 0 });
  const effects = new GainNode(context, { gain: 0 });
  const master = new GainNode(context, { gain: 0.8 });
  music.connect(master);
  effects.connect(master);
  master.connect(context.destination);
  return { context, music, effects, noise: makeNoise(context), card: null };
}

async function loadClip(context, name) {
  const response = await fetch(`audio/${name}.mp3`);
  if (!response.ok) throw new Error(`audio/${name}.mp3 answered ${response.status}`);
  return context.decodeAudioData(await response.arrayBuffer());
}

function startMusic({ context, music }, buffer) {
  // MP3 files start and end with a sliver of silence. Some browsers leave it in,
  // so the loop points skip it, and the join can't be heard.
  const loopStart = buffer.duration > LOOP + 0.01 ? 1105 / 48000 : 0;
  const source = new AudioBufferSourceNode(context, { buffer, loop: true, loopStart, loopEnd: loopStart + LOOP });
  source.connect(music);
  source.start(0, loopStart);
}

// Noise swept through a filter: wind and paper are both this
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

const EFFECTS = {
  // Two low gusts crossing the city, following the direction they blow
  wind: (studio, direction) => {
    const when = studio.context.currentTime;
    playAir(studio, studio.effects, { when, length: 1.1, from: 140, to: 520, volume: 1, width: 1.1, pan: direction * 0.7 });
    playAir(studio, studio.effects, { when: when + 0.6, length: 1.5, from: 180, to: 850, volume: 0.95, width: 1.8, pan: direction * 0.3 });
  },
  // A card opens like a page turning
  card: ({ context, effects, card }) => {
    if (!card) return; // still loading
    const source = new AudioBufferSourceNode(context, { buffer: card });
    source.connect(new GainNode(context, { gain: 0.45 })).connect(effects); // level with the wind
    source.start();
  },
  // One sheet of paper sliding over a desk
  paper: studio => {
    const when = studio.context.currentTime;
    playAir(studio, studio.effects, { when, length: 0.34, from: 900, to: 2400, volume: 0.45, width: 0.6, pan: -0.3 });
    playAir(studio, studio.effects, { when: when + 0.27, length: 0.07, from: 1200, to: 1900, volume: 0.75, width: 0.8 });
  },
};

const Sound = (() => {
  const on = { music: false, effects: false };
  let studio = null;
  let day = 0;
  let musicLoaded = false;

  // The music gets softer towards midnight
  const musicVolume = () => (on.music ? MUSIC_VOLUME * (1 - day * 0.35) : 0);
  const effectsVolume = () => (on.effects ? EFFECTS_VOLUME : 0);
  const fade = (node, volume, seconds) => node.gain.setTargetAtTime(volume, studio.context.currentTime, seconds);

  function loadMusic() {
    musicLoaded = true;
    loadClip(studio.context, 'music').then(clip => startMusic(studio, clip)).catch(error => {
      musicLoaded = false; // the next press tries again
      console.error(error);
    });
  }

  function loadCard() {
    loadClip(studio.context, 'card').then(clip => { studio.card = clip; }).catch(console.error);
  }

  // Sleep when there is nothing to hear, or while the page is in the background
  function wakeOrSleep() {
    const awake = (on.music || on.effects) && !document.hidden;
    awake ? studio.context.resume() : studio.context.suspend();
  }
  document.addEventListener('visibilitychange', () => { if (studio) wakeOrSleep(); });

  // Turns 'music' or 'effects' on or off
  function set(kind, value) {
    on[kind] = value;
    if (!studio) {
      if (!value) return;
      studio = makeStudio(new AudioContext());
    }
    if (on.music && !musicLoaded) loadMusic();
    if (on.effects && !studio.card) loadCard();
    fade(studio.music, musicVolume(), 0.1);
    fade(studio.effects, effectsVolume(), 0.02);
    wakeOrSleep();
  }

  return {
    set,
    isOn: kind => on[kind],
    play: (effect, detail) => { if (on.effects) EFFECTS[effect](studio, detail); },
    // day runs from 0 (morning) to 1 (midnight)
    setDay: now => {
      day = now;
      if (studio) fade(studio.music, musicVolume(), 0.6);
    },
  };
})();
