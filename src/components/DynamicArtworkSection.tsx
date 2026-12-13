import React from 'react';
import { Palette, Shuffle, Play, Pause, Headphones } from 'lucide-react';
import { AppDataProfile, MusicTrack } from '../data/appData';

interface DynamicArtworkSectionProps {
  profile: AppDataProfile;
  tracks: MusicTrack[];
  activeTrack: MusicTrack;
  isPlaying: boolean;
  onSelectTrack: (track: MusicTrack, autoPlay?: boolean) => void;
  onTogglePlay: () => void;
  onShuffleTrack: () => void;
}

export function DynamicArtworkSection({
  profile,
  tracks,
  activeTrack,
  isPlaying,
  onSelectTrack,
  onTogglePlay,
  onShuffleTrack,
}: DynamicArtworkSectionProps) {
  const darkInk = activeTrack.roomTextDark;
  const headingColor = darkInk ? 'text-[#090810]' : 'text-white';
  const bodyColor = darkInk ? 'text-[#090810]/80' : 'text-white/80';
  const mutedColor = darkInk ? 'text-[#090810]/60' : 'text-white/60';
  const dividerColor = darkInk ? 'border-[#090810]/15' : 'border-white/15';
  const buttonStyle = darkInk
    ? 'bg-[#090810] text-white hover:bg-[#191726]'
    : 'bg-white text-[#090810] hover:bg-zinc-100';

  return (
    <section
      id="artwork"
      className="py-24 lg:py-32 transition-colors duration-500"
      style={{ backgroundColor: activeTrack.roomBg }}
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Title + Random Songs Users Listen To */}
          <div className="lg:col-span-6">
            <div
              className={`inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest mb-4 ${mutedColor}`}
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Artwork · Random Songs Listeners Play</span>
            </div>

            <h2
              className={`font-display font-black tracking-[-0.03em] leading-[1.0] text-[clamp(2.5rem,4.6vw,3.75rem)] mb-5 ${headingColor}`}
            >
              The cover paints the room
            </h2>

            <p className={`text-base leading-relaxed max-w-md mb-6 ${bodyColor}`}>
              {profile.appName} lifts the palette straight off the sleeve — accents, glow, and mood
              shift with whichever random track listeners are spinning in the queue.
            </p>

            <div className="mb-8">
              <button
                type="button"
                onClick={onShuffleTrack}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${buttonStyle}`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle Random Song</span>
              </button>
            </div>

            {/* Interactive Tracklist (matches Screenshot 5 list styling) */}
            <div className={`border-t ${dividerColor}`}>
              {tracks.map((track) => {
                const isSelected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track, true)}
                    className={`w-full flex items-center justify-between gap-4 py-4 px-2 border-b ${dividerColor} text-left transition-opacity cursor-pointer group ${
                      isSelected ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-3.5 h-3.5 rounded-[4px] border shrink-0 transition-transform ${
                          isSelected ? 'scale-110' : ''
                        } ${darkInk ? 'border-[#090810]/40' : 'border-white/50'}`}
                        style={{ backgroundColor: track.swatchHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className={`font-semibold text-sm sm:text-base truncate ${headingColor}`}>
                          {track.title}
                        </div>
                        <div className={`text-xs truncate ${mutedColor}`}>
                          {track.artist} · {track.format}
                        </div>
                      </div>
                    </div>

                    <div className={`flex items-center gap-3 shrink-0 text-xs font-mono tabular-nums ${mutedColor}`}>
                      <span className="hidden sm:inline-flex items-center gap-1">
                        <Headphones className="w-3 h-3" />
                        {track.listenersCount.toLocaleString()}
                      </span>
                      <span className={`font-semibold ${isSelected ? headingColor : ''}`}>
                        {isSelected && isPlaying ? 'Playing' : 'Listen'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Large Square Album Sleeve Card (matches Screenshot 5 right side) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-square rounded-3xl overflow-hidden shadow-[0_36px_90px_rgba(9,8,16,0.38)] bg-[#090810] group">
              <img
                src={activeTrack.coverUrl}
                alt={`${activeTrack.title} by ${activeTrack.artist} cover artwork`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  activeTrack.zoomCover ? 'scale-125 group-hover:scale-[1.28]' : 'group-hover:scale-[1.03]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />

              {/* Top-Right Wordmark */}
              <div className="absolute top-5 right-5 font-display font-black text-xs tracking-widest uppercase text-white/90">
                {profile.appName}
              </div>

              {/* Bottom Info & Play Trigger */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white truncate">
                    {activeTrack.title}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-white/80 mt-1 truncate">
                    {activeTrack.artist} · {activeTrack.bpm} BPM
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={isPlaying ? `Pause ${activeTrack.title}` : `Play ${activeTrack.title}`}
                  className="w-14 h-14 rounded-full bg-white text-[#090810] hover:scale-105 active:scale-95 transition-transform flex items-center justify-center shadow-xl shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
