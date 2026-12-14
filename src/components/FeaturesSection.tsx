import React, { useEffect, useState } from 'react';
import {
  Radio,
  Mic2,
  Copy,
  Check,
  Play,
  Pause,
  Download,
  RefreshCw,
  Plus,
  Info,
} from 'lucide-react';
import { AppDataProfile, MusicTrack } from '../data/appData';
import { BRAND_ASSETS, BrandAssetItem, downloadBrandAsset } from './BrandMarks';

interface FeaturesSectionProps {
  profile: AppDataProfile;
  tracks: MusicTrack[];
  activeTrack: MusicTrack;
  isPlaying: boolean;
  progressSec: number;
  onTogglePlay: () => void;
  onSelectTrack: (track: MusicTrack, autoPlay?: boolean) => void;
}

type LyricStyle = 'karaoke' | 'bounce' | 'word-to-word' | 'glow';

const LYRIC_STYLES: { id: LyricStyle; label: string }[] = [
  { id: 'karaoke', label: 'Karaoke' },
  { id: 'bounce', label: 'Bounce' },
  { id: 'word-to-word', label: 'Word-to-word' },
  { id: 'glow', label: 'Glow' },
];

const BRAND_COLORS = [
  { name: 'Signal Cyan', hex: '#22D3EE' },
  { name: 'Obsidian Canvas', hex: '#090810' },
  { name: 'Crimson Sleeve', hex: '#D24E64' },
  { name: 'Editorial Mist', hex: '#F7F6FB' },
];

