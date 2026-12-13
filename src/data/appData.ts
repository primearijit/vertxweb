export interface ReleaseAsset {
  name: string;
  size: number;
  downloadCount: number;
  downloadUrl: string;
  contentType: string;
}

export interface AppRelease {
  id: string;
  tag: string;
  name: string;
  publishedAt: string;
  body: string;
  htmlUrl: string;
  totalDownloads: number;
  assets: ReleaseAsset[];
  sha256: string;
  prerelease?: boolean;
}

export interface ContributorCredit {
  login: string;
  name: string;
  role: string;
  contributions: number;
  avatarUrl?: string;
  profileUrl: string;
}

export interface AppDataProfile {
  isLiveGitHub: boolean;
  repoFullName: string;
  appName: string;
  tagline: string;
  description: string;
  version: string;
  announcement: string;
  totalDownloads: number;
  stars: number;
  forks: number;
  license: string;
  githubUrl: string;
  discordUrl: string;
  organization: string;
  upstreamCreditName: string;
  upstreamCreditAuthor: string;
  upstreamCreditUrl: string;
  latestSha256: string;
  releases: AppRelease[];
  contributors: ContributorCredit[];
  lastSyncedAt?: string;
}

export interface LyricLine {
  time: number;
  words: string[];
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
  bpm: number;
  format: string;
  listenersCount: number;
  coverUrl: string;
  zoomCover?: boolean;
  roomBg: string;
  roomTextDark: boolean;
  accentHex: string;
  swatchHex: string;
  chordProgression: number[][];
  bassNotes: number[];
  lyrics: LyricLine[];
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'dracula',
    title: 'Dracula',
    artist: 'Tame Impala',
    album: 'Nocturne Sessions',
    durationSec: 214,
    bpm: 96,
    format: 'FLAC 24-bit',
    listenersCount: 1842,
    coverUrl: '/src/assets/images/album_dracula_night_1797157401780.jpg',
    roomBg: '#D24E64',
    roomTextDark: true,
    accentHex: '#FF9EAA',
    swatchHex: '#E05A70',
    chordProgression: [
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0], // G6
      [164.81, 196.0, 246.94, 293.66], // Em7
    ],
    bassNotes: [110.0, 87.31, 98.0, 82.41],
    lyrics: [
      { time: 0, words: ['Midnight,', 'and', 'the', 'city', 'glows,'] },
      { time: 4, words: ['Headphones', 'on,', 'the', 'noise', 'lets', 'go,'] },
      { time: 8, words: ['Every', 'beat', 'we', 'hold', 'tonight,'] },
      { time: 12, words: ['Fades', 'the', 'static', 'out', 'of', 'sight.'] },
      { time: 16, words: ['Embers', 'rising', 'through', 'the', 'pines,'] },
      { time: 20, words: ['Pure', 'signal', 'between', 'the', 'lines.'] },
    ],
  },
  {
    id: 'midnight-echo',
    title: 'Midnight Echo',
    artist: 'Neon Drift',
    album: 'Rain Over Shinjuku',
    durationSec: 238,
    bpm: 104,
    format: 'OPUS 320k',
    listenersCount: 1496,
    coverUrl: '/src/assets/images/album_midnight_echo_1797157401195.jpg',
    roomBg: '#274C9C',
    roomTextDark: false,
    accentHex: '#93C5FD',
    swatchHex: '#3B82F6',
    chordProgression: [
      [261.63, 311.13, 392.0, 466.16], // Cm7
      [207.65, 261.63, 311.13, 392.0], // Abmaj7
      [233.08, 293.66, 349.23, 466.16], // Bb6
      [196.0, 233.08, 293.66, 349.23], // Gm7
    ],
    bassNotes: [130.81, 103.83, 116.54, 98.0],
    lyrics: [
      { time: 0, words: ['Raindrops', 'trace', 'the', 'cobalt', 'glass,'] },
      { time: 4, words: ['Two', 'AM', 'the', 'trains', 'all', 'pass,'] },
      { time: 8, words: ['Synced', 'across', 'a', 'quiet', 'wire,'] },
      { time: 12, words: ['Warm', 'analog', 'and', 'distant', 'fire.'] },
      { time: 16, words: ['No', 'interruptions', 'in', 'the', 'stream,'] },
      { time: 20, words: ['Just', 'lossless', 'frequencies', 'that', 'gleam.'] },
    ],
  },
  {
    id: 'golden-static',
    title: 'Golden Static',
    artist: 'Solar Velvet',
    album: 'Red Canyon Tape',
    durationSec: 196,
    bpm: 88,
    format: 'FLAC 16-bit',
    listenersCount: 1219,
    coverUrl: '/src/assets/images/album_golden_static_1797157398944.jpg',
    zoomCover: true,
    roomBg: '#C4772C',
    roomTextDark: true,
    accentHex: '#FDE68A',
    swatchHex: '#F59E0B',
    chordProgression: [
      [293.66, 369.99, 440.0, 554.37], // Dmaj7
      [246.94, 293.66, 369.99, 440.0], // Bm7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [220.0, 277.18, 329.63, 392.0], // A7
    ],
    bassNotes: [146.83, 123.47, 98.0, 110.0],
    lyrics: [
      { time: 0, words: ['Amber', 'light', 'across', 'the', 'ridge,'] },
      { time: 4, words: ['Warm', 'cassette', 'hum', 'on', 'the', 'bridge,'] },
      { time: 8, words: ['Dust', 'suspended', 'in', 'the', 'air,'] },
      { time: 12, words: ['Play', 'the', 'record,', 'leave', 'the', 'glare.'] },
      { time: 16, words: ['Open', 'road', 'and', 'local', 'files,'] },
      { time: 20, words: ['Carrying', 'the', 'sound', 'for', 'miles.'] },
    ],
  },
  {
    id: 'emerald-pulse',
    title: 'Emerald Pulse',
    artist: 'Subterranean',
    album: 'Northern Fog',
    durationSec: 252,
    bpm: 92,
    format: 'WAV 48kHz',
    listenersCount: 984,
    coverUrl: '/src/assets/images/album_emerald_pulse_1797157399724.jpg',
    roomBg: '#1F6E56',
    roomTextDark: false,
    accentHex: '#6EE7B7',
    swatchHex: '#10B981',
    chordProgression: [
      [164.81, 196.0, 246.94, 293.66], // Em7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [246.94, 293.66, 369.99, 440.0], // Bm7
    ],
    bassNotes: [82.41, 130.81, 110.0, 123.47],
    lyrics: [
      { time: 0, words: ['Silver', 'mist', 'between', 'the', 'trees,'] },
      { time: 4, words: ['Low', 'sub-bass', 'rides', 'on', 'the', 'breeze,'] },
      { time: 8, words: ['Quiet', 'engine,', 'zero', 'trace,'] },
      { time: 12, words: ['Music', 'keeps', 'its', 'natural', 'pace.'] },
      { time: 16, words: ['Dawn', 'unfolds', 'in', 'emerald', 'green,'] },
      { time: 20, words: ['Crispest', 'mix', 'you', 'have', 'ever', 'seen.'] },
    ],
  },
  {
    id: 'velvet-haze',
    title: 'Velvet Haze',
    artist: 'Astral Echoes',
    album: 'Prism Study IV',
    durationSec: 205,
    bpm: 98,
    format: 'FLAC 24-bit',
    listenersCount: 1630,
    coverUrl: '/src/assets/images/album_velvet_haze_1797157398785.jpg',
    roomBg: '#6443B8',
    roomTextDark: false,
    accentHex: '#C4B5FD',
    swatchHex: '#8B5CF6',
    chordProgression: [
      [174.61, 207.65, 261.63, 311.13], // Fm7
      [277.18, 349.23, 415.3, 523.25], // Dbmaj7
      [233.08, 277.18, 349.23, 415.3], // Bbm7
      [261.63, 311.13, 392.0, 466.16], // Cm7
    ],
    bassNotes: [87.31, 138.59, 116.54, 130.81],
    lyrics: [
      { time: 0, words: ['Violet', 'refraction', 'on', 'the', 'wall,'] },
      { time: 4, words: ['Late', 'night', 'session', 'on', 'the', 'call,'] },
      { time: 8, words: ['Built', 'with', 'friends,', 'no', 'brand', 'to', 'sell,'] },
      { time: 12, words: ['Every', 'chord', 'rings', 'like', 'a', 'bell.'] },
      { time: 16, words: ['Queue', 'another,', 'let', 'it', 'spin,'] },
      { time: 20, words: ['Where', 'the', 'quiet', 'hours', 'begin.'] },
    ],
  },
];

