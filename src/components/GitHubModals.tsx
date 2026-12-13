import React, { useState } from 'react';
import {
  X,
  Github,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Download,
  ExternalLink,
  Copy,
  Check,
  Tag,
} from 'lucide-react';
import { AppDataProfile } from '../data/appData';
import { fetchGitHubAppData, formatBytes, resetSavedProfile } from '../lib/githubApi';

interface RepoSyncModalProps {
  isOpen: boolean;
  profile: AppDataProfile;
  onClose: () => void;
  onSynced: (newProfile: AppDataProfile) => void;
}

const SAMPLE_REPOS = [
  { label: 'VertX (Official Repo)', repo: 'primearijit/VertX' },
  { label: 'InnerTune (Android FOSS Music)', repo: 'z-huang/InnerTune' },
  { label: 'Spotube (Cross-Platform Music)', repo: 'KRTirtho/spotube' },
];

export function RepoSyncModal({ isOpen, profile, onClose, onSynced }: RepoSyncModalProps) {
  const [repoInput, setRepoInput] = useState(profile.repoFullName || 'primearijit/VertX');
  const [customAppName, setCustomAppName] = useState(profile.appName || 'VertX');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const synced = await fetchGitHubAppData(repoInput, {
        appName: customAppName || undefined,
      });
      onSynced(synced);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch GitHub repository data.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    const restored = resetSavedProfile();
    onSynced(restored);
    setRepoInput('');
    setCustomAppName('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="repo-sync-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#11101C] border border-white/12 text-zinc-100 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Github className="w-5 h-5 text-[#22D3EE]" />
            <h2 id="repo-sync-title" className="font-display font-bold text-lg text-white">
              Sync Your GitHub Music App
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-sm text-zinc-400 leading-relaxed">
            Enter your public GitHub repository to automatically load real latest version tags,
            stars, total downloads across all release assets, contributors for credits, and direct
            binary downloads.
          </p>

          <div>
            <label htmlFor="github-repo-input" className="block text-xs font-semibold text-zinc-300 mb-2">
              GitHub Repository (owner/repo or URL)
            </label>
            <input
              id="github-repo-input"
              type="text"
              required
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="e.g. primearijit/VertX"
              className="w-full rounded-xl bg-[#090810] border border-white/15 px-4 py-3 text-sm font-mono text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#22D3EE]"
            />
          </div>

          <div>
            <label htmlFor="custom-app-name" className="block text-xs font-semibold text-zinc-300 mb-2">
              Display App Name (optional)
            </label>
            <input
              id="custom-app-name"
              type="text"
              value={customAppName}
              onChange={(e) => setCustomAppName(e.target.value)}
              placeholder="Defaults to repository name"
              className="w-full rounded-xl bg-[#090810] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#22D3EE]"
            />
          </div>

          {/* Quick-fill real FOSS music repos */}
          <div>
            <div className="text-xs text-zinc-500 mb-2">Or test live GitHub API with an open-source music app:</div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_REPOS.map((sample) => (
                <button
                  key={sample.repo}
                  type="button"
                  onClick={() => setRepoInput(sample.repo)}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs text-zinc-300 transition-colors cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl bg-red-500/12 border border-red-500/30 p-3.5 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {profile.isLiveGitHub && (
            <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2.5 text-xs text-emerald-200">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Synced with <strong className="font-mono">{profile.repoFullName}</strong>
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white underline underline-offset-2 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !repoInput.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3EE] hover:bg-[#38BDF8] disabled:opacity-50 text-[#090810] font-semibold text-sm transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Fetching GitHub Data…</span>
                </>
              ) : (
                <span>Fetch Live Repository</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ReleasesModalProps {
  isOpen: boolean;
  profile: AppDataProfile;
  onClose: () => void;
}

export function ReleasesModal({ isOpen, profile, onClose }: ReleasesModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyHash = (id: string, hash: string) => {
    void navigator.clipboard?.writeText(hash);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleAssetClick = (name: string, url: string) => {
    if (url.startsWith('#')) {
      setDownloadNotice(
        `Demo build "${name}" selected. Sync your real GitHub repository to enable direct GitHub Release binary downloads.`
      );
      return;
    }
    window.location.href = url;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="releases-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#11101C] border border-white/12 text-zinc-100 shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 shrink-0">
          <div>
            <h2 id="releases-modal-title" className="font-display font-bold text-xl text-white">
              {profile.appName} Releases &amp; Downloads
            </h2>
            <p className="text-xs font-mono text-zinc-400 mt-0.5 tabular-nums">
              {profile.repoFullName} · {profile.totalDownloads.toLocaleString()} total downloads
              across {profile.releases.length} releases
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close releases modal"
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {downloadNotice && (
            <div className="rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/35 px-4 py-3 text-xs text-zinc-200 flex items-center justify-between gap-3">
              <span>{downloadNotice}</span>
              <button
                type="button"
                onClick={() => setDownloadNotice(null)}
                className="text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {profile.releases.map((rel, idx) => (
            <div
              key={rel.id}
              className="rounded-2xl bg-[#090810] border border-white/10 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono font-bold text-sm text-[#22D3EE]">
                      <Tag className="w-3.5 h-3.5" />
                      {rel.tag}
                    </span>
                    {idx === 0 && (
                      <span className="text-[11px] font-mono text-emerald-400">· Latest</span>
                    )}
                    <span className="text-xs font-mono text-zinc-500 tabular-nums">
                      · {rel.publishedAt}
                    </span>
                  </div>
                  <h3 className="font-semibold text-base text-white mt-1">{rel.name}</h3>
                </div>

                <div className="text-right">
                  <div className="font-mono text-sm font-semibold text-white tabular-nums">
                    {rel.totalDownloads.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-zinc-500">downloads</div>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 whitespace-pre-line">
                {rel.body}
              </p>

              {/* Binary Assets */}
              {rel.assets.length > 0 && (
                <div className="space-y-2 pt-1">
                  {rel.assets.map((asset) => (
                    <div
                      key={asset.name}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-xs text-zinc-200 truncate">{asset.name}</div>
                        <div className="text-[11px] font-mono text-zinc-500 tabular-nums">
                          {formatBytes(asset.size)} · {asset.downloadCount.toLocaleString()} downloads
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAssetClick(asset.name, asset.downloadUrl)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#22D3EE] hover:bg-[#38BDF8] text-[#090810] text-xs font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/8 text-[11px] font-mono text-zinc-500">
                <button
                  type="button"
                  onClick={() => copyHash(rel.id, rel.sha256)}
                  className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {copiedId === rel.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">SHA-256 Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>SHA-256: {rel.sha256.slice(0, 18)}…</span>
                    </>
                  )}
                </button>

                <a
                  href={rel.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                >
                  <span>GitHub Tag</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
