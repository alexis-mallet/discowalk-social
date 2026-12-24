# go.sh <n parts> ids...
N=$1; shift
for r in "$@"; do
F=$(python3 -c "import json;print(round(json.load(open('/tmp/w/st/t_$r.json'))['dur']*30))"); rm -f /tmp/w/cl/$r.*
for k in $(seq 0 $((N-1))); do python3 render.py clip $r $((F*k/N)) $((F*(k+1)/N)) /tmp/w/cl/$r.$k.mp4 & done; wait
for k in $(seq 0 $((N-1))); do echo "file $r.$k.mp4"; done > /tmp/w/cl/$r.txt
ffmpeg -v error -y -f concat -i /tmp/w/cl/$r.txt -c copy /tmp/w/cl/$r.v.mp4 && echo "FINI $r $F" $(date +%T)
done
