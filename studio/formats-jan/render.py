import sys,time,subprocess,base64
from playwright.sync_api import sync_playwright
# render.py stills <r> t1 t2.. | clip <r> <i0> <i1> <out>
mode,r=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('console',lambda m:m.type in('error',) and print('C:',m.text[:300])); er=[]; pg.on('pageerror',lambda e:(print('ERR',e.stack if hasattr(e,'stack') else e),er.append(1)))
    pg.goto(f'http://localhost:8790/index.html?r={r}'); 
    for _ in range(300):
        if er: b.close(); sys.exit(1)
        if pg.evaluate('window.ready===true'): break
        pg.wait_for_timeout(300)
    J=lambda t:base64.b64decode(pg.evaluate(f'snap({t})').split(',')[1])
    if mode=='stills':
        ts=[float(x) for x in sys.argv[3:]]; t0=time.time()
        for i,t in enumerate(ts): open(f'/tmp/w/s_{r}_{i:02d}.jpg','wb').write(J(t))
        print('par image',round((time.time()-t0)/len(ts),2))
        n=len(ts); c=min(6,n); 
        subprocess.run(['ffmpeg','-v','error','-y','-framerate','1','-i',f'/tmp/w/s_{r}_%02d.jpg','-frames:v','1','-vf',f'trim=end_frame={n},scale=330:-1,tile={c}x{-(-n//c)}',f'/tmp/w/sheet_{r}.jpg'])
    else:
        i0,i1=int(sys.argv[3]),int(sys.argv[4]); fps=30
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','veryfast',sys.argv[5]],stdin=subprocess.PIPE)
        for i in range(i0,i1): ff.stdin.write(J(i/fps))
        ff.stdin.close(); ff.wait(); print('ok',sys.argv[5])
    b.close()
