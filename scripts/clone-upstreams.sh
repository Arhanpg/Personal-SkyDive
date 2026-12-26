#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
while IFS='|' read -r id repo branch commit; do
  [[ -z "$id" || "$id" == \#* ]] && continue
  dest="$ROOT/implementations/$id/source"
  mkdir -p "$(dirname "$dest")"
  if [[ -d "$dest/.git" ]]; then echo "Skipping existing $id"; continue; fi
  if [[ -e "$dest" ]]; then echo "Refusing to overwrite $dest" >&2; exit 1; fi
  git clone --filter=blob:none --no-checkout --single-branch --branch "$branch" "$repo" "$dest"
  git -C "$dest" fetch --depth 1 origin "$commit"
  git -C "$dest" checkout --detach "$commit"
  test "$(git -C "$dest" rev-parse HEAD)" = "$commit"
  printf 'Repository: %s\nCommit: %s\nHydrated: %s\n' "$repo" "$commit" "$(date -Is)" > "$dest/PERSONAL_SKYDIVE_SNAPSHOT.txt"
  rm -rf "$dest/.git"
done <<'PROJECTS'
01-opensky|https://github.com/saadkamal/opensky.git|main|34931880a62bea657eedc57275ec522a5c1ab9f1
02-open-skydive-valen|https://github.com/Valen-Team/open-skydive.git|main|3f4dbd34aea51098aaf75a22dc0d88f8c45a2c00
03-windows-skydive|https://github.com/DollarAkshay/Windows-Skydive.git|master|854a179d646a4604df76f25c94458e86b9bc3d61
04-openskydive-thinkflow|https://github.com/ThinkFlowLab/openSkydive.git|main|f634ef91e06fcb47b4f159ac98a3acbd815d3a44
05-localdive|https://github.com/EschatiaLabs/localdive.git|main|91c420d7b1ff5af93ad87700dccb1b3b48ca9c01
06-freefall-windows|https://github.com/voyager67/freefall-windows.git|main|dd696ddb946320d49cd5db0d38ac40375ae1521e
07-zerodrag|https://github.com/GeekLuffy/ZeroDrag.git|main|093387563446894d4eada32a67bb1870d409bea9
08-opendive-elreco|https://github.com/elreco/opendive.git|main|d7f420d75bf1b73687406d8bf7558ca70d29a88b
09-opendive-bothari|https://github.com/BOT-HARI-01/opendive.git|main|35aa61da877b022552951b30d9ffcd4a3df2afa8
10-jiwa|https://github.com/AryaBandhu/jiwa.git|main|ce31c17e8b9f8cadfa18e2dc3d9d85f2bf56798e
PROJECTS
echo "Hydration complete. Review the new files, then git add, commit and push them from the parent repository."