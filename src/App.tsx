import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  Github,
  Moon,
  Sun,
  Headphones,
  Megaphone,
} from 'lucide-react';
import { AppDataProfile, MUSIC_TRACKS, MusicTrack } from './data/appData';
import {
  DEFAULT_GITHUB_REPO,
  fetchGitHubAppData,
  loadSavedProfile,
} from './lib/githubApi';
import { audioEngine } from './lib/audioEngine';
import { VertXLogoMark } from './components/BrandMarks';
import { HeroSection } from './components/HeroSection';
import { InterfacePreviewSection } from './components/InterfacePreviewSection';
import { AppFeaturesPageSection } from './components/AppFeaturesPageSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DynamicArtworkSection } from './components/DynamicArtworkSection';
import { OriginSecurityFaqSection } from './components/OriginSecurityFaqSection';
import { RepoSyncModal, ReleasesModal } from './components/GitHubModals';
import { WebPlayerDrawer } from './components/WebPlayerDrawer';
import { SupportDrawer } from './components/SupportDrawer';

export default function App() {
  const [profile, setProfile] = useState<AppDataProfile>(() => loadSavedProfile());
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('vertx_theme');
      if (saved === 'light') return false;
    } catch {
      // Ignore storage errors
    }
    return true;
  });

  const [activeTrack, setActiveTrack] = useState<MusicTrack>(MUSIC_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [volume, setVolume] = useState(0.55);
  const [eqBands, setEqBands] = useState<number[]>(() => audioEngine.getEqGains());
  const [visualizerBars, setVisualizerBars] = useState<number[]>(() =>
    audioEngine.getFrequencyBars(24)
  );

  const [repoModalOpen, setRepoModalOpen] = useState(false);
  const [releasesModalOpen, setReleasesModalOpen] = useState(false);
  const [webPlayerOpen, setWebPlayerOpen] = useState(false);
  const [supportDrawerOpen, setSupportDrawerOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  // Automatically fetch live version, stars, repo info, and total downloads from primearijit/VertX
  useEffect(() => {
    let active = true;
    const targetRepo = profile.repoFullName || DEFAULT_GITHUB_REPO;
    const preferredName = targetRepo.toLowerCase() === DEFAULT_GITHUB_REPO.toLowerCase()
      ? 'VertX'
      : profile.appName;

    fetchGitHubAppData(targetRepo, { appName: preferredName })
      .then((liveProfile) => {
        if (active) {
          setProfile(liveProfile);
        }
      })
      .catch(() => {
        // Keep cached/default profile gracefully if offline or GitHub rate-limited
      });

    return () => {
      active = false;
    };
    // Run on initial load for the active configured repository
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkTheme) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vertx_theme', isDarkTheme ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDarkTheme]);

  // Adaptive header backdrop transition on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Playback progress & live FFT frequency bar loop
  useEffect(() => {
    if (!isPlaying) {
      setVisualizerBars(audioEngine.getFrequencyBars(24));
      return;
    }

    const tick = window.setInterval(() => {
      setProgressSec((prev) => (prev + 0.25 >= activeTrack.durationSec ? 0 : prev + 0.25));
      setVisualizerBars(audioEngine.getFrequencyBars(24));
    }, 120);

    return () => window.clearInterval(tick);
  }, [isPlaying, activeTrack.durationSec]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => audioEngine.pause();
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play(activeTrack);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (track: MusicTrack, autoPlay = true) => {
    setActiveTrack(track);
    setProgressSec(0);
    if (autoPlay || isPlaying) {
      audioEngine.play(track);
      setIsPlaying(true);
    }
  };

  const handleNextTrack = () => {
    const idx = MUSIC_TRACKS.findIndex((t) => t.id === activeTrack.id);
    const next = MUSIC_TRACKS[(idx + 1) % MUSIC_TRACKS.length];
    handleSelectTrack(next, true);
  };

  const handlePrevTrack = () => {
    const idx = MUSIC_TRACKS.findIndex((t) => t.id === activeTrack.id);
    const prev = MUSIC_TRACKS[(idx - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length];
    handleSelectTrack(prev, true);
  };

  const handleShuffleTrack = () => {
    const candidates = MUSIC_TRACKS.filter((t) => t.id !== activeTrack.id);
    const random = candidates[Math.floor(Math.random() * candidates.length)] || MUSIC_TRACKS[0];
    handleSelectTrack(random, true);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    audioEngine.setVolume(val);
  };

  const handleEqChange = (idx: number, val: number) => {
    setEqBands((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
    audioEngine.setEqBand(idx, val);
  };

  return (
    <div className="min-h-screen bg-[#F7F6FB] dark:bg-[#090810] text-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      {/* Slim Dismissible Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-white dark:bg-[#090810] text-[#090810] dark:text-zinc-200 border-b border-zinc-200 dark:border-white/10 transition-colors duration-200">
          <div className="max-w-[1160px] mx-auto px-6 py-2 flex items-center justify-between gap-4 text-xs">
            <button
              type="button"
              onClick={() => setReleasesModalOpen(true)}
              className="inline-flex items-center gap-2 text-left hover:text-[#0E7490] dark:hover:text-white transition-colors truncate cursor-pointer"
            >
              <Megaphone className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#22D3EE] shrink-0" />
              <span className="truncate font-medium">
                {profile.isLiveGitHub
                  ? `${profile.appName} ${profile.version} is live on GitHub · ${profile.totalDownloads.toLocaleString()} total downloads`
                  : profile.announcement}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="text-zinc-500 hover:text-[#090810] dark:text-zinc-400 dark:hover:text-white transition-colors p-1 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-Zone Sticky Top Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolledPastHero
            ? 'bg-white/92 dark:bg-[#090810]/92 backdrop-blur-md text-[#090810] dark:text-white border-b border-zinc-200 dark:border-white/10'
            : 'bg-[#22D3EE]/95 backdrop-blur-md text-[#090810] border-b border-[#090810]/10'
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-display font-black text-lg tracking-tight whitespace-nowrap shrink-0"
          >
            <VertXLogoMark className="w-7 h-7" />
            <span>{profile.appName}</span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            <a
              href="#interface"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Preview
            </a>
            <a
              href="#features"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#artwork"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Artwork
            </a>
            <a
              href="#origin"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Our Origin
            </a>
            <a
              href="#faq"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setWebPlayerOpen(true)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scrolledPastHero
                  ? 'bg-[#090810] hover:bg-[#191726] text-white dark:bg-[#22D3EE] dark:hover:bg-[#38BDF8] dark:text-[#090810]'
                  : 'bg-[#090810] hover:bg-[#191726] text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Web Player</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Page Scroll Sequence */}
      <main>
        <HeroSection
          profile={profile}
          isPlaying={isPlaying}
          visualizerBars={visualizerBars}
          onTogglePlay={handleTogglePlay}
          onOpenReleases={() => setReleasesModalOpen(true)}
          onOpenWebPlayer={() => setWebPlayerOpen(true)}
        />

        <InterfacePreviewSection />

        <AppFeaturesPageSection />

        <FeaturesSection
          profile={profile}
          tracks={MUSIC_TRACKS}
          activeTrack={activeTrack}
          isPlaying={isPlaying}
          progressSec={progressSec}
          onTogglePlay={handleTogglePlay}
          onSelectTrack={handleSelectTrack}
        />

        <DynamicArtworkSection
          profile={profile}
          tracks={MUSIC_TRACKS}
          activeTrack={activeTrack}
          isPlaying={isPlaying}
          onSelectTrack={handleSelectTrack}
          onTogglePlay={handleTogglePlay}
          onShuffleTrack={handleShuffleTrack}
        />

        <OriginSecurityFaqSection
          profile={profile}
          onOpenRepoModal={() => setRepoModalOpen(true)}
          onOpenReleases={() => setReleasesModalOpen(true)}
        />
      </main>

      {/* Compact Floating Quick-Action Dock */}
      <div className="flex fixed bottom-5 left-1/2 -translate-x-1/2 z-30 items-center gap-1.5 px-2.5 py-2 rounded-full bg-white/92 dark:bg-[#151321]/92 backdrop-blur-md border border-zinc-300/90 dark:border-white/12 shadow-[0_14px_40px_rgba(9,8,16,0.18)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45)] text-zinc-700 dark:text-zinc-300 transition-colors duration-200">
        {/* 1. GitHub — Neon Pink hover glow */}
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Open GitHub Repository"
          aria-label="Open GitHub Repository"
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-[#FF2E93]/20 hover:text-[#E11D74] dark:hover:text-[#FF5CB3] hover:shadow-[0_0_16px_rgba(255,46,147,0.85),0_0_28px_rgba(255,46,147,0.45)]"
        >
          <Github className="w-4 h-4" />
        </a>

        {/* 2. Telegram — Neon Cyan hover glow */}
        <a
          href="https://t.me/vertxmusic"
          target="_blank"
          rel="noopener noreferrer"
          title="Join VertX on Telegram"
          aria-label="Join VertX on Telegram"
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-[#22D3EE]/20 hover:text-[#0891B2] dark:hover:text-[#67E8F9] hover:shadow-[0_0_16px_rgba(34,211,238,0.85),0_0_28px_rgba(34,211,238,0.45)]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
          </svg>
        </a>

        {/* 3. Theme Toggle — Neon Yellow hover glow */}
        <button
          type="button"
          onClick={() => setIsDarkTheme((prev) => !prev)}
          title={isDarkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={isDarkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer hover:bg-[#FACC15]/25 hover:text-[#CA8A04] dark:hover:text-[#FDE047] hover:shadow-[0_0_16px_rgba(250,204,21,0.85),0_0_28px_rgba(250,204,21,0.45)]"
        >
          {isDarkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* 4. Customer Support — Neon Green hover glow */}
        <button
          type="button"
          onClick={() => setSupportDrawerOpen(true)}
          title="Customer Support"
          aria-label="Open Customer Support"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer hover:bg-[#22C55E]/20 hover:text-[#16A34A] dark:hover:text-[#4ADE80] hover:shadow-[0_0_16px_rgba(34,197,94,0.85),0_0_28px_rgba(57,255,20,0.5)] ${
            supportDrawerOpen
              ? 'bg-[#22C55E]/20 text-[#16A34A] dark:text-[#4ADE80] shadow-[0_0_16px_rgba(34,197,94,0.8)]'
              : ''
          }`}
        >
          <Headphones className="w-4 h-4" />
        </button>
      </div>

      {/* Modals & Drawers */}
      <RepoSyncModal
        isOpen={repoModalOpen}
        profile={profile}
        onClose={() => setRepoModalOpen(false)}
        onSynced={(updated) => {
          setProfile(updated);
          setShowAnnouncement(true);
        }}
      />

      <ReleasesModal
        isOpen={releasesModalOpen}
        profile={profile}
        onClose={() => setReleasesModalOpen(false)}
      />

      <WebPlayerDrawer
        isOpen={webPlayerOpen}
        profile={profile}
        tracks={MUSIC_TRACKS}
        activeTrack={activeTrack}
        isPlaying={isPlaying}
        progressSec={progressSec}
        volume={volume}
        eqBands={eqBands}
        visualizerBars={visualizerBars}
        onClose={() => setWebPlayerOpen(false)}
        onSelectTrack={handleSelectTrack}
        onTogglePlay={handleTogglePlay}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        onShuffleTrack={handleShuffleTrack}
        onSeek={(sec) => setProgressSec(sec)}
        onVolumeChange={handleVolumeChange}
        onEqChange={handleEqChange}
      />

      <SupportDrawer
        isOpen={supportDrawerOpen}
        profile={profile}
        onClose={() => setSupportDrawerOpen(false)}
        onOpenReleases={() => setReleasesModalOpen(true)}
      />
    </div>
  );
}
