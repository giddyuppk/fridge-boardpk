#!/bin/sh
# Rebuilds the small pictures from the originals in design/. Run from the project root.
set -e
for t in day night; do
  magick design/wallpaper-$t.png -resize 1064x600^ -strip -interlace Plane -quality 78 assets/wallpaper-$t.jpg
done
# name  source-rectangle  (cut from design/home.png, cream background made transparent)
cut_icon() {
  magick "design/${SRC:-home}.png" -crop "$2" +repage -alpha set -bordercolor "${BG:-#f4ebdd}" -border 2 \
    -fuzz "${4:-7%}" -fill none -draw 'alpha 0,0 floodfill' -shave 2x2 -trim +repage \
    -resize "$3" -strip -colors 255 PNG8:assets/icons/$1.png
}
cut_icon tobuy   290x224+95+292   200x160
cut_icon fridge  282x226+507+290  200x160
cut_icon kitchen 308x208+887+308  200x160
cut_icon recipes 304x190+1296+318 200x160
