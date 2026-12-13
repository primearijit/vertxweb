import React from 'react';
import {
  X,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Volume2,
  Sliders,
} from 'lucide-react';
import { AppDataProfile, MusicTrack } from '../data/appData';

interface WebPlayerDrawerProps {
  isOpen: boolean;
  profile: AppDataProfile;
  tracks: MusicTrack[];
  activeTrack: MusicTrack;
  isPlaying: boolean;
  progressSec: number;
  volume: number;
  eqBands: number[];
  visualizerBars: number[];
  onClose: () => void;
  onSelectTrack: (track: MusicTrack, autoPlay?: boolean) => void;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onShuffleTrack: () => void;
  onSeek: (sec: number) => void;
  onVolumeChange: (vol: number) => void;
  onEqChange: (idx: number, val: number) => void;
}

const EQ_LABELS = ['60Hz', '230Hz', '910Hz', '3.6k', '14k'];

export function WebPlayerDrawer({
  isOpen,
  profile,
  tracks,
  activeTrack,
  isPlaying,
  progressSec,
  volume,
  eqBands,
  visualizerBars,
  onClose,
  onSelectTrack,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onShuffleTrack,
  onSeek,
  onVolumeChange,
  onEqChange,
}: WebPlayerDrawerProps) {
  if (!isOpen) return null;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.appName} Web Player`}
    >
      <div className="w-full max-w-md h-full bg-[#0C0B15] border-l border-white/12 text-zinc-100 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
          <div>
            <div className="font-display font-bold text-base text-white">
              {profile.appName} Web Player
            </div>
            <div className="text-[11px] font-mono text-zinc-400">
              Visual Demo Only · {activeTrack.format}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close web player"
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Active Sleeve + Live FFT */}
          <div className="relative rounded-2xl overflow-hidden aspect-square bg-[#090810] shadow-xl">
            <img
              src={activeTrack.coverUrl}
              alt={activeTrack.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${activeTrack.zoomCover ? 'scale-125' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-end gap-[3px] h-8 mb-3" aria-hidden="true">
                {visualizerBars.slice(0, 20).map((level, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-full bg-white/80 origin-bottom transition-transform duration-100"
                    style={{
                      height: '28px',
                      transform: `scaleY(${Math.max(0.14, level)})`,
                    }}
                  />
                ))}
              </div>
              <div className="font-display font-bold text-2xl text-white leading-tight">
                {activeTrack.title}
              </div>
              <div className="text-xs text-zinc-300 mt-0.5">
                {activeTrack.artist} · {activeTrack.album}
              </div>
            </div>
          </div>

          {/* Seek & Transport */}
          <div>
            <input
              type="range"
              min={0}
              max={activeTrack.durationSec}
              value={Math.min(progressSec, activeTrack.durationSec)}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Seek track position"
              className="w-full accent-[#22D3EE] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1 tabular-nums">
              <span>{formatTime(progressSec)}</span>
              <span>{formatTime(activeTrack.durationSec)}</span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onShuffleTrack}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Shuffle random song"
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onPrevTrack}
                  className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-200 cursor-pointer"
                  aria-label="Previous song"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="w-14 h-14 rounded-full bg-[#22D3EE] hover:bg-[#38BDF8] text-[#090810] flex items-center justify-center shadow-lg shadow-[#22D3EE]/30 cursor-pointer"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onNextTrack}
                  className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-200 cursor-pointer"
                  aria-label="Next song"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2 w-24">
                <Volume2 className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  aria-label="Playback volume"
                  className="w-full accent-[#22D3EE] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* 5-Band Studio EQ */}
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 mb-3">
              <Sliders className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>5-Band Audio Equalizer (dB)</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {eqBands.map((db, idx) => (
                <div key={EQ_LABELS[idx]} className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-mono text-[#22D3EE] tabular-nums">
                    {db > 0 ? `+${db}` : db}
                  </span>
                  <input
                    type="range"
                    min={-8}
                    max={8}
                    step={1}
                    value={db}
                    onChange={(e) => onEqChange(idx, Number(e.target.value))}
                    aria-label={`${EQ_LABELS[idx]} equalizer`}
                    className="h-20 accent-[#22D3EE] cursor-pointer"
                    style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                  />
                  <span className="text-[10px] font-mono text-zinc-500">{EQ_LABELS[idx]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Up Next Queue */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
              Community Listening Queue
            </div>
            <div className="space-y-1.5">
              {tracks.map((track) => {
                const selected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track, true)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      selected ? 'bg-[#22D3EE]/20' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-white truncate">{track.title}</div>
                      <div className="text-xs text-zinc-400 truncate">
                        {track.artist} · {track.listenersCount.toLocaleString()} plays
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
                      {formatTime(track.durationSec)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
