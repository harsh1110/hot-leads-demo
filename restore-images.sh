#!/bin/sh
# Run once after cloning/pulling on server: restores binary images from images-b64
for d in */images-b64; do site=$(dirname "$d"); mkdir -p "$site/public/images"; for f in "$d"/*.b64; do base64 -d "$f" > "$site/public/images/$(basename "$f" .b64)"; done; done
echo done
