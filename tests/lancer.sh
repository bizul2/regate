#!/bin/sh
# Fait tourner un test sans écran avec le moteur JavaScript de macOS : tests/lancer.sh [regles.js]
cd "$(dirname "$0")" && T=$(mktemp) && python3 build.py "${2:-../index.html}" "$T" "${1:-regles.js}" && /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc "$T"; rm -f "$T"