export const DEFAULT_APP_DATA: AppDataProfile = {
  isLiveGitHub: false,
  repoFullName: 'primearijit/VertX',
  appName: 'VertX',
  tagline: 'Let the music flow without ads.',
  description:
    'VertX is an open-source audio player built for pure playback — no ad breaks, no tracking, no account. Just your library, in sync with whoever you listen with.',
  version: 'Loading…',
  announcement: 'Syncing live release data from github.com/primearijit/VertX…',
  totalDownloads: 0,
  stars: 0,
  forks: 0,
  license: 'Open Source',
  githubUrl: 'https://github.com/primearijit/VertX',
  discordUrl: 'https://discord.com',
  organization: 'primearijit',
  upstreamCreditName: 'BeatWave repo',
  upstreamCreditAuthor: '@vortexapps67',
  upstreamCreditUrl: 'https://github.com/vortexapps67',
  latestSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  releases: [
    {
      id: 'vertx-latest',
      tag: 'v1.0.0',
      name: 'VertX Official Release',
      publishedAt: '2026-12-08',
      body: 'Live release notes and binary download counts are fetched automatically from https://github.com/primearijit/VertX.',
      htmlUrl: 'https://github.com/primearijit/VertX/releases',
      totalDownloads: 0,
      sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      assets: [],
    },
  ],
  contributors: [
    {
      login: 'primearijit',
      name: 'primearijit',
      role: 'Creator & Lead Maintainer',
      contributions: 100,
      profileUrl: 'https://github.com/primearijit',
    },
  ],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where does this website get VertX version, stars, and download counts?',
    answer:
      'All live repository metrics — including the latest release version tag, total downloads summed across every release asset, star count, forks, license, and contributors — are fetched directly from https://github.com/primearijit/VertX via the public GitHub REST API.',
  },
  {
    question: 'Does VertX collect any listening analytics, telemetry, or account data?',
    answer:
      'No. Zero analytics SDKs, zero ad networks, and zero mandatory logins exist anywhere in the codebase. Your library index stays strictly inside local device storage, and every release is published alongside verifiable hashes.',
  },
  {
    question: 'Which audio formats and sample rates are supported?',
    answer:
      'Native playback supports FLAC (up to 24-bit/192kHz), WAV, ALAC, Opus, Ogg Vorbis, AAC, and MP3 with gapless transitions, ReplayGain normalization, and a 10-band studio equalizer.',
  },
  {
    question: 'How does VertX Sync keep Android and Web Player aligned?',
    answer:
      'Live Sync exchanges compact playback timestamps and queue state over a low-latency room relay. When the host seeks, pauses, or queues a new track, connected listeners automatically drift-correct within milliseconds.',
  },
  {
    question: 'Can I reuse the VertX icons and logos for forks or press coverage?',
    answer:
      'Yes. All official monochrome, squircle, and adaptive SVG icons are available in the Brand & Icon Assets section for direct SVG download under our open-source license.',
  },
];
