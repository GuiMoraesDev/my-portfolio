type Note = { at: number; pitch: number; length: number };

const LANDING_DELAY = 1.3;

const MELODY: Note[] = [
  { at: 0, pitch: 392, length: 0.1 },
  { at: 0.11, pitch: 523, length: 0.1 },
  { at: 0.22, pitch: 659, length: 0.1 },
  { at: 0.33, pitch: 880, length: 0.26 },
  { at: 0.62, pitch: 784, length: 0.12 },
  { at: 0.76, pitch: 988, length: 0.12 },
  { at: 0.9, pitch: 1175, length: 0.12 },
  { at: 1.04, pitch: 1319, length: 0.9 },
];

const BASS: Note[] = [
  { at: 0, pitch: 131, length: 0.3 },
  { at: 0.33, pitch: 175, length: 0.28 },
  { at: 0.62, pitch: 196, length: 0.4 },
  { at: 1.04, pitch: 262, length: 0.9 },
];

const ECHO = MELODY.map((note) => ({ ...note, at: note.at + 0.14 }));

let audio: AudioContext | null = null;

export const unlockAudio = () => {
  audio ??= new AudioContext();
};

type VoiceOptions = {
  context: AudioContext;
  notes: Note[];
  wave: OscillatorType;
  volume: number;
};

const playVoice = ({ context, notes, wave, volume }: VoiceOptions) => {
  const start = context.currentTime + LANDING_DELAY;

  notes.forEach(({ at, pitch, length }) => {
    const tone = context.createOscillator();
    const level = context.createGain();
    tone.type = wave;
    tone.frequency.value = pitch;
    level.gain.setValueAtTime(volume, start + at);
    level.gain.exponentialRampToValueAtTime(0.0001, start + at + length);
    tone.connect(level).connect(context.destination);
    tone.start(start + at);
    tone.stop(start + at + length);
  });
};

export const playFanfare = () => {
  if (!audio) return;
  playVoice({ context: audio, notes: MELODY, wave: "square", volume: 0.05 });
  playVoice({ context: audio, notes: ECHO, wave: "square", volume: 0.018 });
  playVoice({ context: audio, notes: BASS, wave: "triangle", volume: 0.12 });
};
