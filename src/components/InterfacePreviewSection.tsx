import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PreviewSlide {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  imageUrl: string;
  alt: string;
}

const SLIDES: PreviewSlide[] = [
  {
    id: 'homescreen',
    title: 'Homescreen',
    subtitle: 'Your library and mixes, up front',
    detail:
      'Personalized greetings, featured picks, quick mood filters, and recently played sleeves framed above VertX’s frosted-glass mini-player and navigation dock.',
    imageUrl: '/assets/aistudio/IMG_20261213_164502_ef1612ee.jpg',
    alt: 'VertX Homescreen showing Good afternoon mix, Featured track, Recently Played, and glass mini-player',
  },
  {
    id: 'player',
    title: 'Player',
    subtitle: 'Hi-Res Lossless playback, zero distractions',
    detail:
      'Full-bleed cover framing on deep OLED black with Hi-Res Lossless badges, connected headphone indicators, tactile seek and volume controls, and instant queue and lyrics access.',
    imageUrl: '/assets/aistudio/Screenshot_20261213_164622_a96b7327.jpg',
    alt: 'VertX Now Playing screen showing album art, Hi-Res Lossless indicator, playback controls, and volume slider',
  },
  {
    id: 'album',
    title: 'Album',
    subtitle: 'Adaptive color palettes pulled straight from artwork',
    detail:
      'Every album and playlist lifts its palette directly off the cover art, pairing one-tap Save and Shuffle actions with floating translucent playback controls.',
    imageUrl: '/assets/aistudio/Screenshot_20261213_164756_b67fc3e1.jpg',
    alt: 'VertX Album and playlist screen tinted dynamically from artwork with Save, Shuffle, and track list',
  },
  {
    id: 'search',
    title: 'Search',
    subtitle: 'Explore genres, moods, and instant suggestions',
    detail:
      'Jump between Explore, Suggestions, and Album tabs or browse curated genres and moods with a floating bottom search bar built for effortless one-handed reach.',
    imageUrl: '/assets/aistudio/IMG_20261213_164852_2a7490d7.jpg',
    alt: 'VertX Search screen with Explore, Suggestions, and Album tabs, genres, moods, and floating search input',
  },
  {
    id: 'equalizer',
    title: 'Equalizer',
    subtitle: 'ViviEqualizer & Dolby Atmos audio shaping',
    detail:
      'Sculpt Mids, Treble, and Bass on an interactive radial pad, switch between Simple and Advanced modes, and pick presets like 3D Stage, Acoustic, Bass Boost, and Pure Clarity.',
    imageUrl: '/assets/aistudio/IMG_20261213_165110_4a301ca5.jpg',
    alt: 'VertX ViviEqualizer screen with radial Mids, Treble, and Bass tuner, presets, and Dolby Atmos section',
  },
];

