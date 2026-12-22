#!/bin/sh
# Teste relais/worker.js avec un faux environnement Cloudflare : tests/relais.sh
cd "$(dirname "$0")" && T=$(mktemp) && { cat relais-stub.js; sed 's/^export default /const W=/;s/^export class/class/' ../relais/worker.js; cat relais-cas.js; } > "$T" && /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc "$T"; rm -f "$T"
