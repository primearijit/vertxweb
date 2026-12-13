import React, { useState } from 'react';
import {
  BookOpen,
  HeartHandshake,
  Shield,
  HardDrive,
  Network,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  ArrowUpRight,
  Github,
} from 'lucide-react';
import { AppDataProfile, FAQ_ITEMS } from '../data/appData';
import { VertXLogoMark } from './BrandMarks';

interface OriginSecurityFaqSectionProps {
  profile: AppDataProfile;
  onOpenRepoModal: () => void;
  onOpenReleases: () => void;
}

export function OriginSecurityFaqSection({
  profile,
  onOpenRepoModal,
  onOpenReleases,
}: OriginSecurityFaqSectionProps) {
  const [copiedSha, setCopiedSha] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopySha = () => {
    void navigator.clipboard?.writeText(profile.latestSha256);
    setCopiedSha(true);
    window.setTimeout(() => setCopiedSha(false), 1800);
  };

  return (
    <>
      {/* Our Origin & Credits Section (matches Screenshots 6 & 7 top) */}
      <section
        id="origin"
        className="bg-[#F7F6FB] dark:bg-[#111019] text-[#090810] dark:text-zinc-100 py-24 lg:py-32 transition-colors duration-200"
      >
        <div className="max-w-[960px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-4">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Our Origin</span>
          </div>

          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.02] text-[clamp(2.5rem,4.5vw,3.75rem)] text-[#090810] dark:text-white max-w-2xl mb-4">
            It started with a night that wouldn&apos;t let the music play.
          </h2>
          <p className="text-base italic text-zinc-600 dark:text-zinc-400 max-w-2xl mb-12">
            Born from a simple belief: music should bring people together, never pull them out of
            the moment.
          </p>

          {/* Editorial Story Column */}
          <div className="max-w-[660px] mx-auto space-y-6">
            <p className="text-base sm:text-lg leading-[1.7] font-medium text-[#090810] dark:text-zinc-100">
              VertX began with a group of friends, a late-night gathering, and a playlist that was
              supposed to keep the energy alive. The room was full of laughter, conversations, and
              good music. But just as the moment found its rhythm, the music stopped. An ad. Then
              another. And another. What should have been a seamless night of music became a
              constant interruption.
            </p>

            <p className="text-sm sm:text-base leading-[1.75] text-zinc-600 dark:text-zinc-400">
              It wasn&apos;t just frustrating. It made us question why something as simple as
              listening to music had become so complicated.
            </p>

            {/* Clean Editorial Quote Surface (whitespace + hairline border, no thick left accent stripe) */}
            <blockquote className="rounded-2xl bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 p-6 sm:p-7">
              <p className="font-display font-bold text-lg sm:text-xl leading-snug text-[#090810] dark:text-white">
                &ldquo;We had the songs, the people, and the memories. All we wanted was to enjoy
                the music without interruptions — and somehow, that felt like too much to
                ask.&rdquo;
              </p>
            </blockquote>

            <p className="text-sm sm:text-base leading-[1.75] text-zinc-600 dark:text-zinc-400">
              That night sparked a bigger conversation. We wanted more than an ad-free listening
              experience. We wanted to share music with friends even when life put miles between us.
              We wanted everyone on the same track, experiencing the same moment, no matter where
              they were.
            </p>

            <p className="text-sm sm:text-base leading-[1.75] text-zinc-600 dark:text-zinc-400">
              But the experience we imagined wasn&apos;t easy to find. So instead of waiting for
              someone else to build it, we decided to start building it ourselves.
            </p>

            <p className="text-sm sm:text-base leading-[1.75] text-zinc-600 dark:text-zinc-400">
              What began as an idea between friends gradually became VertX — an independent music
              experience shaped around freedom, connection, and the belief that music deserves to
              be enjoyed on your terms.
            </p>

            <p className="text-sm sm:text-base leading-[1.75] text-zinc-600 dark:text-zinc-400">
              Today, VertX is more than a music player. It&apos;s our attempt to bring back what
              listening to music should feel like: uninterrupted, personal, and better when shared.
            </p>

            <p className="text-base sm:text-lg leading-[1.6] font-bold text-[#090810] dark:text-white pt-1">
              Because great music deserves your attention — not interruptions.
            </p>
          </div>

          {/* Credits & Contributors */}
          <div id="credits" className="mt-16 pt-12 border-t border-zinc-200/80 dark:border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-2">
                  Credits &amp; Contributors
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#090810] dark:text-white">
                  Built by the open-source community
                </h3>
              </div>
              <a
                href="https://beatwave.de5.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] dark:text-[#22D3EE] hover:underline underline-offset-4 sm:whitespace-nowrap"
              >
                <span>View Credit for Website &amp; App Core</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Special Thanks Upstream Attribution Card */}
            <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#22D3EE]/12 border border-[#22D3EE]/30 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5 text-[#0E7490] dark:text-[#22D3EE]" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-base text-[#090810] dark:text-white mb-1">
                  Special Thanks to BeatWave repo
                </h4>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {profile.appName} stands proudly on the shoulders of the open-source community.
                  Our production architecture builds on the clean FOSS baseline created by{' '}
                  <a
                    href="https://github.com/vortexapps67"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0E7490] dark:text-[#22D3EE] hover:underline underline-offset-2"
                  >
                    @vortexapps67
                  </a>
                  . We owe the original maintainers immense gratitude for keeping audio tooling open
                  and accessible.
                </p>
              </div>
            </div>

            {/* Contributor Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {profile.contributors.slice(0, 8).map((person) => (
                <a
                  key={person.login}
                  href={person.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 p-4 flex items-center gap-3.5 hover:border-[#22D3EE]/60 transition-colors"
                >
                  {person.avatarUrl ? (
                    <img
                      src={person.avatarUrl}
                      alt={person.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-zinc-200 dark:border-white/10"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#090810] dark:bg-[#22D3EE]/20 text-white dark:text-[#67E8F9] font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {person.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#090810] dark:text-white truncate group-hover:text-[#0E7490] dark:group-hover:text-[#22D3EE] transition-colors">
                      {person.name}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {person.role}
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1 tabular-nums">
                      {person.contributions.toLocaleString()} commits
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & Verification Section */}
      <section
        id="security"
        className="bg-white dark:bg-[#090810] text-[#090810] dark:text-zinc-100 border-y border-zinc-200/80 dark:border-white/8 py-24 lg:py-32 transition-colors duration-200"
      >
        <div className="max-w-[960px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-4">
            <Shield className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Transparency</span>
          </div>

          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.02] text-[clamp(2.5rem,4.5vw,3.75rem)] text-[#090810] dark:text-white max-w-md mb-4">
            Security &amp; verification
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-md mb-12">
            A clear view of how {profile.appName} respects your privacy and keeps every binary
            verifiable.
          </p>

          <div className="rounded-2xl bg-[#F7F6FB] dark:bg-[#11101C] border border-zinc-200 dark:border-white/10 p-6 sm:p-8 transition-colors duration-200">
            <h3 className="font-display font-bold text-lg text-[#090810] dark:text-white mb-1.5">
              Package Transparency Manifest
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-7">
              {profile.appName} enforces strict permission minimalism. Standalone binary
              distributions are verified locally against common mobile permission overreach.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/8 p-5 transition-colors duration-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#090810] dark:text-white mb-2">
                  <HardDrive className="w-4 h-4 text-[#0E7490] dark:text-[#22D3EE]" />
                  <span>Read Storage Bounds</span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Requested exclusively to locate, index, and play local audio folders. Zero cloud
                  offloading or background file scanning executed.
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/8 p-5 transition-colors duration-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#090810] dark:text-white mb-2">
                  <Network className="w-4 h-4 text-[#0E7490] dark:text-[#22D3EE]" />
                  <span>Zero Telemetry Hooks</span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Network access is restricted strictly to optional Live Sync rooms and release
                  checks. Listening habits remain entirely offline.
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/8 p-5 transition-colors duration-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#090810] dark:text-white mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Play Protect Cleared</span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Reproducible open-source builds adhere to standard Android sandboxing guidelines
                  with verifiable cryptographic signatures.
                </p>
              </div>
            </div>

            {/* SHA-256 Checksum Copy Row */}
            <div className="rounded-xl bg-white dark:bg-[#090810] border border-zinc-200 dark:border-white/10 px-4 py-3.5 flex items-center justify-between gap-4 transition-colors duration-200">
              <div className="min-w-0 font-mono text-xs text-zinc-600 dark:text-zinc-400 truncate">
                <span className="text-zinc-500 mr-2">SHA-256 Checksum ({profile.version}):</span>
                <span className="text-[#090810] dark:text-zinc-200">{profile.latestSha256}</span>
              </div>
              <button
                type="button"
                onClick={handleCopySha}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/8 dark:hover:bg-white/15 text-xs font-mono text-[#090810] dark:text-zinc-200 shrink-0 transition-colors cursor-pointer"
                aria-label="Copy SHA-256 checksum"
              >
                {copiedSha ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-[#F7F6FB] dark:bg-[#111019] text-[#090810] dark:text-zinc-100 py-24 transition-colors duration-200"
      >
        <div className="max-w-[820px] mx-auto px-6">
          <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0E7490] dark:text-[#22D3EE] mb-3">
            FAQ
          </div>
          <h2 className="font-display font-black tracking-[-0.03em] text-3xl sm:text-4xl text-[#090810] dark:text-white mb-10">
            Common questions
          </h2>

          <div className="divide-y divide-zinc-200 dark:divide-white/10 border-t border-b border-zinc-200 dark:border-white/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-semibold text-base text-[#090810] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-[#22D3EE] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0E7490] dark:text-[#22D3EE]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-white dark:bg-[#090810] text-zinc-600 dark:text-zinc-400 border-t border-zinc-200 dark:border-white/10 py-14 pb-24 sm:pb-20 transition-colors duration-200">
        <div className="max-w-[1160px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <VertXLogoMark className="w-8 h-8" />
            <div>
              <div className="font-display font-bold text-[#090810] dark:text-white text-base leading-none">
                {profile.appName}
              </div>
              <div className="text-xs text-zinc-500 mt-1">
                {profile.version} · {profile.license} Open Source · Maintained by{' '}
                {profile.organization}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={onOpenReleases}
              className="hover:text-[#090810] dark:hover:text-white transition-colors cursor-pointer"
            >
              Releases
            </button>
            <button
              type="button"
              onClick={onOpenRepoModal}
              className="hover:text-[#090810] dark:hover:text-white transition-colors cursor-pointer"
            >
              Sync GitHub Repo
            </button>
            <a
              href="#brand-assets"
              className="hover:text-[#090810] dark:hover:text-white transition-colors"
            >
              Logos &amp; Icons
            </a>
            <a
              href="#credits"
              className="hover:text-[#090810] dark:hover:text-white transition-colors"
            >
              Credits
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#090810] dark:text-zinc-200 hover:text-[#0E7490] dark:hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
