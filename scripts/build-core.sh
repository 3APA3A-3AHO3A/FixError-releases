#!/usr/bin/env bash
# Сборка ядра Prizrak-Core из закреплённого тега с нашими правками.
# Запуск: scripts/build-core.sh <папка-результата>
# Нужны: git, Go 1.26+, для Android — NDK (переменная ANDROID_NDK_HOME
# или ANDROID_NDK_LATEST_HOME, как на раннерах GitHub).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
out="$(mkdir -p "${1:?папка результата}" && cd "$1" && pwd)"
# shellcheck disable=SC1091
source <(grep -E '^[A-Z_]+=' "$root/core/VERSION")

name="prizrak-core-${PRIZRAK_TAG}-fx${FIXERROR_REV}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

echo "== исходники $PRIZRAK_TAG"
git -c advice.detachedHead=false clone --quiet --depth 1 --branch "$PRIZRAK_TAG" \
  https://github.com/legiz-ru/Prizrak-Core "$work/src"
got="$(git -C "$work/src" rev-parse HEAD)"
if [ "$got" != "$PRIZRAK_COMMIT" ]; then
  echo "тег $PRIZRAK_TAG указывает на $got, а закреплён $PRIZRAK_COMMIT" >&2
  exit 1
fi

shopt -s nullglob
for p in "$root"/patches/*.patch; do
  echo "== правка $(basename "$p")"
  git -C "$work/src" apply --index "$p"
done

echo "== архив исходников"
rm -rf "$work/src/.git"
cp "$root/scripts/build-core.sh" "$root/core/VERSION" "$work/src/"
mkdir -p "$work/src/fixerror-patches"
for p in "$root"/patches/*.patch; do cp "$p" "$work/src/fixerror-patches/"; done
tar -C "$work" --sort=name --owner=0 --group=0 --numeric-owner --mtime='2000-01-01 00:00Z' \
  --transform "s,^src,${name}," -czf "$out/${name}-src.tar.gz" src

version="${PRIZRAK_TAG}-fx${FIXERROR_REV}"
ldflags="-X 'github.com/metacubex/mihomo/constant.Version=${version}' -w -s -buildid="
build() { # goos goarch выходной-файл
  echo "== сборка $1/$2"
  (cd "$work/src" && GOOS="$1" GOARCH="$2" go build -tags with_gvisor -trimpath \
    -ldflags "$ldflags" -o "$out/$3" .)
}

export GOTOOLCHAIN=local
CGO_ENABLED=0 build linux amd64 "prizrak-core-linux-amd64"
CGO_ENABLED=0 GOAMD64=v1 build windows amd64 "prizrak-core-windows-amd64.exe"
CGO_ENABLED=0 build windows arm64 "prizrak-core-windows-arm64.exe"

ndk="${ANDROID_NDK_HOME:-${ANDROID_NDK_LATEST_HOME:-}}"
if [ -n "$ndk" ]; then
  # API 24 (Android 7): тот же минимум, что у приложения.
  bin="$ndk/toolchains/llvm/prebuilt/linux-x86_64/bin"
  CGO_ENABLED=1 CC="$bin/aarch64-linux-android24-clang" build android arm64 "prizrak-core-android-arm64"
  CGO_ENABLED=1 CC="$bin/armv7a-linux-androideabi24-clang" GOARM=7 build android arm "prizrak-core-android-armv7"
  CGO_ENABLED=1 CC="$bin/x86_64-linux-android24-clang" build android amd64 "prizrak-core-android-x86_64"
else
  echo "NDK не найден: Android-сборки пропущены" >&2
fi

(cd "$out" && sha256sum -- * > SHA256SUMS)
echo "== готово: $out"
ls -l "$out"
