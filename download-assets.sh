#!/usr/bin/env bash
# Downloads every image/icon the pages reference into ./assets
# Figma asset URLs are temporary (about 7 days). Run from the circuit-home folder.
set -e
mkdir -p assets && cd assets
B="https://www.figma.com/api/mcp/asset"
get() { curl -fL "$B/$1/$2" -o "$3"; }

# Home
H=52cc5cbb-5e9d-45fe-87c3-91bc25d0c497
get $H e18a1.png hero.png;            get $H 20224.png laptop-air.png
get $H e0304.png headphones.png;      get $H f0bc4.png lamp.png
get $H def91.png hub.png
get $H c1a55.svg arrow-up-right.svg;  get $H bd79c.svg laptop.svg
get $H 84b95.svg headphones.svg;      get $H 3653f.svg plug-zap.svg
get $H 12269.svg lamp-desk.svg;       get $H a1546.svg cpu.svg
get $H cfa8b.svg keyboard.svg

# Catalog
C=581d2951-75ae-400d-9ff3-b01a9c8c4d60
get $C 7a252.svg search.svg
get $C 8da41.png uno.png;             get $C d1600.png nano.png
get $C 80974.png esp32.png;           get $C 714fc.png hc-sr04.png
get $C e8c7c.png dht22.png;           get $C 0226d.png sg90.png
get $C 61ba9.png gear-motor.png;      get $C bbf53.png l298n.png
get $C 5c1a0.png breadboard.png;      get $C ab0e9.png laptop-pro.png

# Project Kits
K=25c9e08a-ea7e-40b1-909a-2ba8f1071cc8
get $K 43e3c.svg list-checks.svg;     get $K 4feb9.svg ruler.svg
get $K 61d29.svg thermometer.svg;     get $K d4e32.svg bot.svg
get $K 140cd.svg sparkles.svg;        get $K 04bc6.svg bookmark.svg

# Product Detail
D=d20416a5-5d78-4419-80e4-1258504e2ba9
get $D 76505.png laptop-keyboard.png; get $D ec519.png laptop-ports.png
get $D c84b0.png laptop-space.png;    get $D e8fa3.png monitor.png

# Support
S=42e77500-6938-4fdf-abb9-41f4544a31e3
get $S ad570.svg package.svg
echo "Done: $(ls | wc -l) files in assets/"
