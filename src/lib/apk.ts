import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const folder = join(process.cwd(), 'public/downloads');

/** The one `<app>-macos-1.2.3.dmg` in public/downloads. Runs at build time only. */
export function hostedDmg(app: string) {
  const prefix = `${app}-macos-`;
  const found = readdirSync(folder).filter((file) => file.startsWith(prefix) && /^\d+\.\d+\.\d+\.dmg$/.test(file.slice(prefix.length)));
  if (found.length !== 1) throw new Error(`Expected one ${prefix}<version>.dmg in public/downloads, found ${found.length}`);
  const [file] = found;
  return { version: file.slice(prefix.length, -'.dmg'.length), file, size: statSync(join(folder, file)).size };
}

/** The one `<app>-1.2.3.apk` in public/downloads. Runs at build time only. */
export function hostedApk(app: string) {
  const found = readdirSync(folder).flatMap((file) => {
    const version = file.startsWith(`${app}-`) && file.slice(app.length + 1).match(/^(\d+)\.(\d{1,2})\.(\d{1,2})\.apk$/);
    return version ? [{ file, version }] : [];
  });
  if (found.length !== 1) throw new Error(`Expected one ${app}-<version>.apk in public/downloads, found ${found.length}`);
  const [{ file, version }] = found;
  const [major, minor, patch] = version.slice(1).map(Number);
  return {
    // The same formula as in the app's build.gradle.kts.
    versionCode: major * 10_000 + minor * 100 + patch,
    versionName: `${major}.${minor}.${patch}`,
    file,
    size: statSync(join(folder, file)).size,
  };
}
