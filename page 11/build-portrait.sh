#!/bin/sh
# Match the horizontal subject tracking in main.tsx, preserving all 1423 frames.
set -eu
tmp=$(mktemp -d)
trap 'rm -f "$tmp"/*.png; rmdir "$tmp"' EXIT
mkdir -p portrait
u='mod(n*5/1423,1)'
mix="($u*$u*(3-2*$u))"
x="if(lt(n,285),48*(1-$mix),if(lt(n,570),52*$mix,if(lt(n,854),52+20*$mix,if(lt(n,1139),72-18*$mix,54-4*$mix))))"
ffmpeg -loglevel error -i tbilisi-scrub.mp4 -filter_complex \
  "crop=540:720:'740*($x)/100':0,split[full][low];[full]scale=360:480:flags=lanczos,tile=5x5[sheets];[low]select=not(mod(n\\,10)),scale=144:192,tile=12x12[preview]" \
  -map '[sheets]' -start_number 0 "$tmp/%d.png" -map '[preview]' -frames:v 1 "$tmp/preview.png"
for sheet in "$tmp"/*.png; do
  cwebp -quiet -mt -m 2 -q 74 "$sheet" -o "portrait/$(basename "$sheet" .png).webp"
done