export function FeaturesSection({
  profile,
  tracks,
  activeTrack,
  isPlaying,
  onTogglePlay,
  onSelectTrack,
}: FeaturesSectionProps) {
  const [roomCode, setRoomCode] = useState('VX-8492');
  const [copiedRoom, setCopiedRoom] = useState(false);
  const [syncJoined, setSyncJoined] = useState(false);
  const [syncQueue, setSyncQueue] = useState<MusicTrack[]>([tracks[0], tracks[1], tracks[4]]);
  const [lyricStyle, setLyricStyle] = useState<LyricStyle>('karaoke');
  const [lyricDemoRunning, setLyricDemoRunning] = useState(true);
  const [lyricClockSec, setLyricClockSec] = useState(0);
  const [copiedAssetId, setCopiedAssetId] = useState<string | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Smooth 60fps silent visual clock for fluid letter-by-letter & glow choreography
  useEffect(() => {
    if (!lyricDemoRunning) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      setLyricClockSec((prev) => (prev + dt) % 16);
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [lyricDemoRunning]);

  const activeLineIdx = Math.floor(lyricClockSec / 4) % 4;
  const lineProgress = (lyricClockSec % 4) / 4;

  const generateNewRoom = () => {
    const code = `VX-${Math.floor(1000 + Math.random() * 9000)}`;
    setRoomCode(code);
    setSyncJoined(true);
  };

  const copyRoomCode = () => {
    void navigator.clipboard?.writeText(`${window.location.origin}/#live-sync?room=${roomCode}`);
    setCopiedRoom(true);
    window.setTimeout(() => setCopiedRoom(false), 1800);
  };

  const queueRandomSong = () => {
    const available = tracks.filter((t) => !syncQueue.some((q) => q.id === t.id));
    const pick = available.length > 0 ? available[0] : tracks[Math.floor(Math.random() * tracks.length)];
    setSyncQueue((prev) => [...prev.slice(-3), pick]);
  };

  const copyAsset = (asset: BrandAssetItem) => {
    const payload = asset.svgCode
      ? asset.svgCode
      : `${window.location.origin}${asset.imageUrl || ''}`;
    void navigator.clipboard?.writeText(payload);
    setCopiedAssetId(asset.id);
    window.setTimeout(() => setCopiedAssetId(null), 1800);
  };

  const copyHex = (hex: string) => {
    void navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <section
      id="engineered-audio"
      className="bg-white dark:bg-[#090810] text-[#090810] dark:text-zinc-100 border-t border-zinc-200/80 dark:border-white/10 py-24 lg:py-32 transition-colors duration-200 scroll-mt-16"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Section Heading (matches Screenshot 4) */}
        <div className="max-w-xl mb-16">
          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.0] text-[clamp(2.5rem,4.8vw,4rem)] text-[#090810] dark:text-white mb-5">
            Engineered for effortless audio
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every layer of {profile.appName} is tuned for speed, privacy, and a calm, tactile
            listening flow across Android and the web.
          </p>
        </div>

        {/* Row 1: VertX Live Sync */}
        <div
          id="live-sync"
          className="border-t border-zinc-200 dark:border-white/10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5">
            <Radio className="w-5 h-5 text-[#0E7490] dark:text-[#22D3EE] mb-4" aria-hidden="true" />
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#090810] dark:text-white mb-4">
              Listen together with {profile.appName} Sync
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-7">
              Host collaborative live rooms, synchronize playback (play, pause, and seek) across
              Android and Web Player, share a collaborative queue, and listen with zero drift.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSyncJoined(true);
                  if (!isPlaying) onTogglePlay();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#090810] hover:bg-[#191726] text-white dark:bg-[#22D3EE] dark:hover:bg-[#38BDF8] dark:text-[#090810] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Radio className="w-4 h-4" />
                <span>{syncJoined ? `Connected · ${roomCode}` : 'Join Live Sync'}</span>
              </button>
              <button
                type="button"
                onClick={generateNewRoom}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-zinc-100 hover:bg-zinc-200 text-[#090810] dark:bg-white/6 dark:hover:bg-white/12 dark:text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New Room</span>
              </button>
            </div>
          </div>

          {/* Interactive Live Sync Console Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F7F6FB] dark:bg-[#12101E] border border-zinc-200 dark:border-white/10 p-6 transition-colors duration-200">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-white/10">
                <div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    ACTIVE ROOM SESSION
                  </div>
                  <div className="font-mono font-semibold text-lg text-[#090810] dark:text-white mt-0.5 tabular-nums">
                    {roomCode}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {syncJoined ? '4 synced · 9ms drift' : '3 listeners ready'}
                  </span>
                  <button
                    type="button"
                    onClick={copyRoomCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 dark:border-transparent dark:bg-white/8 dark:hover:bg-white/14 text-xs font-medium text-[#090810] dark:text-zinc-200 cursor-pointer transition-colors"
                  >
                    {copiedRoom ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Invite</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  <span>Shared Queue</span>
                  <button
                    type="button"
                    onClick={queueRandomSong}
                    className="inline-flex items-center gap-1 text-[#0E7490] hover:text-[#090810] dark:text-[#22D3EE] dark:hover:text-white transition-colors cursor-pointer font-medium"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Track</span>
                  </button>
                </div>
                {syncQueue.map((item, idx) => {
                  const isCurrent = item.id === activeTrack.id;
                  return (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      onClick={() => onSelectTrack(item, true)}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#22D3EE]/20 dark:bg-[#22D3EE]/18'
                          : 'bg-white hover:bg-zinc-100/90 border border-zinc-200/70 dark:border-transparent dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                      }`}
                    >
                      <img
                        src={item.coverUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#090810] dark:text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                          {item.artist} · {item.format}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                        {isCurrent && isPlaying ? 'Playing' : 'Play'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Demo Notice */}
              <div className="mt-4 pt-3.5 border-t border-zinc-200 dark:border-white/10 flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <Info className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#090810] dark:text-zinc-200">
                    Only for demo purposes
                  </strong>{' '}
                  — try this feature in the {profile.appName} app.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Word-Synced Lyrics (matches Screenshot 4 bottom) */}
        <div className="border-t border-zinc-200 dark:border-white/10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <Mic2 className="w-5 h-5 text-[#0E7490] dark:text-[#22D3EE] mb-4" aria-hidden="true" />
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#090810] dark:text-white mb-4">
              Lyrics that move with the voice
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-6">
              Word-synced lines sweep across in real time. Pick a choreography style — karaoke,
              bounce, word-to-word, or glow — and the display adapts immediately around the vocal.
            </p>

            {/* Interactive Style Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 border border-zinc-200 dark:bg-white/[0.06] dark:border-white/10 mb-5">
              {LYRIC_STYLES.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => {
                    setLyricStyle(style.id);
                    setLyricDemoRunning(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    lyricStyle === style.id
                      ? 'bg-[#090810] text-white dark:bg-[#22D3EE] dark:text-[#090810]'
                      : 'text-zinc-600 hover:text-[#090810] dark:text-zinc-300 dark:hover:text-white'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setLyricDemoRunning((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#0E7490] hover:text-[#090810] dark:text-[#22D3EE] dark:hover:text-white transition-colors cursor-pointer"
              >
                {lyricDemoRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                <span>Only demo</span>
              </button>
            </div>
          </div>

          {/* Interactive Word-Synced Lyrics Stage */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-2xl border border-zinc-200 dark:border-white/10 shadow-lg dark:shadow-none p-8 sm:p-10 min-h-[290px] flex flex-col justify-center overflow-hidden"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14,116,144,0.45) 0%, rgba(12,24,38,0.88) 55%, rgba(9,8,16,0.98) 100%)',
              }}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-300 dark:text-zinc-400 mb-6">
                <span>
                  {activeTrack.title} — {activeTrack.artist}
                </span>
                <span className="uppercase">{lyricStyle} mode</span>
              </div>

              <div className="space-y-4">
                {activeTrack.lyrics.slice(0, 4).map((line, lIdx) => {
                  const isCurrentLine = lIdx === activeLineIdx;
                  const isPastLine = lIdx < activeLineIdx;
                  const fullLineText = line.words.join(' ');
                  const totalChars = Math.max(1, fullLineText.length);

                  return (
                    <p
                      key={lIdx}
                      className={`font-display font-bold tracking-tight transition-all duration-300 text-center ${
                        isCurrentLine
                          ? 'text-2xl sm:text-3xl text-white'
                          : isPastLine
                          ? 'text-lg sm:text-xl text-white/30'
                          : 'text-lg sm:text-xl text-white/25'
                      }`}
                    >
                      {lyricStyle === 'word-to-word' && isCurrentLine ? (
                        (() => {
                          let charCursor = 0;
                          const sweepPos = lineProgress * (totalChars + 4);
                          return line.words.map((word, wIdx) => {
                            const startChar = charCursor;
                            charCursor += word.length + 1;
                            return (
                              <span key={wIdx} className="inline-block mx-1">
                                {word.split('').map((ch, cIdx) => {
                                  const globalIdx = startChar + cIdx;
                                  const t = Math.max(0, Math.min(1, (sweepPos - globalIdx) / 3.2));
                                  return (
                                    <span
                                      key={cIdx}
                                      className="inline-block will-change-transform"
                                      style={{
                                        opacity: 0.2 + t * 0.8,
                                        transform: `translateY(${(1 - t) * 4}px)`,
                                        color: t > 0.65 ? '#FFFFFF' : '#A5F3FC',
                                      }}
                                    >
                                      {ch}
                                    </span>
                                  );
                                })}
                              </span>
                            );
                          });
                        })()
                      ) : (
                        line.words.map((word, wIdx) => {
                          const wordThreshold = wIdx / line.words.length;
                          const activeWord = isCurrentLine && lineProgress >= wordThreshold;
                          let styleClass = '';
                          let inlineStyle: React.CSSProperties | undefined;

                          if (isCurrentLine) {
                            if (lyricStyle === 'karaoke') {
                              styleClass = activeWord ? 'text-white' : 'text-white/40';
                            } else if (lyricStyle === 'bounce') {
                              styleClass = activeWord
                                ? 'text-[#67E8F9] -translate-y-1.5'
                                : 'text-white/45';
                            } else if (lyricStyle === 'glow') {
                              styleClass = activeWord
                                ? 'text-white scale-[1.03]'
                                : 'text-white/35';
                              if (activeWord) {
                                inlineStyle = {
                                  textShadow:
                                    '0 0 10px rgba(255,255,255,0.92), 0 0 24px rgba(34,211,238,0.88), 0 0 46px rgba(34,211,238,0.55)',
                                };
                              }
                            }
                          }

                          return (
                            <span
                              key={wIdx}
                              className={`inline-block mx-1 transition-all duration-300 ${styleClass}`}
                              style={inlineStyle}
                            >
                              {word}
                            </span>
                          );
                        })
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Official Logos, Adaptive Icons & Brand Assets Kit */}
        <div id="brand-assets" className="border-t border-zinc-200 dark:border-white/10 pt-14 lg:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-2">
                Logos &amp; Icons
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#090810] dark:text-white">
                Official Brand Marks &amp; Adaptive Icons
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {BRAND_COLORS.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => copyHex(color.hex)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7F6FB] hover:bg-zinc-200/70 border border-zinc-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:border-white/10 text-xs font-mono text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                >
                  <span
                    className="w-3 h-3 rounded-sm border border-black/15 dark:border-white/20 shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{copiedHex === color.hex ? 'Copied' : color.hex}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="rounded-2xl bg-[#F7F6FB] dark:bg-[#12101E] border border-zinc-200 dark:border-white/10 p-5 flex flex-col transition-colors duration-200"
              >
                <div
                  className={`h-32 rounded-xl ${asset.previewBg} flex items-center justify-center mb-4 border border-black/5 dark:border-white/5 overflow-hidden`}
                >
                  {asset.imageUrl ? (
                    <img
                      src={asset.imageUrl}
                      alt={asset.name}
                      referrerPolicy="no-referrer"
                      className={
                        asset.id === 'vertx-white-glass'
                          ? 'w-28 h-28 object-cover rounded-2xl drop-shadow-[0_0_16px_rgba(147,197,253,0.45)]'
                          : 'w-24 h-24 object-contain scale-[1.28]'
                      }
                    />
                  ) : (
                    <div
                      className="w-16 h-16"
                      dangerouslySetInnerHTML={{ __html: asset.svgCode || '' }}
                    />
                  )}
                </div>
                <div className="font-semibold text-sm text-[#090810] dark:text-white">
                  {asset.name}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 mb-4">
                  {asset.usage} · <span className="font-mono">{asset.dimensions}</span>
                </div>
                <div className="mt-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => downloadBrandAsset(asset)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#090810] hover:bg-[#191726] text-white dark:bg-white/8 dark:hover:bg-white/14 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{asset.formatLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyAsset(asset)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-300 hover:bg-zinc-200/70 text-zinc-700 dark:border-white/10 dark:hover:bg-white/6 dark:text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copiedAssetId === asset.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{asset.svgCode ? 'Copy' : 'Copy URL'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
