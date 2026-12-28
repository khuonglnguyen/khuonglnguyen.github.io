export interface Release {
  version: string;
  date: string;
  size: string;
  url: string;
}

/** Turns a GitHub "latest release" response into what the page shows, or null if it has no usable asset. */
export function parseRelease(data: any, repo: string, ext: string): Release | null {
  const asset = data?.assets?.find((a: any) => typeof a?.name === 'string' && a.name.endsWith(ext));
  const url = asset?.browser_download_url;
  if (typeof url !== 'string' || !url.startsWith(`https://github.com/${repo}/releases/download/`)) return null;
  return {
    version: String(data.tag_name).replace(/^v/, ''),
    date: new Date(data.published_at).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Ho_Chi_Minh',
    }),
    size: `${(asset.size / 1e6).toFixed(1)} MB`,
    url,
  };
}

/**
 * The latest release's asset for each extension, in the same order; null for each one it lacks.
 * Never throws: callers fall back to the releases page when GitHub cannot be reached.
 */
export async function latestRelease(repo: string, exts: string[], token?: string): Promise<(Release | null)[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github+json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(8000),
    });
    const data = res.ok ? await res.json() : null;
    return exts.map((ext) => parseRelease(data, repo, ext));
  } catch {
    return exts.map(() => null);
  }
}
