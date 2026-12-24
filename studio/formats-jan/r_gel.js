import * as Z from './lib.js';
import * as Q from './pmap.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,C,S,o={},D;
// coupe : x = sens du tunnel, face coupée en z=0, le décor est derrière (z<0). Eau y=0, lit y=-11, quais y=6
const BX=46,GAP=[43,60],TY=-21.5,BED=-11,BOT=-27.5,TOP=-14.5,TH=[BOT+2.6,TOP];
const cp=(n,c)=>new T.Plane(new T.Vector3(...n),c);
export async function init(d){D=d;C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(91);Z.skipCap(1);
 sc=Z.world({R:105,near:330,far:1000,bot:'#dff0fb',nb:.15,cop:.4});
 const strat=Z.tex(1024,1024,(g,w)=>{const cs=[['#8a6a48',0,.12],['#c39a63',.12,.3],['#a98556',.3,.46],['#8f7355',.46,.72],['#d9c096',.72,.88],['#b39a78',.88,1]];for(const[c,a]of cs){g.fillStyle=c;g.beginPath();g.moveTo(0,w);for(let x=0;x<=w;x+=16)g.lineTo(x,w*a+Math.sin(x/w*12.566+a*9)*9);g.lineTo(w,w);g.fill()}for(let i=0;i<3200;i++){g.fillStyle=`rgba(${rnd()<.5?'60,40,20':'255,240,210'},.14)`;g.beginPath();g.ellipse(rnd()*w,rnd()*w,2+rnd()*8,1.5+rnd()*5,rnd(),0,7);g.fill()}});strat.repeat.set(1/70,1/56);strat.offset.y=50/56;
 const sm=ML('#fff',{map:strat}),gr=ML('#93bd5e'),qu=ML('#e9d9b6'),st2=ML('#d6c39b');
 const wuv=(g,ox,oy)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)+ox,p.getY(i)+oy);return g};
 // sol avant avec la fente du tunnel
 const s=new T.Shape();[[-150,-50],[-150,5],[-BX,5],[-BX,BED],[-GAP[0],BED],[-GAP[0],BOT],[GAP[0],BOT],[GAP[0],BED],[BX,BED],[BX,5],[150,5],[150,-50]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
 for(const a of[-1,1]){const h=new T.Path(),x0=a<0?-150.1+.3:GAP[0]+.001,x1=a<0?-GAP[0]-.001:149.8;h.moveTo(x0,BOT);h.lineTo(x1,BOT);h.lineTo(x1,TOP);h.lineTo(x0,TOP);h.closePath();s.holes.push(h)}
 o.soil=add(sc,new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false}),[sm,sm],0,0,-12);
 const bk=new T.Shape();[[-150,-50],[-150,5],[-BX,5],[-BX,BED],[BX,BED],[BX,5],[150,5],[150,-50]].forEach((p,i)=>i?bk.lineTo(...p):bk.moveTo(...p));add(sc,new T.ExtrudeGeometry(bk,{depth:90,bevelEnabled:false}),[sm,sm],0,0,-102);
 box(sc,300,90,102,ML('#a58a68'),0,-139.9,-51);for(let i=0;i<5;i++)box(sc,300.4,2.2,102.4,ML(['#8f7353','#bfa57d'][i%2]),0,-60-i*13,-51);
 for(const a of[-1,1]){box(sc,104,1.2,102,qu,a*(BX+52),5,-51);box(sc,2.4,17,102.4,qu,a*(BX+.6),-10.6,-51);for(let i=0;i<14;i++)box(sc,2.7,.5,102.6,st2,a*(BX+.6),-9+i*1.15,-51,0)}
 // eau
 const wt=o.wt=Z.waterTex('#3a94c0','#93d6ee');wt.repeat.set(4,4);o.wm=M('#fff',{map:wt,transparent:true,opacity:.94,roughness:.2,side:2});o.top=add(sc,new T.PlaneGeometry(2*BX-1,102),o.wm,0,0,-51,0);o.top.rotation.x=-Math.PI/2;
 o.wf=add(sc,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:'#2f97cf',transparent:true,opacity:.5,side:2,depthWrite:false}),0,0,.15,0);o.wf.renderOrder=5;
 o.fl=add(sc,new T.PlaneGeometry(300,120),o.wm,0,5,-55,0);o.fl.rotation.x=-Math.PI/2;
 add(sc,new T.PlaneGeometry(2*BX,12),new T.MeshBasicMaterial({color:'#2b7fae'}),0,-5.6,-84,0);
 // Paris
 o.v=G(sc,0,6.2,0);const CT=new Z.City();for(const a of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<7;i++){if(a>0&&r===0&&i<9){if(i>1)CT.add(a*(BX+18+i*11.5),-46,11.3,14,17+rnd()*4);continue}CT.add(a*(BX+13+i*11.5),-22-r*25,11.3,14,16+rnd()*6)}CT.build(o.v);
 const far=new Z.City();for(let i=0;i<22;i++)far.add(-130+i*12.4,-150-rnd()*14,12,14,15+rnd()*7);far.build(o.v);
 Q.eiffel(o.v,62,-190,5.6);box(sc,320,8,100,qu,0,-2,-160);
 const tr=[];for(let i=0;i<9;i++)tr.push([-BX-6-i*10,-8,1.25,6]);for(let i=0;i<26;i++)tr.push([-140+i*11,-112,1.7,6]);Z.trees(sc,tr);
 Z.people(sc,[...Array(46)].map(()=>[-BX-3-rnd()*70,-3-rnd()*9,6.2,1.9]),1);
 // pont au fond
 for(let i=0;i<4;i++){const a=add(sc,new T.TorusGeometry(10.4,1.7,8,28,Math.PI),qu,-34.5+i*23,-3.5,-92);a.scale.z=3.2}box(sc,96,2.4,11,qu,0,8,-92);box(sc,96,1.3,.7,st2,0,10.4,-86.8);
 // acier
 const riv=Z.tex(256,256,(g,w)=>{g.fillStyle='#b8593a';g.fillRect(0,0,w,w);g.fillStyle='rgba(60,20,10,.35)';g.fillRect(0,0,w,7);g.fillRect(0,0,7,w);g.fillStyle='#e08a64';for(let i=0;i<w;i+=22)for(const y of[16,w-14]){g.beginPath();g.arc(i+11,y,4,0,7);g.fill();g.beginPath();g.arc(y,i+11,4,0,7);g.fill()}for(let i=0;i<120;i++){g.fillStyle='rgba(90,35,15,.12)';g.fillRect(rnd()*w,rnd()*w,30,12)}});riv.repeat.set(1/5,1/5);
 const inn=Z.tex(256,256,(g,w)=>{g.fillStyle='#efe9da';g.fillRect(0,0,w,w);g.strokeStyle='rgba(120,110,90,.45)';g.lineWidth=2;for(let y=0;y<w;y+=16)for(let x=(y/16%2)*-16;x<w;x+=32)g.strokeRect(x,y,32,16)});inn.repeat.set(1/5,1/5);
 // un tronçon de tunnel : profil (z,y) extrudé sur x, centré z=0
 const LEN=2*GAP[0]/5;const prof=()=>{const p=new T.Shape();const w=7,h0=TH[0]-TY,h1=TH[1]-TY;p.moveTo(-w,h0);p.lineTo(w,h0);p.lineTo(w,1.5);p.quadraticCurveTo(w,h1,0,h1);p.quadraticCurveTo(-w,h1,-w,1.5);p.closePath();const q=new T.Path();q.moveTo(-5.7,h0+1.1);q.lineTo(-5.7,1.2);q.quadraticCurveTo(-5.7,h1-1,0,h1-1);q.quadraticCurveTo(5.7,h1-1,5.7,1.2);q.lineTo(5.7,h0+1.1);q.closePath();p.holes.push(q);return p};
 const seg3=(p,x0,len,m1)=>{const g=new T.ExtrudeGeometry(prof(),{depth:len,bevelEnabled:false,curveSegments:16});g.rotateY(Math.PI/2);g.translate(0,0,0);const m=add(p,g,m1,x0,0,0);return m};
 o.pcs=[];o.cm=[M('#fff',{map:riv,roughness:.5,side:2}),M('#fff',{map:inn,roughness:.7,side:2}),M('#a34a2e',{roughness:.5,side:2})];
 const mk=(p,x0,len,shoe=1)=>{const g=G(p,x0,TY,0);seg3(g,0,len,[o.cm[2],o.cm[0]]);const iw=add(g,new T.PlaneGeometry(len,8.4),o.cm[1],len/2,.35,-5.62);const u=iw.geometry.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*len,u.getY(i)*8.4);if(shoe){for(const x of[0,len-.5])box(g,.5,2.6,14,o.cm[2],x+.25,BOT-TY,0);box(g,len,2.6,.5,o.cm[2],len/2,BOT-TY,-6.8);o.fs??=[];const f=box(g,len,2.6,.5,o.cm[2],len/2,BOT-TY,6.8);o.fs.push(f)}for(const z of[-2.9,2.9])for(const k of[-.75,.75])box(g,len,.22,.16,M('#5a5f66',{metalness:.6,roughness:.4}),len/2,TH[0]-TY+1.1,z+k,0);return g};
 o.cais=[];for(let i=0;i<5;i++)o.cais.push(mk(sc,-GAP[0]+i*LEN+.12,LEN-.24));
 // bouts terrestres + zone gelée
 o.lt=G(sc);mk(o.lt,-150,150-GAP[0],0);mk(o.lt,GAP[1],150-GAP[1],0);o.gt=G(sc);mk(o.gt,GAP[0],GAP[1]-GAP[0],0);
 const fill=(x0,x1,y0,y1,m,z0=-12,z1=-.02)=>{const g=wuv(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),(x0+x1)/2,(y0+y1)/2);return add(sc,g,m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2)};
 // terre au-dessus / en dessous des caissons
 o.un=[];o.ov=[];for(let i=0;i<5;i++){const a=-GAP[0]+i*LEN,m1=sm.clone(),m2=sm.clone();m1.clippingPlanes=[cp([0,-1,0],0)];m2.clippingPlanes=[cp([0,1,0],0)];o.un.push(fill(a,a+LEN,BOT,BED,m1));o.ov.push(fill(a,a+LEN,BOT,BED,m2))}
 // au-dessus et en dessous des bouts terrestres : bandeau autour du tube
 o.gx=[fill(GAP[0],GAP[1],BOT,TOP,sm.clone())];o.gx[0].material.clippingPlanes=[cp([1,0,0],0)];
 fill(-150,-GAP[0],BOT,TH[0],sm,-12,.3);fill(GAP[1],150,BOT,TH[0],sm,-12,.3);o.gb=fill(GAP[0],GAP[1],BOT,TH[0],sm.clone(),-12,.3);o.lb=fill(-GAP[0],GAP[0],BOT,TH[0],sm,-12,.3);
 // glace
 const ice=Z.tex(512,512,(g,w)=>{const q=g.createLinearGradient(0,0,w,w);q.addColorStop(0,'#8fd6f7');q.addColorStop(.5,'#4fb4e6');q.addColorStop(1,'#86d3f6');g.fillStyle=q;g.fillRect(0,0,w,w);for(let i=0;i<70;i++){g.strokeStyle=`rgba(255,255,255,${.3+rnd()*.5})`;g.lineWidth=1+rnd()*4;let x=rnd()*w,y=rnd()*w;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(rnd()-.5)*120;y+=(rnd()-.5)*120;g.lineTo(x,y)}g.stroke()}});
 o.im=M('#fff',{map:ice,emissive:'#1f8fd0',emissiveIntensity:.25,roughness:.12,transparent:true});ice.repeat.set(1,1);o.imc=cp([1,0,0],0);o.im.clippingPlanes=[o.imc];
 o.ice=add(sc,new T.BoxGeometry(GAP[1]-GAP[0]+.4,TOP-BOT+3,12.6),o.im,(GAP[0]+GAP[1])/2,(TOP+BOT)/2,-6);
 o.tub=[];o.rim=[];const tm=M('#dfe9ee',{metalness:.7,roughness:.25});for(let r=0;r<4;r++)for(let c=0;c<1;c++){const y=TH[0]+1.2+r*2.8;const q=add(sc,new T.CylinderGeometry(.34,.34,GAP[1]-GAP[0]-1,14),tm,0,y,.35);q.rotation.z=Math.PI/2;o.tub.push(q);const k=add(sc,new T.CylinderGeometry(1,1,GAP[1]-GAP[0]-1,22),M('#7ccdf2',{emissive:'#1f8fd0',emissiveIntensity:.35,roughness:.15,transparent:true,opacity:.86}),(GAP[0]+GAP[1])/2,y,0,0);k.rotation.z=Math.PI/2;o.rim.push(k)}
 o.cry=Z.inst(sc,new T.ConeGeometry(.5,2.2,5),M('#e9fbff',{emissive:'#66c8ee',emissiveIntensity:.4,roughness:.1}),[...Array(60)].map(()=>({x:GAP[0]+rnd()*17,y:rnd()<.5?TOP+1.5+rnd()*.6:BOT-1.4+rnd()*8,z:.4,rx:.6+rnd(),rz:(rnd()-.5)*2,s:.4+rnd()*.7})));
 // ouvriers
 const wk=(list,sz=2)=>{const g=G(sc);g.add(...Z.people(sc,list.map(a=>[a[0],a[1]||-3,a[2]||0,sz]),1));g.b=[...g.children];return g};
 o.w1=wk([...Array(20)].map((_,i)=>[-41+i*4.3+rnd(),-1.6-rnd()*3]),1.25);o.w2=wk([[0,-1.5],[1.6,-3.5],[-1.5,-3],[3.5,-1.8]],2.1);
 const lm=new T.MeshBasicMaterial({color:'#ffe08a'});o.lp=G(sc);for(let i=0;i<20;i++)add(o.lp,new T.SphereGeometry(.24,8,6),lm,-41+i*4.3,-.5,-1,0);
 // lampes de tunnel
 o.tl=G(sc);for(let x=-146;x<150;x+=6)if(x<GAP[0]-1||x>GAP[1]-1)add(o.tl,new T.SphereGeometry(.32,8,6),lm,x,TOP-1.7,-4.6,0);
 // métro
 const side=Z.tex(1024,256,(g,w,h)=>{g.fillStyle='#f3ead2';g.fillRect(0,0,w,h);g.fillStyle='#2f7d57';g.fillRect(0,h*.55,w,h*.45);g.fillStyle='#e8b23a';g.fillRect(0,h*.53,w,8);for(let i=0;i<8;i++){const x=24+i*125;g.fillStyle='#ffe9a8';g.beginPath();g.roundRect(x,38,96,88,12);g.fill();g.strokeStyle='#22553c';g.lineWidth=6;g.stroke();g.fillStyle='rgba(60,40,30,.75)';for(const k of[28,66]){g.beginPath();g.arc(x+k,92,11,0,7);g.fill();g.fillRect(x+k-15,102,30,22)}if(i%3===1){g.strokeStyle='#1c4a33';g.lineWidth=5;g.strokeRect(x-6,28,108,h-44)}}});
 o.tr=G(sc);for(let i=0;i<4;i++){const c=G(o.tr,-i*17.2,0,0);const m=M('#fff',{map:side,roughness:.35,emissive:'#fff',emissiveMap:side,emissiveIntensity:.35}),e=M('#f3ead2',{roughness:.4});add(c,new T.BoxGeometry(16.4,5,4.2),[e,e,M('#e9e2d0'),e,m,m],0,3.2,0);add(c,new Z.RB(16.6,1.1,4.4,3,.4),M('#efe7d3'),0,5.9,0);for(const x of[-5.5,-3.6,3.6,5.5]){const w=add(c,new T.CylinderGeometry(.62,.62,4.3,14),M('#2a2d31'),x,.55,0);w.rotation.x=Math.PI/2}if(!i)for(const z of[-1.2,1.2])add(c,new T.SphereGeometry(.36,12,8),new T.MeshBasicMaterial({color:'#fff7d2'}),8.3,1.9,z,0)}o.tr.scale.setScalar(.98);
 // voie ferrée au-dessus
 o.rl=G(sc,0,6.2,-8);for(let i=0;i<50;i++)box(o.rl,.7,.25,4.4,ML('#6b4a30'),BX+3+i*2,0,0);for(const z of[-1.1,1.1])box(o.rl,102,.3,.22,M('#8b939b',{metalness:.7,roughness:.3}),BX+52,.25,z);
 o.st=G(o.rl);const bkc=M('#26313c',{roughness:.35}),rd=M('#c0392b',{roughness:.4}),gd=M('#d8a93a',{metalness:.5,roughness:.3});{const e=G(o.st);const b=add(e,new T.CylinderGeometry(1.5,1.5,7,24),bkc,-1,3.4,0);b.rotation.z=Math.PI/2;box(e,4,4.4,3.6,bkc,-6.2,1.5,0);box(e,4.6,.4,4.1,rd,-6.2,5.9,0);cyl(e,.4,.62,2,bkc,1.4,4.6,0);cyl(e,.6,.45,1,gd,-1.2,4.7,0);box(e,12,.8,3,rd,-2.6,1,0);for(const x of[-7,-3.8,-1,1.6])for(const z of[-1.3,1.3]){const w=add(e,new T.CylinderGeometry(1.05,1.05,.35,20),rd,x,1.2,z);w.rotation.x=Math.PI/2}for(let i=0;i<4;i++){const c=G(o.st,-15.5-i*11.5,0,0);box(c,10.6,4,3.6,ML(['#7a2f2a','#2f5d4a','#7a2f2a','#34507a'][i]),0,1.3,0);box(c,11,.5,4,ML('#e6dcc6'),0,5.3,0);for(let k=0;k<4;k++)box(c,1.6,1.5,3.7,new T.MeshBasicMaterial({color:'#ffe7a6'}),-3.7+k*2.5,3.1,0,0);for(const x of[-3.6,3.6])for(const z of[-1.3,1.3]){const w=add(c,new T.CylinderGeometry(.7,.7,.3,16),bkc,x,.8,z);w.rotation.x=Math.PI/2}}}
 // remorqueurs
 o.bt=[];for(let i=0;i<2;i++){const b=G(sc);const sh=new T.Shape();sh.moveTo(-6,-2.1);sh.lineTo(3,-2.1);sh.quadraticCurveTo(6.5,-1.4,7.5,0);sh.quadraticCurveTo(6.5,1.4,3,2.1);sh.lineTo(-6,2.1);const h=add(b,new T.ExtrudeGeometry(sh,{depth:2.2,bevelEnabled:false}),M(i?'#2b5f8f':'#c23b2e',{roughness:.5}),0,-.4,0);h.rotation.x=-Math.PI/2;box(b,5,2.4,2.6,M('#fbf4e4'),-1.4,1.8,0);box(b,5.6,.35,3.1,M('#e8b23a'),-1.4,4.2,0);cyl(b,.6,.6,3.2,bkc,-1.6,4.5,0);const fr=add(b,new T.TorusGeometry(.7,.24,8,16),ML('#2a2a2e'),2,1.1,2.2);o.bt.push(b)}
 o.rp=G(sc);for(const z of[-1,1]){const q=add(o.rp,new T.CylinderGeometry(.13,.13,1,6),ML('#5a4630'),0,0,0);q.zz=z}
 o.sm=Z.puffs(sc,40,{c:'#f4f1ea'});o.bub=Z.puffs(sc,50,{c:'#dff6ff'});o.dst=Z.puffs(sc,30,{c:'#c9a878'});
 // eau dans le tunnel
 o.tw=add(sc,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:'#2f9fd4',transparent:true,opacity:.6,depthWrite:false}),0,0,1.2,0);o.tw.renderOrder=6;
 o.q=Z.label('?',{f:220,c:'#ffc83d',dt:false});o.q.scale.set(14,14,1);o.q.renderOrder=9;sc.add(o.q);
 o.q2=Z.label('14 m',{f:150,c:'#fff',bg:'#d8432b',dt:false});o.q2.scale.setScalar(7);o.q2.position.set((GAP[0]+GAP[1])/2,TY+10.6,4);o.q2.renderOrder=9;sc.add(o.q2);
 o.ar=G(sc);const am=new T.MeshBasicMaterial({color:'#ffc83d'});add(o.ar,new T.CylinderGeometry(.28,.28,GAP[1]-GAP[0]-3,8),am,0,0,0,0).rotation.z=Math.PI/2;for(const a of[-1,1]){const c=add(o.ar,new T.ConeGeometry(1,2.4,14),am,a*(GAP[1]-GAP[0]-2.4)/2,0,0,0);c.rotation.z=-a*Math.PI/2}o.ar.position.set((GAP[0]+GAP[1])/2,TY+6,3);
 const A=C,gx=(GAP[0]+GAP[1])/2;
 S=[
 {a:0,f(t,p){const k=eio(c01((t-.15)/1.5));Object.assign(o.z,{n:5,ic:eo(c01((t-.9)/1.4)),rm:1,gp:0,train:-150+t*18});look([L(6,gx-6,k),L(34,-10,k),L(150,78,k)],[L(4,gx-5,k),L(4,-15,k),-6],L(48,46,k))}},
 {a:A[1],f(t,p){Object.assign(o.z,{n:0});look([L(-52,-40,p),L(34,30,p),L(62,56,p)],[2,3,-60],50)}},
 {a:A[2],f(t,p){Object.assign(o.z,{n:0,q:back(c01((t-.35)/.3)),train:-52});look([L(-8,6,p),L(4,0,p),L(158,146,p)],[0,-13,0],46)}},
 {a:A[3],f(t,p){const k=c01((t-1.0)/1.7);Object.assign(o.z,{n:0,dig:L(-GAP[0],-GAP[0]+15,eo(c01(t/1.0))),fw:eo(k),wx:1,leak:k>0?1:0});look([L(-36,-31,p),L(-6,-11,p)+(k>0&&k<1?Math.sin(t*60)*.25:0),L(66,56,p)],[-33,-14,-4],50)}},
 {a:A[4],f(t,p){Object.assign(o.z,{n:1,mode:'dry',bl:eo(c01(t/1.5))});look([L(-26,20,p),L(16,13,p),L(38,33,p)],[0,5.5,0],50)}},
 {a:A[5],f(t,p){Object.assign(o.z,{n:5,mode:'row',rt:t});look([L(-34,-20,p),L(46,40,p),L(96,88,p)],[2,-2,-4],50)}},
 {a:A[6],f(t,p){const h=(A[7]-A[6])*.52;if(t<h){const u=t/h;Object.assign(o.z,{n:1,mode:'tow',tx:L(-30,4,u)});look([L(-22,16,u),L(17,14,u),L(48,44,u)],[L(-16,10,u),2,-14],52)}else{const u=c01((t-h)/(A[7]-A[6]-h));Object.assign(o.z,{n:5,one:2,sink:L(TY+20,TY+13.6,eio(u)),bubs:1});look([L(-14,-6,u),L(4,-2,u),L(68,62,u)],[0,L(-4,-7,u),-4],50)}}},
 {a:A[7],f(t,p){Object.assign(o.z,{n:5,one:2,sink:TY+L(12.6,11.6,p),men:1,dust:1});look([L(-7,5,p),L(-13,-13.6,p),L(24,20,p)],[0,-16,-3],52)}},
 {a:A[8],f(t,p){Object.assign(o.z,{n:5,one:2,sink:TY+L(11.6,0,eio(c01(t/(A[9]-A[8]-.15)))),men:1,dust:1,rest:0});look([L(-22,-14,p),L(6,0,p),L(80,72,p)],[0,L(-11,-17,p),-2],46)}},
 {a:A[9],f(t,p){Object.assign(o.z,{n:5,m14:back(c01((t-.4)/.35))});look([L(gx-26,gx-4,eo(p)),L(-6,-12,p),L(84,60,eo(p))],[L(gx-20,gx,eo(p)),-19,0],46)}},
 {a:A[10],f(t,p){Object.assign(o.z,{n:5,rtrain:L(BX-14,BX+78,p)});look([L(gx-10,gx+10,p),L(20,16,p),L(62,56,p)],[gx+8,L(4,-2,p),-6],54)}},
 {a:A[11],f(t,p){Object.assign(o.z,{n:5,tb:t});look([L(gx-14,gx-7,p),L(-14,-17,p),L(40,33,p)],[gx-1,-20.5,0],50)}},
 {a:A[12],f(t,p){Object.assign(o.z,{n:5,tb:9,rm:L(.1,.45,p),frost:1});look([L(gx-7,gx,p),-18,L(27,23,p)],[gx,-20.5,0],50)}},
 {a:A[13],f(t,p){const k=c01(t/((A[14]-A[13])*.72));Object.assign(o.z,{n:5,tb:9,rm:L(.45,1,k),ic:eio(c01((k-.35)/.65)),day:Math.max(1,Math.round(k*40)),frost:1});look([L(gx-20,gx+13,eio(p)),L(-8,-15,p),L(52,44,p)],[gx,-20,-2],50)}},
 {a:A[14],f(t,p){Object.assign(o.z,{n:5,ic:1,gp:eio(c01(t/(A[15]-A[14]-.2))),crew:1,chip:1});look([L(gx-20,gx-4,p),L(-15,-18,p),L(44,36,p)],[L(gx-5,gx,p),-20.5,-2],50)}},
 {a:A[15],f(t,p){Object.assign(o.z,{n:5,gp:1,train:L(-10,96,p)});look([L(-6,56,p),L(-9,-14,p),L(74,58,p)],[L(2,60,p),-15,-4],50)}},
 {a:A[16],f(t,p){Object.assign(o.z,{n:5,gp:1,up:eio(c01((t-.3)/1.7)),train:20});look([L(-60,-46,p),L(26,22,p),L(88,80,p)],[-22,1,-20],50)}},
 {a:A[17],f(t,p){Object.assign(o.z,{n:5,gp:1,up:1,fl:eo(c01(t/1.8)),train:24});look([L(14,6,p),L(-6,-2,p),L(74,108,p)],[L(12,4,p),L(-19,-12,p),-4],48)}}];S.end=d.dur}
