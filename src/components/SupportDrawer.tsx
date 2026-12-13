import React, { useEffect, useState } from 'react';
import {
  X,
  Headphones,
  ArrowUpRight,
  Github,
  Check,
  Copy,
  Sparkles,
  ShieldCheck,
  Smartphone,
  MessageSquareHeart,
} from 'lucide-react';
import { AppDataProfile } from '../data/appData';

interface SupportDrawerProps {
  isOpen: boolean;
  profile: AppDataProfile;
  onClose: () => void;
  onOpenReleases: () => void;
}

const TOPICS = ['Bug Report', 'Install Help', 'Feature Idea', 'General Question'] as const;
type SupportTopic = (typeof TOPICS)[number];

export function SupportDrawer({
  isOpen,
  profile,
  onClose,
  onOpenReleases,
}: SupportDrawerProps) {
  const [topic, setTopic] = useState<SupportTopic>('Bug Report');
  const [device, setDevice] = useState('');
  const [message, setMessage] = useState('');
  const [copiedNote, setCopiedNote] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedMessage = [
    `[VertX Support · ${topic}]`,
    `App Version: ${profile.version}`,
    device.trim() ? `Device: ${device.trim()}` : null,
    message.trim() ? `\n${message.trim()}` : '\nHi VertX team, I need help with...',
  ]
    .filter(Boolean)
    .join('\n');

  const githubIssueUrl = `${profile.githubUrl}/issues/new?title=${encodeURIComponent(
    `[${topic}] ${message.trim().slice(0, 60) || 'Support request'}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopyMessage = () => {
    void navigator.clipboard?.writeText(formattedMessage);
    setCopiedNote(true);
    window.setTimeout(() => setCopiedNote(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-white dark:bg-[#0C0B15] border-l border-zinc-200 dark:border-white/12 text-[#090810] dark:text-zinc-100 shadow-2xl flex flex-col overflow-hidden transition-colors duration-200">
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-zinc-200 dark:border-white/10 shrink-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 w-48 h-48 rounded-full opacity-20 dark:opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #22C55E 0%, #22D3EE 60%, transparent 100%)',
            }}
          />
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/35 flex items-center justify-center text-[#16A34A] dark:text-[#4ADE80] shrink-0 shadow-[0_0_18px_rgba(34,197,94,0.22)]">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="support-drawer-title"
                  className="font-display font-bold text-lg text-[#090810] dark:text-white leading-tight"
                >
                  {profile.appName} Support
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Direct help from the makers — no bots, no ticket queues.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customer support panel"
              className="w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center text-zinc-500 hover:text-[#090810] dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Warm Welcome Note */}
          <div className="rounded-2xl bg-gradient-to-br from-[#22D3EE]/12 via-[#F7F6FB] to-[#22C55E]/10 dark:from-[#22D3EE]/12 dark:via-white/[0.03] dark:to-[#22C55E]/10 border border-zinc-200 dark:border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#22D3EE] mb-1.5">
              <MessageSquareHeart className="w-3.5 h-3.5" />
              <span>Always Here For Listeners</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              Whether something isn&apos;t playing smoothly, you&apos;re choosing a build for an
              older phone, or you have an idea that would make {profile.appName} better — reach out
              directly and we&apos;ll help you get the music flowing again.
            </p>
          </div>

          {/* Direct Community & Creator Channels */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-widest text-zinc-500">
              Direct Channels
            </div>

            {/* Telegram Channel */}
            <a
              href="https://t.me/vertxmusic"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl bg-[#F7F6FB] hover:bg-[#22D3EE]/10 dark:bg-white/[0.03] dark:hover:bg-[#22D3EE]/10 border border-zinc-200 dark:border-white/10 hover:border-[#22D3EE]/60 p-4 transition-all duration-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/35 flex items-center justify-center text-[#0E7490] dark:text-[#22D3EE] shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-[#090810] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-[#67E8F9] transition-colors">
                    Telegram Channel
                  </span>
                  <span className="text-[11px] font-mono text-[#0E7490] dark:text-[#22D3EE]">
                    @vertxmusic
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  Fastest updates, APK drops, troubleshooting &amp; community support.
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#0E7490] dark:text-zinc-500 dark:group-hover:text-[#22D3EE] shrink-0 transition-colors" />
            </a>

            {/* Instagram Handle */}
            <a
              href="https://instagram.com/primearijit"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl bg-[#F7F6FB] hover:bg-[#FF2E93]/10 dark:bg-white/[0.03] dark:hover:bg-[#FF2E93]/10 border border-zinc-200 dark:border-white/10 hover:border-[#FF2E93]/60 p-4 transition-all duration-200 hover:shadow-[0_0_24px_rgba(255,46,147,0.18)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FF2E93]/15 border border-[#FF2E93]/35 flex items-center justify-center text-[#E11D74] dark:text-[#FF5CB3] shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-[#090810] dark:text-white group-hover:text-[#E11D74] dark:group-hover:text-[#FF7AC0] transition-colors">
                    Instagram
                  </span>
                  <span className="text-[11px] font-mono text-[#E11D74] dark:text-[#FF5CB3]">
                    @primearijit
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  DM the creator directly for feedback, shoutouts, or collaborations.
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#E11D74] dark:text-zinc-500 dark:group-hover:text-[#FF5CB3] shrink-0 transition-colors" />
            </a>

            {/* GitHub Issues */}
            <a
              href={`${profile.githubUrl}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl bg-[#F7F6FB] hover:bg-zinc-200/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.07] border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 p-4 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-200/70 dark:bg-white/8 border border-zinc-300/70 dark:border-white/12 flex items-center justify-center text-[#090810] dark:text-zinc-200 shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-[#090810] dark:text-white">
                    GitHub Issues
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    {profile.repoFullName}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  Track open bugs, submit crash logs, or request new features.
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#090810] dark:text-zinc-500 dark:group-hover:text-white shrink-0 transition-colors" />
            </a>
          </div>

          {/* Instant Self-Help Cards */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-widest text-zinc-500">
              Quick Fixes
            </div>
            <div className="rounded-2xl bg-[#F7F6FB] dark:bg-[#090810] border border-zinc-200 dark:border-white/10 divide-y divide-zinc-200 dark:divide-white/8">
              <div className="p-3.5 flex items-start gap-3">
                <Smartphone className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <strong className="text-[#090810] dark:text-zinc-200 font-semibold">
                    Running on an older phone?
                  </strong>{' '}
                  Grab the lightweight{' '}
                  <span className="text-[#090810] dark:text-zinc-200">VertX Lite</span> build for
                  smoother performance.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenReleases();
                    }}
                    className="text-[#0E7490] dark:text-[#22D3EE] hover:underline underline-offset-2 font-medium cursor-pointer"
                  >
                    Open Releases →
                  </button>
                </div>
              </div>
              <div className="p-3.5 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#4ADE80] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <strong className="text-[#090810] dark:text-zinc-200 font-semibold">
                    Android install prompt?
                  </strong>{' '}
                  Enable &ldquo;Install unknown apps&rdquo; for your browser. Every APK is open
                  source and SHA-256 verifiable.
                </div>
              </div>
              <div className="p-3.5 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#0E7490] dark:text-[#22D3EE] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <strong className="text-[#090810] dark:text-zinc-200 font-semibold">
                    Latest stable release:
                  </strong>{' '}
                  Make sure you&apos;re on{' '}
                  <span className="font-mono text-[#090810] dark:text-zinc-200">
                    {profile.version}
                  </span>{' '}
                  for the newest fixes and audio engine improvements.
                </div>
              </div>
            </div>
          </div>

          {/* Quick Support Message Builder */}
          <div className="rounded-2xl bg-[#F7F6FB] dark:bg-[#090810] border border-zinc-200 dark:border-white/10 p-4 space-y-3.5">
            <div>
              <div className="text-sm font-semibold text-[#090810] dark:text-white">
                Draft a Quick Support Note
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                Auto-includes your VertX version so we can help faster on Telegram, Instagram, or
                GitHub.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    topic === item
                      ? 'bg-[#090810] text-white dark:bg-[#22D3EE] dark:text-[#090810]'
                      : 'bg-white border border-zinc-200 text-zinc-600 hover:text-[#090810] dark:border-transparent dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              placeholder="Your phone & Android version (optional)"
              className="w-full rounded-xl bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 px-3.5 py-2 text-xs text-[#090810] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22D3EE]"
            />

            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what happened or what you'd love to see next..."
              className="w-full rounded-xl bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 px-3.5 py-2.5 text-xs text-[#090810] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22D3EE] resize-none"
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-200/80 hover:bg-zinc-300/80 dark:bg-white/8 dark:hover:bg-white/14 text-xs font-semibold text-[#090810] dark:text-white transition-colors cursor-pointer"
              >
                {copiedNote ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[#4ADE80]" />
                    <span className="text-emerald-700 dark:text-[#4ADE80]">Copied for DM</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>

              <a
                href={githubIssueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090810] hover:bg-[#191726] text-white dark:bg-[#22C55E] dark:hover:bg-[#4ADE80] dark:text-[#090810] text-xs font-semibold transition-colors"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#090810]/80 text-[11px] text-zinc-500 flex items-center justify-between shrink-0">
          <span>Independent FOSS Music Player</span>
          <a
            href="https://instagram.com/primearijit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-700 hover:text-[#0E7490] dark:text-zinc-300 dark:hover:text-[#22D3EE] font-mono transition-colors"
          >
            @primearijit
          </a>
        </div>
      </div>
    </div>
  );
}
