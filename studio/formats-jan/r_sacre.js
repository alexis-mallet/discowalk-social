import * as Z from './lib.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,C,S,o={},D;
const lathe=(p,pts,mat,x,y,z,n=40)=>add(p,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),n),mat,x,y,z);
export async function init(d){D=d;C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(33);Z.skipCap(1);
 sc=Z.world({R:95,near:260,far:900,bot:'#e2f1fb',nb:.2});
 const W_=M('#fbf6ea',{roughness:.65}),W2=M('#efe5d0',{roughness:.7}),DK=ML('#3d4652'),rib=M('#e6dcc6');
 // ---- basilique
 const b=o.b=G(sc,0,40,0);const dome=(x,y,z,r,h,n=1)=>{const pr=[];for(let i=0;i<=22;i++){const u=i/22;pr.push([r*Math.pow(Math.cos(u*Math.PI/2),.72)*(1+.10*Math.sin(u*Math.PI)),h*Math.pow(u,.95)])}pr[22][0]=0.05;lathe(b,pr,W_,x,y,z);for(let k=1;k<9;k++){const u=k/10,R=r*Math.pow(Math.cos(u*Math.PI/2),.72)*(1+.10*Math.sin(u*Math.PI));const m=add(b,new T.TorusGeometry(R*1.004,.05*r**.5,5,44),rib,x,y+h*Math.pow(u,.95),z);m.rotation.x=Math.PI/2}
  cyl(b,r*.2,r*.17,h*.2,W_,x,y+h*.95,z,12);cyl(b,r*.22,.02,h*.16,W_,x,y+h*1.14,z,12);box(b,.12*r**.5,h*.12,.12*r**.5,M('#d9ad4a'),x,y+h*1.28,z)};
 const drum=(x,y,z,r,h,n)=>{cyl(b,r*.86,r*.86,h,W2,x,y,z,32);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;cyl(b,r*.07,r*.07,h*.9,W_,x+Math.cos(a)*r*.97,y,z+Math.sin(a)*r*.97,10);const w=add(b,new T.BoxGeometry(r*.17,h*.66,.12),DK,x+Math.cos(a+Math.PI/n)*r*.87,y+h*.44,z+Math.sin(a+Math.PI/n)*r*.87,0);w.rotation.y=-(a+Math.PI/n)+Math.PI/2}cyl(b,r*1.08,r*1.08,h*.1,W_,x,y+h*.9,z,40);cyl(b,r*1.06,r*1.06,h*.07,W_,x,y-.05,z,40)};
 box(b,30,3,44,W2,0,0,-4);box(b,26,16,34,W_,0,2.5,-3);box(b,34,12,20,W_,0,2.5,-3);box(b,27,1,35,W2,0,18.2,-3);box(b,35,1,21,W2,0,14.2,-3);
 for(const s of[-1,1])for(let i=0;i<4;i++){box(b,.3,6,2,DK,s*13.05,8,8-i*7-3,0);}
 drum(0,19,-4,9.4,10,20);dome(0,29,-4,9.6,20);for(const[x,z]of[[-10,7],[10,7],[-10,-15],[10,-15]]){drum(x,18,z,3.6,5.4,10);dome(x,23.4,z,3.7,8)}
 // porche
 box(b,21,1.2,8,W2,0,2.5,17);for(const x of[-10,-3.6,3.6,10])box(b,1.9,8.2,7,W_,x,3.4,17);box(b,22,3.4,7.4,W_,0,11.2,17);box(b,23,.7,8,W2,0,14.6,17);for(const x of[-6.8,0,6.8]){box(b,4.6,7.6,.4,DK,x,3.5,14.6,0);const a=add(b,new T.TorusGeometry(2.3,.5,10,24,Math.PI),W2,x,8.9,20.6)}
 const pg=new T.Shape([new T.Vector2(-9,0),new T.Vector2(9,0),new T.Vector2(0,8)]);add(b,new T.ExtrudeGeometry(pg,{depth:1.2,bevelEnabled:false}),W_,0,18.5,13.4);
 for(const s of[-1,1]){const g=G(b,s*8.6,15.3,18);const gr=M('#5f9c86',{roughness:.5});box(g,2.6,.8,3.6,W2);cyl(g,.8,.6,1.6,gr,0,1.9,-.9,8);box(g,1,1.3,2.8,gr,0,2.0,0);box(g,.7,1.3,.8,gr,0,3,1.4);cyl(g,.55,.45,1.5,gr,0,3.2,-.1,10);add(g,new T.SphereGeometry(.42,12,10),gr,0,5.1,-.1)}
 // campanile
 box(b,8.4,30,8.4,W_,0,2.5,-27);box(b,9.2,1,9.2,W2,0,32,-27);for(const x of[-2,2])box(b,1.7,9,8.6,DK,x,20,-27,0);dome(0,33,-27,4,9);
 // marches
 for(let i=0;i<4;i++)box(b,24+i*1.2,.7,1.1,ML('#efe6d3'),0,1.9-i*.7,21.6+i*1.05);
 // ---- colline en tranche
 const prof=x=>{const a=Math.abs(x);return a<25?40:40*Math.pow(.5+.5*Math.cos(Math.min(1,(a-25)/80)*Math.PI),1.15)};
 const strat=Z.tex(1024,1024,(g,w)=>{const cs=[['#7a5a3a',.0,.07],['#c89a5c',.07,.2],['#e6c98d',.2,.34],['#f3e6c4',.34,.56],['#d9b377',.56,.7],['#a9805a',.7,.85],['#80644c',.85,1]];for(const[c,a,b]of cs){g.fillStyle=c;g.beginPath();g.moveTo(0,w);for(let x=0;x<=w;x+=16)g.lineTo(x,w*a+Math.sin(x*.0184+a*9)*7);g.lineTo(w,w);g.fill()}for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd()<.5?'70,45,20':'255,250,230'},.13)`;g.beginPath();g.ellipse(rnd()*w,rnd()*w,2+rnd()*8,1+rnd()*4,0,0,7);g.fill()}});strat.repeat.set(1/110,1/70);strat.offset.y=30/70;
 const holes=[[-34,13,9,5],[-14,17,11,6],[9,14,12,6.5],[31,12,10,5.5],[-2,3,10,5],[-24,2,9,5],[20,1,11,5.5],[42,1,7,4],[-46,2,7,4.5]];o.holes=holes;
 const shp=(hs)=>{const s=new T.Shape();s.moveTo(-110,-30);for(let x=-110;x<=110;x+=2)s.lineTo(x,prof(x));s.lineTo(110,-30);s.closePath();if(hs)for(const[x,y,w,h]of holes){const p=new T.Path();p.moveTo(x-w/2,y);p.lineTo(x-w/2,y+h*.5);p.quadraticCurveTo(x-w/2,y+h,x,y+h);p.quadraticCurveTo(x+w/2,y+h,x+w/2,y+h*.5);p.lineTo(x+w/2,y);p.closePath();s.holes.push(p)}return s};
 const grass=ML('#8dbb57'),stm=ML('#fff',{map:strat});o.hill=G(sc);o.h1=add(o.hill,new T.ExtrudeGeometry(shp(true),{depth:62,bevelEnabled:false,curveSegments:8}),[stm,grass],0,0,-36);
 o.plug=G(o.hill);const pm=ML('#fff',{map:strat});for(const[x,y,w,h]of holes){const s=new T.Shape();s.moveTo(x-w/2,y);s.lineTo(x-w/2,y+h*.5);s.quadraticCurveTo(x-w/2,y+h,x,y+h);s.quadraticCurveTo(x+w/2,y+h,x+w/2,y+h*.5);s.lineTo(x+w/2,y);add(o.plug,new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}),pm,0,0,25.05)}
 add(o.hill,new T.PlaneGeometry(210,70),ML('#4a3626'),0,4,-9).receiveShadow=false;
 o.lamp=[];for(const[x,y,w,h]of holes){const l=add(o.hill,new T.SphereGeometry(.35,10,8),new T.MeshBasicMaterial({color:'#ffd56a'}),x,y+h*.72,22,0);const q=G(o.hill,x+1.4,y,20);Z.people(q,[[0,0,0,1.9]],1);o.lamp.push(l,q);const bl=box(o.hill,1.6,1.2,1.4,ML('#fff4da'),x-1.8,y,20)}
 // maisons + arbres sur la butte
 const Cc=new Z.City();for(const s of[-1,1])for(let i=0;i<8;i++)for(const z of[-24,-8,9]){const x=s*(35+i*9.4);const y=prof(x+s*4)-1.2;Cc.add(x,z,8.4,10,6+rnd()*5,0,null,y)}Cc.build(o.hill);
 const tr=[];for(let i=0;i<70;i++){const s=rnd()<.5?-1:1,x=s*(18+rnd()*74),z=[17,20,23,-1,-33][Math.floor(rnd()*5)];tr.push([x,z,.8+rnd()*.7,prof(x)-.2])}Z.trees(o.hill,tr);
 // socle stable
 o.base=G(sc);const bs=ML('#7f6a56');box(o.base,220,12,62,bs,0,-42,-5);box(o.base,220,.8,62,ML('#a08a70'),0,-30,-5);
 // puits : 83
 const pt=[];for(let r=0;r<9;r++)for(let c=0;c<10;c++)if(pt.length<83)pt.push([-14.5+c*3.22,17-r*5.4]);o.pt=pt;const ph=70;const col=Z.tex(128,512,(g,w,h)=>{g.fillStyle='#e9dfc9';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){g.fillStyle='rgba(120,95,60,.35)';g.fillRect(0,y,w,3);for(let x=(y/32%2)*22;x<w;x+=44)g.fillRect(x,y,3,32)}});col.repeat.set(1,4);
 o.pil=new T.InstancedMesh(new T.CylinderGeometry(.95,.95,1,14),M('#fff',{map:col,roughness:.8}),83);o.pil.castShadow=o.pil.receiveShadow=true;o.pil.frustumCulled=false;sc.add(o.pil);
 o.wel=new T.InstancedMesh(new T.CylinderGeometry(1.25,1.25,1,14),ML('#2e2118'),83);o.wel.frustumCulled=false;sc.add(o.wel);
 o.slab=box(sc,34,2.2,54,M('#efe3c8'),0,38,-5);
 o.ppl=Z.people(sc,[...Array(26)].map((_,i)=>[-16+rnd()*32,23+rnd()*3,40,1.5]),1);o.gr=G(sc);o.gr.add(...o.ppl);
 o.pf=Z.puffs(sc,46,{c:'#f1e2c4'});
 // échafaudage 1875
 o.sc=G(sc,0,40,0);const wd=ML('#b98548');for(let x=-14;x<=14;x+=7)for(let z=-22;z<=16;z+=9.5)box(o.sc,.5,14,.5,wd,x,0,z);for(let y=4;y<15;y+=4.5){for(let z=-22;z<=16;z+=9.5)box(o.sc,29,.4,.5,wd,0,y,z);for(let x=-14;x<=14;x+=7)box(o.sc,.5,.4,39,wd,x,y,-3)}
 const mm=new T.Object3D();o.set=(m,f)=>{pt.forEach(([x,z],i)=>{const[y0,y1]=f(i,x,z);mm.position.set(x,(y0+y1)/2,z);mm.scale.set(1,Math.max(.001,y1-y0),1);mm.updateMatrix();m.setMatrixAt(i,mm.matrix)});m.instanceMatrix.needsUpdate=true};
 const full=()=>[-30,38];const A=C;
 S=[
 {a:0,f(t,p){const k=eio(c01((t-.35)/1.7));o.H=k;o.P=1;look(mixA([30,70,112],[58,4,142],k),mixA([0,58,0],[0,24,0],k),46)}},
 {a:A[1],f(t,p){o.H=1;o.P=1;look([L(16,-10,p),L(2,8,p),L(74,68,p)],[0,16,-2],52)}},
 {a:A[2],f(t,p){o.bas=0;look([L(-90,-80,p),84,L(150,138,p)],[0,24,0],44)}},
 {a:A[3],f(t,p){o.bas=0;o.grow=eo(c01(t/1.5));o.sca=1;look([L(-50,-34,p),L(72,66,p),L(110,96,p)],[0,46,0],46)}},
 {a:A[4],f(t,p){o.op=eo(c01((t-.25)/.5));o.bas=0;look([L(-6,6,p),L(18,16,p),L(128,104,p)],[0,17,0],50)}},
 {a:A[5],f(t,p){o.op=1;o.bas=0;look([L(3,14,p),L(19,18,p),L(50,44,p)],[8,17,20],54)}},
 {a:A[6],f(t,p){o.op=1;const k=c01(t/.55);o.by=(1-ei(k))*70;const v=t-.55;const s=v>0?Math.sin(v*70)*1.2*Math.exp(-v*6):0;look([26,38+s,152],[0,34+s,0],50)}},
 {a:A[7],f(t,p){o.op=1;const k=ei(c01(t/.95));o.by=-k*19;o.tilt=k*.17;look([22,40+Math.sin(t*50)*.35,L(140,120,p)],[0,32,0],50)}},
 {a:A[8],f(t,p){o.op=0;o.bas=0;o.cut=1;o.W=eo(c01(t/1.3));look([L(-26,-14,p),L(92,84,p),L(60,50,p)],[0,32,-4],52)}},
 {a:A[9],f(t,p){o.bas=0;o.W=1;o.cnt=1;look([L(-4,4,p),L(96,88,p),L(20,14,p)],[0,36,-6],54)}},
 {a:A[10],f(t,p){o.bas=0;o.H=.985;o.P=eo(c01(t/Math.max(.9,(A[11]-A[10])*.8)));o.nos=1;look([L(54,44,p),L(24,18,p),L(104,92,p)],[0,4,-4],50)}},
 {a:A[11],f(t,p){o.P=1;o.H=eio(c01((t-.35)/1.0));look([L(40,52,p),L(66,44,p),L(150,140,p)],[0,30,0],48)}},
 {a:A[12],f(t,p){o.H=1;o.P=1;const a=L(.42,-.5,eio(p));look([Math.sin(a)*140,L(16,26,p),Math.cos(a)*140],[0,26,-4],48)}},
 {a:A[13],f(t,p){o.P=1;o.op=0;look([L(-60,-46,p),L(74,68,p),L(128,118,p)],[0,42,0],46)}},
 {a:A[14],f(t,p){o.P=1;const k=eio(c01(t/1.2));o.H=k;look([L(-46,20,eio(p)),L(68,10,k),L(118,134,k)],[0,L(42,30,k),0],48)}}];S.end=d.dur}
export function render(t){const[s,i,e]=Z.shotAt(S,t),lt=t-s.a,p=c01(lt/(e-s.a));Object.assign(o,{H:0,P:0,W:0,op:0,bas:1,by:0,tilt:0,grow:0,sca:0,cut:0,cnt:0,nos:0});s.f(lt,p);
 o.hill.visible=o.H<1;o.hill.position.y=-o.H*92;o.plug.visible=o.op<1;o.plug.position.z=o.op*40;o.plug.children.forEach((m,j)=>{m.position.y=-ei(o.op)*60});o.lamp.forEach(l=>l.visible=o.op>0);
 o.b.visible=!!o.bas||o.grow>0;o.b.position.y=40+o.by;o.b.rotation.z=o.tilt;const gs=o.grow||1;o.b.scale.set(1,gs,1);o.sc.visible=!!o.sca&&o.grow<.97;o.slab.visible=!!o.bas&&o.by===0&&o.H>0;
 const top=i===10?38:38;o.pil.visible=o.P>0;if(o.P>0)o.set(o.pil,(j,x,z)=>{const k=i===10?c01(o.P*1.7-j/83*.7):1;return[-30,L(-30,top,k)]});
 o.wel.visible=o.W>0;if(o.W>0)o.set(o.wel,j=>{const k=c01(o.W*1.8-j/83*.8);return[40.02-.6,40.02+(k>0?.12:-.5)]});o.gr.visible=i===2||i===8||i===9;
 const dust=i===6?seg(lt,.5,.6)*(1-seg(lt,.6,1.6)):i===7?.8:(i===0||i===11||i===14)?Math.sin(o.H*Math.PI)*.8:0;o.pf.forEach((m,j)=>{const a=m.r[0]*6.28,k=i===6?c01((lt-.5)/1):m.r[3];const R=i===0||i===11||i===14?20+m.r[1]*80:16+k*26;m.position.set(Math.cos(a)*R,(i===6||i===7?40:-28+m.r[2]*14)+m.r[2]*5,Math.sin(a)*R*.5+14);m.scale.setScalar(10+k*12);m.material.opacity=dust*.55});
 sc.sun.position.y;Z.frame(sc,t,()=>{if(i<=1)Z.hookBox(['Le *2e monument*','sous le Sacré-Cœur'],1-seg(t,C[1]+.2,C[1]+.4));if(i===2)Z.big('1875',620,220,seg(lt,0,.2),'#ffc83d');if(i===4||i===5)Z.chip('CARRIÈRES DE GYPSE');if(i===9)Z.big(''+Math.round(83*eo(c01(lt/.7))),640,330,1,'#ffc83d');if(i===12)Z.chip('83 PUITS · MONTMARTRE');if(i===14)Z.sign('Tu le savais ?',seg(t,D.voice-.5,D.voice-.2));Z.flash(i&&lt<.08?.3*(1-lt/.08):0)})}
