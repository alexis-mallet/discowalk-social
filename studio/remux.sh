#!/bin/sh
# re-mix audio for an already rendered story: ./remux.sh id
cd "$(dirname "$0")"
python3 mix.py out/$1.audio.json out/$1.wav && ffmpeg -v error -y -i out/$1.noaudio.mp4 -i out/$1.wav -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart out/$1.mp4