const O=new T.Object3D();
export function render(t){const[s,i,e]=Z.shotAt(S,t),lt=t-s.a,p=c01(lt/(e-s.a));const z=o.z={n:0,ic:0,rm:0,gp:0,train:null,q:0,dig:null,fw:0,mode:0,one:-1,sink:TY,up:0,fl:0,tb:-1,m14:0};s.f(lt,p);
 const sf=z.mode;const wy=z.up*7.6;o.wt.offset.set(t*.02,t*.012);o.top.position.y=wy;o.fl.visible=z.up>.7;o.fl.position.y=wy+.02;
 o.wf.visible=true;const wx=z.up>.7?300:2*BX-2.6;o.wf.scale.set(wx,wy-BED,1);o.wf.position.y=(wy+BED)/2;
 // caissons
 const clipz=!sf;o.cm.forEach(m=>m.clippingPlanes=clipz?[cp([0,0,-1],.25)]:null);o.fs.forEach(f=>f.visible=!!sf);
 for(let j=0;j<5;j++){const c=o.cais[j];let on=j<z.n,y=TY,x=-GAP[0]+j*LENX()+.12,zz=0,sx=1;c.rotation.y=0;c.scale.set(1,1,1);
  if(z.one>=0){on=j===z.one||(j<z.one);if(j===z.one)y=z.sink}
  if(sf==='dry'){on=j===2;y=6.9+(TY-BOT);zz=-13;x=-8;c.scale.x=Math.max(.02,z.bl)}
  if(sf==='tow'){on=j===2;x=z.tx-8.6;y=3.4;zz=-26}
  if(sf==='row'){const k=c01((z.rt-j*.22)/.35);on=k>0;y=3.4+(1-back(k))*18;zz=-14-(j%2)*0;x=-GAP[0]+j*LENX()+.12}
  if(sf==='row')c.scale.x=.87;c.visible=on;c.position.set(x,y,zz);
  const yb=on&&!sf?y+(BOT-TY):99,yt=on&&!sf?y+(TOP-TY):99;o.un[j].material.clippingPlanes[0].constant=Math.min(yb,BED+.01);o.un[j].visible=yb>BOT+.05;o.ov[j].material.clippingPlanes[0].constant=-yt;o.ov[j].visible=yt<BED;}
 o.lb.visible=z.n===5&&z.one<0&&!sf;
 // chantier à sec : plateforme
 o.pl??=(()=>{const g=G(sc);box(g,60,1.2,34,ML('#c9ab7a'),0,5.6,-14);for(const x of[-24,24])for(const q of[-6,-22]){box(g,.9,26,.9,ML('#8a5c34'),x,6.8,q)}for(const q of[-6,-22])box(g,50,.9,.9,ML('#8a5c34'),0,32,q);g.add(...Z.people(sc,[...Array(16)].map(()=>[(rnd()-.5)*46,rnd()<.6?-3+rnd()*4:-24,6.8,1.9]),1));return g})();o.pl.visible=sf==='dry';
 const u=i=>o.un[i];
 // tunnel amorcé à gauche (l'eau rentre)
 o.dg??=(()=>{const g=G(sc);const b=add(g,new T.BoxGeometry(1,9.6,.1),ML('#33241a'),0,0,0);return g})();o.dg.visible=z.dig!=null;if(z.dig!=null){const w=z.dig+GAP[0];o.dg.position.set(-GAP[0]+w/2,(TH[0]+TOP)/2-.4,.12);o.dg.scale.x=Math.max(.01,w);}
 // trou gelé
 const fx=L(GAP[0],GAP[1],z.gp);o.gt.visible=z.gp>0;o.gx[0].visible=z.gp<1;o.gx[0].material.clippingPlanes[0].constant=-fx;o.gb.visible=z.gp>0;
 o.ice.visible=z.ic>0;o.im.opacity=.93*z.ic;o.imc.constant=-(z.gp>0?fx:-999);if(z.gp>=1)o.ice.visible=false;
 o.cry.visible=z.ic>.6&&z.gp<.02;
 o.tub.forEach((q,j)=>{const k=z.tb<0?0:eo(c01((z.tb-.15-j*.28)/.4));q.visible=k>0&&z.gp===0;q.position.x=L(GAP[0]-24,(GAP[0]+GAP[1])/2,k)});
 o.rim.forEach((q,j)=>{q.visible=z.rm>0&&z.ic<1;const r=.35+z.rm*1.5*(1+.08*Math.sin(t*3+j));q.scale.set(r,1,r)});
 // métro
 o.tr.visible=z.train!=null;if(z.train!=null)o.tr.position.set(z.train,TH[0]+1.15,-2.6);o.tl.visible=!sf;
 o.lt.children.forEach(c=>c.visible=!sf);
 // ouvriers
 const bb=(g,x,y,zz=0)=>{g.position.set(x,y+Math.abs(Math.sin(t*9))*.12,zz);g.rotation.z=0};
 o.w1.visible=!!z.men&&false;o.lp.visible=!!z.men;const yc=(z.one>=0?z.sink:TY)+(BOT-TY);o.lp.position.y=yc+2.4;
 o.w3??=(()=>{const g=G(sc);g.add(...Z.people(sc,[-6.6,-4.4,-2.1,.4,2.6,4.9,6.8].map((x,k)=>[x,-1.2-(k%3)*1.4,0,1.18]),1));for(const x of[-5.4,-1,3.8]){const m=add(g,new T.ConeGeometry(1.2,.9,10),ML('#8a6a48'),x,.4,-1.4)}return g})();o.w3.visible=!!z.men;o.w3.position.y=yc+.05+Math.abs(Math.sin(t*8))*.1;
 o.w2.visible=!!z.crew||z.dig!=null;if(z.crew)bb(o.w2,fx-4.6,TH[0]+1.2,1.6);if(z.dig!=null)bb(o.w2,Math.max(-GAP[0]-10,z.dig-5)-(z.fw>0?z.fw*22:0),TH[0]+1.2,1.6);
 // eau du tunnel
 let tw=0,x0=-150,x1=150;if(z.wx){tw=z.fw;x1=z.dig}if(z.fl)tw=z.fl;o.tw.visible=tw>.01;const hh=tw*(TOP-TH[0]-1.6);o.tw.scale.set(x1-x0,hh,1);o.tw.position.set((x0+x1)/2,TH[0]+.9+hh/2,z.wx?1.9:.7);
 // sprites
 o.bub.forEach((m,j)=>{const a=m.r;let on=0;if(z.leak){const q=(t*1.6+a[0])%1;on=1;m.position.set(z.dig-1+a[1]*3-q*q*16*a[3],TOP-1-q*7*(.4+a[2]),2.2);m.scale.setScalar(1.5+q*3.4);m.material.opacity=.85*(1-q)}else if(z.bubs){const q=(t*.8+a[0])%1;on=1;m.position.set(-9+a[1]*18,z.sink+6+q*12,1);m.position.y=Math.min(m.position.y,-.3);m.scale.setScalar(.7+a[2]*1.6);m.material.opacity=.8*(1-q)}else if(z.fl&&z.fl<1){const q=(t*1.2+a[0])%1;on=1;m.position.set(-30+a[1]*90,o.tw.position.y+hh/2+q*1.4,2);m.scale.setScalar(1.4+q*2);m.material.opacity=.6*(1-q)}else if(z.frost||i===0&&z.ic>.2){const q=(t*.35+a[0])%1;on=1;m.position.set(GAP[0]-3+a[1]*23,BOT+a[2]*16-q*2,2.4+a[3]*2);m.scale.setScalar(1.6+q*4);m.material.opacity=.38*Math.sin(q*3.14)}else if(sf==='tow'){const q=(t*1.1+a[0])%1;on=1;m.position.set(z.tx-11-q*11,.4,-26+(a[1]-.5)*17);m.scale.setScalar(1.6+q*3);m.material.opacity=.7*(1-q)}m.visible=!!on});
 o.dst.forEach((m,j)=>{const a=m.r;m.visible=!!(z.dust||z.crew);if(!m.visible)return;const q=(t*1.3+a[0])%1;if(z.dust){m.position.set(-8+a[1]*16,yc+.4+q*1.2,1);m.scale.setScalar(.8+q*1.6)}else{m.material.color.set('#dff5ff');m.position.set(fx-1+a[1]*1.5-q*3,TH[0]+2+a[2]*7,2);m.scale.setScalar(1+q*2.6)}m.material.opacity=.45*(1-q)});
 // remorqueurs, fumées
 o.bt.forEach((b,j)=>{const tow=sf==='tow';b.visible=tow||(!z.up&&j===0&&!z.leak);if(tow)b.position.set(z.tx+26,.4+Math.sin(t*4+j)*.2,-26+(j?-6:6));else b.position.set(-30+((t*5)%60),.4+Math.sin(t*3)*.15,-46)});
 o.rp.visible=sf==='tow';if(o.rp.visible)o.rp.children.forEach(q=>{const a=new T.Vector3(z.tx+8.4,3,-26+q.zz*4),b=new T.Vector3(z.tx+20.5,2,-26+q.zz*6);q.position.copy(a).lerp(b,.5);q.scale.y=a.distanceTo(b);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())});
 o.st.visible=!z.up;const rx=z.rtrain??(BX+20+((t*9)%130));o.st.position.x=rx;const cut=rx;o.st.children.forEach(c=>c.visible=rx+c.position.x>BX+4&&rx+c.position.x<148);
 o.sm.forEach((m,j)=>{const a=m.r,q=(t*.9+a[0])%1;m.visible=true;if(j<20){m.visible=o.st.visible&&o.st.children[0].visible;m.position.set(rx+1.4-q*13,13+q*7+a[1],-8);m.scale.setScalar(1.6+q*5.5)}else{const b=o.bt[j%2];m.visible=b.visible;m.position.set(b.position.x-1.6-q*8,8+q*6,b.position.z);m.scale.setScalar(1.2+q*3.6)}m.material.opacity=.8*(1-q)});
 o.q.visible=z.q>0;if(z.q>0){o.q.scale.set(15*z.q,15*z.q,1);o.q.position.set(0,TY+6,5)}
 o.q2.visible=o.ar.visible=z.m14>0;o.q2.scale.setScalar(4.6*Math.max(.01,z.m14));o.ar.scale.x=Math.max(.01,z.m14);
 sc.sunAt(i===10||z.ic||z.tb>=0||z.m14?40:0,-4,-10);
 Z.frame(sc,t,()=>{if(i===0)Z.hookBox(['Ils ont *congelé*','le sol de Paris.'],1-seg(t,C[1]-.1,C[1]+.1));if(i===1)Z.big('1905',420,230,eo(c01(lt/.2)),'#ffc83d');
  if(i===5)Z.big(''+Math.min(5,1+Math.floor(lt/.22)),420,260,1,'#ffc83d');if(i===12)Z.big('-24°',430,280,c01(lt/.18),'#9be7ff');if(i===13)Z.big('JOUR '+z.day,430,150,1,'#9be7ff');if(i===15)Z.big('1910',420,230,eo(c01(lt/.2)),'#ffc83d');if(i===16)Z.chip('17 JOURS PLUS TARD');
  if(i===17)Z.sign('Tu le savais ?',seg(t,D.voice-.5,D.voice-.2));const tr=[4,15,16].includes(i)?.12:.06;Z.flash(i&&lt<tr?.35*(1-lt/tr):0)})}
const LENX=()=>2*GAP[0]/5;
