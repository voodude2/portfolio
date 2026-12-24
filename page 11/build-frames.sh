#!/bin/sh
# Export 300 evenly spaced samples plus a small first-pass strip from the same film.
# Run in page 11 with ffmpeg and cwebp installed.
set -eu
tmp=$(mktemp -d)
trap 'rm -f "$tmp"/*.png; rmdir "$tmp"' EXIT
mkdir -p scroll-frames
ffmpeg -loglevel error -i tbilisi-scrub.mp4 -filter_complex \
  'fps=15000/1423,split[full][low];[full]scale=768:432:flags=lanczos,tile=5x3[sheets];[low]select=not(mod(n\,10)),scale=320:180,tile=6x5[preview]' \
  -map '[sheets]' -start_number 0 "$tmp/%d.png" -map '[preview]' -frames:v 1 "$tmp/preview.png"
for sheet in "$tmp"/*.png; do
  cwebp -quiet -mt -q 76 "$sheet" -o "scroll-frames/$(basename "$sheet" .png).webp"
done
