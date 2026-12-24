import sys,json,re,subprocess,difflib,unicodedata,os
sys.path.insert(0,'/tmp/w/st'); from chunks import C
import soundfile as sf
from faster_whisper import WhisperModel
import num2words
N=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower().replace('œ','oe')).encode('ascii','ignore').decode())
m=WhisperModel("small",device="cpu",compute_type="int8")
S=json.load(open('/tmp/tts/scripts.json'))
for r in sys.argv[1:]:
    src=f'/tmp/tts/{r}.wav'; wav=f'/tmp/w/st/{r}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-45dB,silenceremove=stop_periods=-1:stop_duration=0.24:stop_threshold=-38dB:stop_silence=0.2,atempo=1.06,highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=7','-ar','48000','-ac','1',wav],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-ar','16000','-ac','1','/tmp/w/a.wav'],check=True)
    a,_=sf.read('/tmp/w/a.wav',dtype='float32'); dur=len(a)/16000
    segs,_=m.transcribe(a,language='fr',word_timestamps=True,initial_prompt='RER B, La Fayette, Sacré-Cœur, Philippe Petit, périph, Louvre, métro.',condition_on_previous_text=False)
    aw=[(w.word.strip(),float(w.start),float(w.end)) for s in segs for w in s.words]
    q=[]
    for w in aw:
        if q and (w[0][:1] in "'-’" or q[-1][0][-1:] in "'’"): q[-1]=(q[-1][0]+w[0],q[-1][1],w[2])
        else: q.append(w)
    aw=q
    print(r,round(dur,1),' '.join(w[0] for w in aw))
    ch=[l.split('|') for l in C[r].strip().split('\n')]
    dw=[(i,x) for i,(fr,en) in enumerate(ch) for x in re.sub(r' ([?!:])',r'~\1',fr).split(' ')]
    A=[N(w[0]) for w in aw]; B=[N(x) for _,x in dw]
    st=[None]*len(B); en=[None]*len(B)
    for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if t=='equal':
            for k in range(j2-j1): st[j1+k]=aw[i1+k][1]; en[j1+k]=aw[i1+k][2]
        elif t=='replace':
            a0,a1=aw[i1][1],aw[i2-1][2]; n=j2-j1
            for k in range(n): st[j1+k]=a0+(a1-a0)*k/n; en[j1+k]=a0+(a1-a0)*(k+1)/n
    miss=sum(s is None for s in st)
    last=0
    for k in range(len(B)):
        if st[k] is None:
            nx=next((st[q] for q in range(k,len(B)) if st[q] is not None),dur); st[k]=min(last+.05,nx); en[k]=nx
        last=en[k]
    cap=[]; 
    for i,(fr,e) in enumerate(ch):
        ws=[]
        for k,(ci,x) in enumerate(dw):
            if ci==i: ws.append(dict(t=x.replace('*','').replace('~','\u00a0'),g=1 if '*' in x else 0,a=round(st[k],2),e=round(en[k],2)))
        cap.append(dict(a=ws[0]['a'],w=ws,en=e))
    for i,c in enumerate(cap): c['b']=cap[i+1]['a']-.03 if i+1<len(cap) else dur+.25
    print('  manquants',miss,[(c['a'],c['w'][0]['t']) for c in cap])
    json.dump(dict(cap=cap,voice=round(dur,2),dur=round(dur+.9,2)),open(f'/tmp/w/st/t_{r}.json','w'))
