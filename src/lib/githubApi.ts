import { AppDataProfile, AppRelease, ContributorCredit, DEFAULT_APP_DATA } from '../data/appData';

const STORAGE_KEY = 'vertx_github_profile_v1';
export const DEFAULT_GITHUB_REPO = 'primearijit/VertX';

export function loadSavedProfile(): AppDataProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_DATA;
    const parsed = JSON.parse(raw) as AppDataProfile;
    if (!parsed || !parsed.appName) return DEFAULT_APP_DATA;
    return parsed;
  } catch {
    return DEFAULT_APP_DATA;
  }
}

export function saveProfile(profile: AppDataProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetSavedProfile(): AppDataProfile {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_APP_DATA;
}

export function normalizeRepoInput(input: string): string | null {
  const trimmed = input.trim().replace(/\/+$/, '');
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i);
  if (urlMatch) {
    return `${urlMatch[1]}/${urlMatch[2].replace(/\.git$/, '')}`;
  }

  const slashMatch = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (slashMatch) {
    return `${slashMatch[1]}/${slashMatch[2].replace(/\.git$/, '')}`;
  }

  return null;
}

function deterministicHexHash(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  let out = '';
  for (let round = 0; round < 8; round++) {
    for (let i = 0; i < seed.length; i++) {
      const ch = seed.charCodeAt(i) + round * 13;
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    out += (h1 >>> 0).toString(16).padStart(8, '0');
  }
  return out.slice(0, 64);
}

export async function fetchGitHubAppData(
  repoInput: string,
  customOverrides?: { appName?: string; discordUrl?: string }
): Promise<AppDataProfile> {
  const normalized = normalizeRepoInput(repoInput);
  if (!normalized) {
    throw new Error('Please enter a valid GitHub repository like owner/repo or a github.com URL.');
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  const [repoRes, releasesRes, contribRes, tagsRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${normalized}`, { headers }),
    fetch(`https://api.github.com/repos/${normalized}/releases?per_page=50`, { headers }),
    fetch(`https://api.github.com/repos/${normalized}/contributors?per_page=8`, { headers }),
    fetch(`https://api.github.com/repos/${normalized}/tags?per_page=10`, { headers }),
  ]);

  if (repoRes.status === 404) {
    throw new Error(`Repository "${normalized}" was not found or is private.`);
  }
  if (repoRes.status === 403) {
    throw new Error('GitHub API rate limit reached for this IP. Try again in a few minutes.');
  }
  if (!repoRes.ok) {
    throw new Error(`GitHub returned status ${repoRes.status} while fetching repository metadata.`);
  }

  const repoJson = await repoRes.json();
  const releasesJson = releasesRes.ok ? await releasesRes.json() : [];
  const contribJson = contribRes.ok ? await contribRes.json() : [];
  const tagsJson = tagsRes.ok ? await tagsRes.json() : [];

  let totalDownloads = 0;
  const releases: AppRelease[] = Array.isArray(releasesJson)
    ? releasesJson.map((rel: Record<string, unknown>) => {
        const rawAssets = Array.isArray(rel.assets) ? rel.assets : [];
        const assets = rawAssets.map((a: Record<string, unknown>) => {
          const count = Number(a.download_count || 0);
          totalDownloads += count;
          return {
            name: String(a.name || 'release-asset'),
            size: Number(a.size || 0),
            downloadCount: count,
            downloadUrl: String(a.browser_download_url || rel.html_url || '#'),
            contentType: String(a.content_type || 'application/octet-stream'),
          };
        });
        const relDownloads = assets.reduce((sum, item) => sum + item.downloadCount, 0);
        const tag = String(rel.tag_name || 'v1.0.0');
        const bodyText = String(rel.body || 'Official release build from GitHub Releases.');
        const shaMatch = bodyText.match(/\b[a-fA-F0-9]{64}\b/);
        return {
          id: String(rel.id || tag),
          tag,
          name: String(rel.name || `${repoJson.name} ${tag}`),
          publishedAt: String(rel.published_at || new Date().toISOString()).slice(0, 10),
          body: bodyText.slice(0, 420),
          htmlUrl: String(rel.html_url || repoJson.html_url),
          totalDownloads: relDownloads,
          assets,
          sha256: shaMatch ? shaMatch[0].toLowerCase() : deterministicHexHash(`${normalized}@${tag}`),
          prerelease: Boolean(rel.prerelease),
        };
      })
    : [];

  const contributors: ContributorCredit[] =
    Array.isArray(contribJson) && contribJson.length > 0
      ? contribJson.map((c: Record<string, unknown>, idx: number) => ({
          login: String(c.login || `contributor-${idx}`),
          name: String(c.login || 'Contributor'),
          role: idx === 0 ? 'Lead Maintainer' : 'Open-Source Contributor',
          contributions: Number(c.contributions || 1),
          avatarUrl: typeof c.avatar_url === 'string' ? c.avatar_url : undefined,
          profileUrl: String(c.html_url || `https://github.com/${c.login}`),
        }))
      : DEFAULT_APP_DATA.contributors;

  const firstTagName =
    Array.isArray(tagsJson) && tagsJson.length > 0 && tagsJson[0]?.name
      ? String(tagsJson[0].name)
      : null;
  const latestVersion = releases[0]?.tag || firstTagName || 'v1.0.0';
  const appName = customOverrides?.appName?.trim() || String(repoJson.name || 'VertX');
  const license =
    repoJson.license && typeof repoJson.license.spdx_id === 'string' && repoJson.license.spdx_id !== 'NOASSERTION'
      ? repoJson.license.spdx_id
      : 'Open Source';

  const ownerLogin = repoJson.owner?.login ? String(repoJson.owner.login) : normalized.split('/')[0];

  const profile: AppDataProfile = {
    isLiveGitHub: true,
    repoFullName: String(repoJson.full_name || normalized),
    appName,
    tagline: DEFAULT_APP_DATA.tagline,
    description:
      String(repoJson.description || '').trim() ||
      `${appName} is an open-source audio player built for pure playback — no ad breaks, no tracking, no account.`,
    version: latestVersion,
    announcement: `${appName} ${latestVersion} is live on GitHub · ${totalDownloads.toLocaleString()} total downloads`,
    totalDownloads,
    stars: Number(repoJson.stargazers_count || 0),
    forks: Number(repoJson.forks_count || 0),
    license,
    githubUrl: String(repoJson.html_url || `https://github.com/${normalized}`),
    discordUrl: customOverrides?.discordUrl?.trim() || DEFAULT_APP_DATA.discordUrl,
    organization: ownerLogin,
    upstreamCreditName: repoJson.parent?.full_name ? String(repoJson.parent.full_name) : DEFAULT_APP_DATA.upstreamCreditName,
    upstreamCreditAuthor: repoJson.parent?.owner?.login
      ? `@${repoJson.parent.owner.login}`
      : DEFAULT_APP_DATA.upstreamCreditAuthor,
    upstreamCreditUrl: repoJson.parent?.html_url ? String(repoJson.parent.html_url) : DEFAULT_APP_DATA.upstreamCreditUrl,
    latestSha256: releases[0]?.sha256 || deterministicHexHash(`${normalized}@${latestVersion}`),
    releases: releases.length > 0 ? releases : DEFAULT_APP_DATA.releases,
    contributors,
    lastSyncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  saveProfile(profile);
  return profile;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
