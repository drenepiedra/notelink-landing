#!/usr/bin/env bash
# Rebuilds js/engine.js: the calculation engine of the Flutter app, compiled to
# JavaScript so the note on the landing gives the same answers as the app.
#
#   scripts/build-engine.sh ../notelink-migration-flutter
#
# Needs the Dart SDK (it comes with Flutter).
set -euo pipefail

app="$(cd "${1:-../notelink-migration-flutter}" && pwd)"
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cp -R "$app/lib/core" "$work/core"
cp "$root/scripts/engine/engine.dart" "$work/engine.dart"
printf 'name: notelink_engine\nenvironment:\n  sdk: ^3.5.0\n' > "$work/pubspec.yaml"

cd "$work"
dart pub get --offline
dart compile js -O2 --no-source-maps -o engine.js engine.dart
cp engine.js "$root/js/engine.js"
