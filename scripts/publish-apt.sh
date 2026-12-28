#!/usr/bin/env bash
# Adds a .deb to the APT repository in public/apt and signs it. Nothing is pushed.
#   scripts/publish-apt.sh path/to/package.deb
# Needs apt-utils, gpg, curl, and CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to read the key from R2.
set -euo pipefail

deb=$(realpath "${1:?Usage: $0 package.deb}")
cd "$(dirname "$0")/../public/apt"
name=$(dpkg-deb -f "$deb" Package)
version=$(dpkg-deb -f "$deb" Version)
[ "$(dpkg-deb -f "$deb" Architecture)" = amd64 ] || { echo 'Only amd64 packages are supported' >&2; exit 1; }

# The private key stays in memory and is removed on exit.
umask 077
GNUPGHOME=$(mktemp -d /dev/shm/apt-key.XXXXXX)
export GNUPGHOME
trap 'gpgconf --kill all; rm -rf "$GNUPGHOME"' EXIT
curl -fsS -H @<(printf 'Authorization: Bearer %s' "$CLOUDFLARE_API_TOKEN") \
  "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/r2/buckets/signing-keys/objects/khuonglnguyen.github.io/apt-signing-key.asc" |
  gpg --batch --quiet --import
# Installed machines trust only key.asc, so never sign with any other key.
fingerprint() { awk -F: '/^fpr/ { print $10; exit }'; }
key=$(gpg --batch --with-colons -K | fingerprint)
[ "$key" = "$(gpg --batch --with-colons --show-keys key.asc | fingerprint)" ] || { echo 'The key in R2 does not match key.asc' >&2; exit 1; }
umask 022

# One version per package.
mkdir -p pool
for old in pool/"$name"_*.deb; do
  [ -e "$old" ] || continue
  dpkg --compare-versions "$version" ge "$(dpkg-deb -f "$old" Version)" || { echo "$old is newer than $version" >&2; exit 1; }
  rm "$old"
done
install -m 644 "$deb" "pool/${name}_${version}_amd64.deb"

index=dists/stable/main/binary-amd64
mkdir -p "$index/by-hash/SHA256"
apt-ftparchive packages pool > "$index/Packages"
gzip -9nkf "$index/Packages"
# Old by-hash files stay: a cached InRelease may still point to them. apt looks under the strongest
# hash in Release, so Release lists SHA256 only.
for file in "$index"/Packages "$index"/Packages.gz; do
  cp "$file" "$index/by-hash/SHA256/$(sha256sum "$file" | cut -d' ' -f1)"
done

rm -f dists/stable/{Release,Release.gpg,InRelease}
release=$(apt-ftparchive \
  -o APT::FTPArchive::Release::Origin=khuonglnguyen.github.io \
  -o APT::FTPArchive::Release::Label=khuonglnguyen.github.io \
  -o APT::FTPArchive::Release::Suite=stable \
  -o APT::FTPArchive::Release::Codename=stable \
  -o APT::FTPArchive::Release::Architectures=amd64 \
  -o APT::FTPArchive::Release::Components=main \
  -o APT::FTPArchive::Release::Acquire-By-Hash=yes \
  -o APT::FTPArchive::MD5=false -o APT::FTPArchive::SHA1=false -o APT::FTPArchive::SHA512=false \
  release dists/stable | grep -v '/by-hash/')
echo "$release" > dists/stable/Release
gpg --batch --yes -u "$key" --clearsign -o dists/stable/InRelease dists/stable/Release
gpg --batch --yes -u "$key" --armor --detach-sign -o dists/stable/Release.gpg dists/stable/Release

echo "$name $version is ready in public/apt. Commit and push to publish it."
