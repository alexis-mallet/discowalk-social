#!/bin/sh
# render several stories sequentially: ./queue.sh id1 id2 ...
cd "$(dirname "$0")"
for id in "$@"; do node render.mjs "$id" > "out/$id.log" 2>&1; done
