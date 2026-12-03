#!/usr/bin/env bash
# Kompres video template di public/assets/uploads supaya ringan untuk web:
#   - maksimal 10 detik, tanpa suara, MP4 (H.264), lebar maks 1280 px, maks 5 MB
#   - video yang sudah memenuhi syarat dilewati (aman dijalankan berulang kali)
#   - file .mov/.webm/.m4v diubah jadi .mp4 dan alamatnya di karya/template.json ikut diganti
# Dipakai oleh GitHub Actions (.github/workflows/kompres-video.yml), bisa juga dijalankan manual:
#   bash scripts/compress-videos.sh
set -euo pipefail
DIR="public/assets/uploads"
DATA="public/karya/template.json"
MAX_BYTES=$((5 * 1024 * 1024))
MAX_SEC=10
shopt -s nullglob nocaseglob
changed=0
for f in "$DIR"/*.{mp4,mov,webm,m4v}; do
  [ -f "$f" ] || continue
  size=$(stat -c %s "$f")
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" | cut -d. -f1)
  vcodec=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$f")
  audio=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$f" | head -1)
  ext="${f##*.}"; ext="${ext,,}"
  if [ "$ext" = "mp4" ] && [ "$vcodec" = "h264" ] && [ -z "$audio" ] && [ "$size" -le "$MAX_BYTES" ] && [ "${dur:-0}" -le "$MAX_SEC" ]; then
    echo "✓ $f sudah ringan ($((size / 1024)) KB, ${dur}s), dilewati"; continue
  fi
  base="${f%.*}"; target="$base.mp4"; tmp="$(mktemp --suffix=.mp4)"
  echo "→ Mengompres $f ($((size / 1024)) KB, ${dur}s, video=$vcodec, suara=${audio:+ada})"
  ok=0
  for setting in "1280 26" "1280 30" "1280 34" "960 32" "960 36" "720 36" "720 40"; do
    set -- $setting
    ffmpeg -v error -y -i "$f" -t "$MAX_SEC" -an \
      -vf "scale='min($1,iw)':-2:flags=lanczos,fps=30,format=yuv420p" \
      -c:v libx264 -preset slow -crf "$2" -movflags +faststart "$tmp"
    out=$(stat -c %s "$tmp")
    echo "   lebar≤$1 crf=$2 → $((out / 1024)) KB"
    if [ "$out" -le "$MAX_BYTES" ]; then ok=1; break; fi
  done
  if [ "$ok" -ne 1 ]; then echo "   ⚠ masih lebih dari 5 MB, dipakai hasil terkecil"; fi
  if [ "$f" != "$target" ]; then
    rm -f "$f"
    old="/${f#public/}"; new="/${target#public/}"
    [ -f "$DATA" ] && sed -i "s#${old}#${new}#g" "$DATA"
    echo "   alamat di template.json: $old → $new"
  fi
  mv "$tmp" "$target"; chmod 644 "$target"
  changed=1
done
[ "$changed" -eq 1 ] && echo "Selesai: ada video yang dikompres." || echo "Tidak ada video yang perlu dikompres."
