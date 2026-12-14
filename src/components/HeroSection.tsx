import React, { useState } from 'react';
import {
  CloudDownload,
  Github,
  Play,
  ShieldCheck,
  Code2,
  Ban,
  ArrowUpRight,
  Star,
  GitFork,
} from 'lucide-react';
import { AppDataProfile } from '../data/appData';
import { VertXLogoMark } from './BrandMarks';

interface HeroSectionProps {
  profile: AppDataProfile;
  isPlaying: boolean;
  visualizerBars: number[];
  onTogglePlay: () => void;
  onOpenReleases: () => void;
  onOpenWebPlayer: () => void;
}

export function HeroSection({
  profile,
  isPlaying,
  visualizerBars,
  onTogglePlay,
  onOpenReleases,
  onOpenWebPlayer,
}: HeroSectionProps) {
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const [clickBurst, setClickBurst] = useState<{ x: number; y: number; id: number } | null>(null);

  const latestAssets = profile.releases[0]?.assets ?? [];
  const mainApkUrl =
    latestAssets.find((a) => /\.apk$/i.test(a.name) && !/lite|tv/i.test(a.name))?.downloadUrl ||
    'https://github.com/primearijit/VertX/releases/download/v1.7.0/Vertx-v1.7.0.apk';
  const liteApkUrl =
    latestAssets.find((a) => /\.apk$/i.test(a.name) && /lite/i.test(a.name))?.downloadUrl ||
    'https://github.com/primearijit/VertX/releases/download/v1.7.0/Vertx-Lite-v1.7.0.apk';

  const handlePrimaryMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handlePrimaryPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const burst = { x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() };
    setHoverPos({ x: burst.x, y: burst.y });
    setClickBurst(burst);
    window.setTimeout(() => {
      setClickBurst((current) => (current?.id === burst.id ? null : current));
    }, 520);
  };

  return (
    <section className="relative bg-[#22D3EE] text-[#090810] overflow-x-clip">
      {/* Main Hero Split */}
      <div className="max-w-[1160px] mx-auto px-6 pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold tracking-wide text-[#090810]/85 mb-6">
              <span>{profile.version}</span>
              <span aria-hidden="true">·</span>
              <span>100% Ad-Free</span>
              <span aria-hidden="true">·</span>
              <span>{profile.license}</span>
              <span aria-hidden="true">·</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-75"
              >
                {profile.repoFullName}
              </a>
            </div>

            <h1 className="font-display font-black tracking-[-0.035em] leading-[0.98] text-[clamp(2.75rem,5.5vw,4.75rem)] text-[#090810] mb-6">
              <span className="block">Let the music flow</span>
              <span className="inline-block bg-[#090810] text-[#22D3EE] px-3.5 py-1 mt-1.5 rounded-sm">
                without ads.
              </span>
            </h1>

            <p className="text-[16px] lg:text-[17px] leading-[1.6] text-[#090810]/85 max-w-[54ch] mb-8 font-medium">
              {profile.description}
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <a
                href={mainApkUrl}
                download
                rel="noopener noreferrer"
                onMouseMove={handlePrimaryMove}
                onMouseLeave={() => setHoverPos(null)}
                onPointerDown={handlePrimaryPointerDown}
                className="relative overflow-hidden inline-flex items-center gap-2.5 bg-[#090810] text-white hover:bg-[#0F0E1A] active:scale-[0.98] transition-all duration-200 px-6 py-3.5 rounded-full text-sm font-semibold shadow-lg shadow-black/25 hover:shadow-[0_0_28px_rgba(255,255,255,0.65),0_0_18px_rgba(34,211,238,0.85)] active:shadow-[0_0_38px_rgba(255,255,255,0.9),0_0_28px_rgba(34,211,238,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090810]"
              >
                {/* Cursor-following hover spotlight glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                  style={{
                    opacity: hoverPos ? 1 : 0,
                    background: hoverPos
                      ? `radial-gradient(110px circle at ${hoverPos.x}px ${hoverPos.y}px, rgba(34,211,238,0.48), rgba(255,255,255,0.12) 45%, transparent 72%)`
                      : undefined,
                  }}
                />
                {/* Click-point radiating glow burst */}
                {clickBurst && (
                  <span
                    key={clickBurst.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full animate-ping"
                    style={{
                      left: clickBurst.x - 44,
                      top: clickBurst.y - 44,
                      width: 88,
                      height: 88,
                      background:
                        'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(34,211,238,0.65) 45%, transparent 75%)',
                    }}
                  />
                )}
                <CloudDownload className="relative z-10 w-4 h-4 text-[#22D3EE]" />
                <span className="relative z-10">
                  Get {profile.appName} {profile.version}
                </span>
              </a>

              <a
                href={liteApkUrl}
                download
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white/45 hover:bg-white/65 active:scale-[0.99] border-[1.5px] border-[#090810]/70 text-[#090810] transition-all duration-150 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090810]"
              >
                <CloudDownload className="w-3.5 h-3.5 text-[#090810]" />
                <span>For Older devices</span>
              </a>
            </div>

            {/* Secondary Clean Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#090810]/90 mb-7">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <button
                type="button"
                onClick={onOpenWebPlayer}
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Open Web Player</span>
              </button>
            </div>

            {/* Quiet Unboxed Trust & Live GitHub Metadata */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono font-semibold tracking-wider uppercase text-[#090810]/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Play Protect Cleared</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.license}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Ban className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Zero Telemetry</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-3.5 h-3.5 shrink-0 fill-current" aria-hidden="true" />
                <span>{profile.stars.toLocaleString()} GitHub Stars</span>
              </span>
            </div>
          </div>

          {/* Right Iconic Emblem & Live Frequency Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center justify-center">
              {/* Concentric ambient rings */}
              <div
                className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full border border-[#090810]/12"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(34,211,238,0) 70%)',
                }}
              >
                <div className="flex items-center justify-center w-[224px] h-[224px] sm:w-[270px] sm:h-[270px] rounded-full border border-[#090810]/14">
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? 'Pause audio preview' : 'Play audio preview'}
                    className="group relative w-[180px] h-[180px] sm:w-[216px] sm:h-[216px] rounded-[26%] flex items-center justify-center transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#090810]"
                  >
                    <VertXLogoMark className="w-full h-full" glow />
                  </button>
                </div>
              </div>

              {/* Reactive Audio Spectrum Bars underneath emblem */}
              <div
                className="mt-5 flex items-end justify-center gap-[4px] h-10"
                aria-hidden="true"
              >
                {visualizerBars.map((level, idx) => (
                  <span
                    key={idx}
                    className="w-[2.5px] rounded-full bg-[#090810]/75 transition-transform duration-100 origin-bottom"
                    style={{
                      height: '36px',
                      transform: `scaleY(${Math.max(0.18, level)})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Downloads, Stars & Package Manifest Card */}
        <div className="mt-14 lg:mt-20 max-w-[740px]">
          <div className="bg-[#090810] text-zinc-100 rounded-2xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(9,8,16,0.32)] border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-6 sm:gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#22D3EE]/15 border border-[#22D3EE]/35 flex items-center justify-center shrink-0">
                    <CloudDownload className="w-6 h-6 text-[#22D3EE]" />
                  </div>
                  <div>
                    <div className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white tabular-nums leading-none">
                      {profile.totalDownloads.toLocaleString()}
                    </div>
                    <div className="mt-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                      Total Downloads
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                      GitHub Releases · {profile.releases.length}{' '}
                      {profile.releases.length === 1 ? 'Release' : 'Releases'}
                    </div>
                  </div>
                </div>

                {/* Live GitHub Stars & Forks Readout */}
                <div className="flex items-center gap-6 sm:pl-6 sm:border-l sm:border-white/10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-display font-black text-2xl sm:text-3xl text-white tabular-nums leading-none">
                      <Star className="w-5 h-5 text-[#22D3EE] fill-[#22D3EE]" />
                      <span>{profile.stars.toLocaleString()}</span>
                    </div>
                    <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      GitHub Stars
                    </div>
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-display font-black text-2xl sm:text-3xl text-white tabular-nums leading-none">
                      <GitFork className="w-4 h-4 text-zinc-400" />
                      <span>{profile.forks.toLocaleString()}</span>
                    </div>
                    <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Forks
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenReleases}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>All Versions ({profile.version})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Clean Unboxed Verification Strip */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-300">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Safe
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                <Code2 className="w-3.5 h-3.5" />
                {profile.license} Open Source
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#67E8F9]">
                <Ban className="w-3.5 h-3.5" />
                Zero Ads
              </span>
            </div>

            {/* Package Info */}
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              <strong className="text-white font-semibold">Package Information:</strong>{' '}
              {profile.appName} is a secure, free, ad-free FOSS music player maintained by{' '}
              {profile.organization}. Live version, stars, forks, and release binary downloads are
              synced directly from{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:underline underline-offset-2 font-mono text-xs"
              >
                github.com/{profile.repoFullName}
              </a>
              .
            </p>

            {/* Manifest Trace Box */}
            <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-3 font-mono text-xs text-zinc-400 leading-relaxed">
              <span className="text-[#22D3EE] font-semibold">Package Manifest Trace:</span>{' '}
              {profile.repoFullName} @ {profile.version} · SHA-256{' '}
              <span className="text-zinc-200">{profile.latestSha256.slice(0, 16)}…</span>
            </div>
          </div>
        </div>
      </div>

      {/* Supported Platforms & Integrations Strip */}
      <div className="bg-white dark:bg-black border-t border-zinc-200 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-[1160px] mx-auto px-6 py-5">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-7 gap-y-4 text-[#090810] dark:text-zinc-200">
            {/* YouTube Music */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16.2c-3.42 0-6.2-2.78-6.2-6.2S8.58 5.8 12 5.8s6.2 2.78 6.2 6.2-2.78 6.2-6.2 6.2zm0-11.1c-2.71 0-4.9 2.19-4.9 4.9s2.19 4.9 4.9 4.9 4.9-2.19 4.9-4.9-2.19-4.9-4.9-4.9zm-1.8 7.6V9.3l4.7 2.7-4.7 2.7z" />
              </svg>
              <span>YouTube Music</span>
            </div>

            {/* Spotify */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.58 14.42c-.18.3-.56.39-.86.21-2.36-1.44-5.33-1.77-8.83-.97-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.83-.88 7.11-.5 9.77 1.13.3.18.39.56.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.7-1.66-6.82-2.14-10.01-1.17-.42.13-.86-.11-.99-.53-.13-.42.11-.86.53-.99 3.65-1.11 8.19-.57 11.29 1.34.37.23.49.71.26 1.09zm.11-2.83C14.67 8.95 9.33 8.77 6.24 9.71c-.5.15-1.02-.13-1.17-.63-.15-.5.13-1.02.63-1.17 3.55-1.08 9.45-.87 13.18 1.34.45.27.6.85.33 1.3-.27.44-.85.59-1.3.32z" />
              </svg>
              <span>Spotify</span>
            </div>

            {/* Apple Music */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.6 3.2L9.4 5.1c-.5.1-.9.6-.9 1.1v9.5c-.6-.3-1.3-.4-2.1-.2-1.5.3-2.5 1.6-2.3 2.9.2 1.3 1.6 2.1 3.1 1.8 1.4-.3 2.4-1.4 2.4-2.6V9.7l7.9-1.6v5.7c-.6-.3-1.3-.4-2.1-.2-1.5.3-2.5 1.6-2.3 2.9.2 1.3 1.6 2.1 3.1 1.8 1.4-.3 2.4-1.4 2.4-2.6V4.1c0-.6-.5-1-1-.9z" />
              </svg>
              <span>Apple Music</span>
            </div>

            {/* Discord */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z" />
              </svg>
              <span>Discord</span>
            </div>

            {/* Last.fm */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10.5 14.5a3.5 3.5 0 1 1 0-5l3 5a3.5 3.5 0 1 0 3.8-4.8" />
                <path d="M15.5 14.5c1.2 1 3 1 3.8 0 .8-.9.4-2.2-1.2-2.6l-1.4-.4c-1.3-.4-1.8-1.4-1.2-2.3" />
              </svg>
              <span>Last.fm</span>
            </div>

            {/* ListenBrainz */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M11.2 2.4L4 6.5v11l7.2 4.1V2.4zm1.6 0v19.2l7.2-4.1v-11L12.8 2.4z" />
              </svg>
              <span>ListenBrainz</span>
            </div>

            {/* Google Cast */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
                <path d="M2 12a9 9 0 0 1 8 8" />
                <path d="M2 16a5 5 0 0 1 4 4" />
                <line x1="2" y1="20" x2="2.01" y2="20" />
              </svg>
              <span>Google Cast</span>
            </div>

            {/* Android Auto */}
            <div className="inline-flex items-center gap-2 text-sm font-medium tracking-tight whitespace-nowrap">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5L3 19.5l2.2 1.2L12 17.5l6.8 3.2 2.2-1.2L12 2.5zm0 5.3l3.9 7.8-3.9-1.8-3.9 1.8L12 7.8z" />
              </svg>
              <span>Android Auto</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width High-Contrast Metric Strip */}
      <div className="bg-[#F0EFF6] dark:bg-[#06050B] border-t border-zinc-200 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-[1160px] mx-auto px-6 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-6 items-center">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums">
                0
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">ads, ever</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums">
                {profile.version}
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">latest version</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums">
                {profile.stars.toLocaleString()}
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">GitHub stars</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums">
                {profile.totalDownloads.toLocaleString()}
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">total downloads</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums">
                100%
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">free, no account</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-xl text-[#0E7490] dark:text-[#22D3EE] tabular-nums whitespace-nowrap">
                2 AM
              </span>
              <span className="text-xs text-zinc-700 dark:text-zinc-300">where it started</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