export function InterfacePreviewSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [islandExpanded, setIslandExpanded] = useState(false);

  const currentSlide = SLIDES[slideIdx];

  const handlePrev = () => setSlideIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const handleNext = () => setSlideIdx((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      id="interface"
      className="bg-[#F7F6FB] dark:bg-[#111019] text-[#090810] dark:text-zinc-100 py-24 lg:py-32 transition-colors duration-200"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-3">
          In App
        </div>
        <h2 className="font-display font-black tracking-[-0.03em] leading-[1.02] text-[clamp(2.25rem,4.2vw,3.5rem)] text-[#090810] dark:text-white max-w-md mb-16">
          Interface System Preview
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Real VertX App Screenshot iPhone Frame with Dynamic Island */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-[290px] sm:w-[310px] rounded-[48px] bg-[#0B0A12] p-[10px] shadow-[0_32px_80px_rgba(9,8,16,0.28)] dark:shadow-[0_32px_80px_rgba(0,0,0,0.65)] ring-1 ring-black/25 dark:ring-white/15">
              {/* Subtle iPhone side hardware buttons */}
              <span
                aria-hidden="true"
                className="absolute -left-[2.5px] top-[96px] w-[2.5px] h-7 rounded-l-sm bg-zinc-700/80"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[2.5px] top-[142px] w-[2.5px] h-12 rounded-l-sm bg-zinc-700/80"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[2.5px] top-[200px] w-[2.5px] h-12 rounded-l-sm bg-zinc-700/80"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[2.5px] top-[156px] w-[2.5px] h-16 rounded-r-sm bg-zinc-700/80"
              />

              <div className="relative rounded-[38px] bg-black overflow-hidden aspect-[9/19.5]">
                {/* Interactive iPhone Dynamic Island */}
                <button
                  type="button"
                  onClick={() => setIslandExpanded((prev) => !prev)}
                  aria-label={islandExpanded ? 'Collapse Dynamic Island' : 'Expand Dynamic Island'}
                  className={`absolute top-[10px] left-1/2 -translate-x-1/2 z-20 bg-black rounded-full ring-1 ring-white/12 shadow-[0_4px_16px_rgba(0,0,0,0.7)] flex items-center justify-between transition-all duration-300 ease-out cursor-pointer overflow-hidden ${
                    islandExpanded ? 'w-[216px] h-[42px] px-3' : 'w-[94px] h-[26px] px-2.5'
                  }`}
                >
                  {islandExpanded ? (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src="/assets/aistudio/ic_launcher_foreground_335bc3a3.png"
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-md object-contain scale-125 shrink-0"
                        />
                        <div className="text-left min-w-0">
                          <div className="text-[10px] font-semibold text-white leading-tight truncate">
                            VertX · {currentSlide.title}
                          </div>
                          <div className="text-[9px] font-mono text-zinc-400 leading-tight truncate">
                            Hi-Res Lossless
                          </div>
                        </div>
                      </div>
                      <div className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                        <span className="w-[2px] h-2 rounded-full bg-[#22D3EE]" />
                        <span className="w-[2px] h-3 rounded-full bg-[#22D3EE]" />
                        <span className="w-[2px] h-1.5 rounded-full bg-[#22D3EE]" />
                        <span className="w-[2px] h-2.5 rounded-full bg-[#22D3EE]" />
                      </div>
                    </>
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full bg-zinc-900/90"
                      />
                      {/* TrueDepth front camera lens reflection */}
                      <span
                        aria-hidden="true"
                        className="w-[11px] h-[11px] rounded-full bg-[#0A0F1D] ring-1 ring-zinc-800 flex items-center justify-center"
                      >
                        <span className="w-[4px] h-[4px] rounded-full bg-[#1E3A5F]" />
                      </span>
                    </>
                  )}
                </button>

                <img
                  key={currentSlide.id}
                  src={currentSlide.imageUrl}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top select-none transition-opacity duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Caption, Quick Screen Switcher & Carousel Controls */}
          <div className="lg:col-span-6 flex flex-col items-start max-w-md">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2 tabular-nums">
              0{slideIdx + 1} / 0{SLIDES.length}
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#090810] dark:text-white mb-2">
              {currentSlide.title}
            </h3>
            <p className="text-base font-medium text-zinc-700 dark:text-zinc-200 mb-4">
              {currentSlide.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 mb-7">
              {currentSlide.detail}
            </p>

            {/* Direct Screen Selector Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 mb-7"
              role="tablist"
              aria-label="App interface screenshots"
            >
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={slideIdx === i}
                  onClick={() => setSlideIdx(i)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    slideIdx === i
                      ? 'bg-[#090810] text-white dark:bg-[#22D3EE] dark:text-[#090810]'
                      : 'bg-zinc-200/75 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300/70 dark:hover:bg-white/12'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            {/* Progress Dots */}
            <div className="flex items-center gap-2 mb-6" aria-hidden="true">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setSlideIdx(i)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    slideIdx === i
                      ? 'w-7 bg-[#090810] dark:bg-[#22D3EE]'
                      : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>

            {/* Arrow Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous interface screenshot"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-[#090810] dark:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next interface screenshot"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-[#090810] dark:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
