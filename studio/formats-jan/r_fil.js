import * as Z from './lib.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,ny,C,S,o={},D;const HC=62;
const tower=(p,x,st,dk)=>{const g=G(p,x,0,0);box(g,13.5,66,13.5,st);for(const s of[-1,1])for(const v of[-1,1]){box(g,2.6,67,2.6,st,s*6.6,0,v*6.6);cyl(g,.5,.05,3,st,s*6.9,68.1,v*6.9,8)}
 for(const y of[14.5,31,45.5,64.5])box(g,15.6,1.1,15.6,M('#f4e7cc'),0,y,0);box(g,15.2,2.2,15.2,st,0,66,0);for(let i=0;i<14;i++)for(const s of[-1,1]){box(g,.35,1.6,.25,dk,-6.4+i*.99,66.3,s*7.65,0);box(g,.25,1.6,.35,dk,s*7.65,66.3,-6.4+i*.99,0)}
 for(const q of[0,1,2,3]){const f=G(g);f.rotation.y=q*Math.PI/2;for(const s of[-1,1]){box(f,2.7,15.5,.5,dk,s*2.45,47.5,6.75,0);const a=add(f,new T.CylinderGeometry(1.35,1.35,.5,20),dk,s*2.45,63,6.76,0);a.rotation.x=Math.PI/2;for(let i=0;i<13;i++)box(f,2.6,.18,.5,M('#8d8069'),s*2.45,48+i*1.18,6.98,0);for(const u of[-1.75,1.75])cyl(f,.22,.22,15.5,M('#f4e7cc'),s*2.45+u,47.5,7.0,8)}
  for(let i=0;i<7;i++){cyl(f,.2,.2,8.5,M('#f4e7cc'),-5.4+i*1.8,33.5,7.1,8)}box(f,12,9.5,.3,M('#b9a888'),0,33,6.75,0);for(const s of[-1,1])box(f,2.2,9,.4,dk,s*2.2,18,6.72,0)}return g};
export async function init(d){D=d;C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(77);Z.skipCap(1);
 sc=Z.world({R:70,near:230,far:900,bot:'#dbeefb',nb:.15});const st=M('#e9d9b8',{roughness:.85}),dk=ML('#39332d');
 const pv=Z.tex(1024,1024,(g,w)=>{g.fillStyle='#d3c8b2';g.fillRect(0,0,w,w);for(let y=0;y<w;y+=32)for(let x=(y/32%2)*32;x<w;x+=64){g.fillStyle=`rgba(${rnd()<.5?'120,100,70':'255,250,235'},.22)`;g.fillRect(x+1,y+1,62,30)}},14,14);
 const gr=add(sc,new T.PlaneGeometry(900,900),ML('#fff',{map:pv}));gr.rotation.x=-Math.PI/2;
 o.nd=G(sc);tower(o.nd,-14,st,dk);tower(o.nd,14,st,dk);box(o.nd,15,45,12,st,0,0,0);box(o.nd,16,1.1,14,M('#f4e7cc'),0,45,0);for(let i=0;i<9;i++)cyl(o.nd,.22,.22,8.5,M('#f4e7cc'),-6.4+i*1.6,33.5,6.6,8);
 const rs=add(o.nd,new T.TorusGeometry(4.8,.55,12,48),M('#f4e7cc'),0,23.5,6.4);add(o.nd,new T.CircleGeometry(4.7,48),M('#3f5f9a',{roughness:.2,emissive:'#273f77',emissiveIntensity:.5}),0,23.5,6.2);for(let i=0;i<12;i++){const b=add(o.nd,new T.BoxGeometry(.22,9.4,.3),M('#f4e7cc'),0,23.5,6.35);b.rotation.z=i*Math.PI/12}for(const r of[1.5,3.1])add(o.nd,new T.TorusGeometry(r,.16,8,36),M('#f4e7cc'),0,23.5,6.4);
 for(const x of[-14,0,14]){box(o.nd,8,11,1,M('#cdbb96'),x,0,6.6);const s=new T.Shape([[-3,0],[3,0],[3,6.5],[0,10],[-3,6.5]].map(a=>new T.Vector2(...a)));add(o.nd,new T.ShapeGeometry(s),ML('#5a3a24'),x,0,7.2,0)}for(let i=0;i<28;i++)cyl(o.nd,.35,.3,2.6,st,-20.2+i*1.5,15.6,7.4,6);
 box(o.nd,14,33,96,st,0,0,-54);box(o.nd,38,17,92,st,0,0,-54);const rf=add(o.nd,(()=>{const s=new T.Shape([[-7.6,0],[7.6,0],[0,12]].map(a=>new T.Vector2(...a)));return new T.ExtrudeGeometry(s,{depth:96,bevelEnabled:false})})(),ML('#7f93a5'),0,33,-102);box(o.nd,46,33,14,st,0,0,-48);cyl(o.nd,2,1.6,8,ML('#6f8496'),0,42,-48,8);cyl(o.nd,1.5,.05,38,ML('#6f8496'),0,50,-48,8);
 for(let i=0;i<9;i++)for(const s of[-1,1]){const b=box(o.nd,14,.9,1.1,st,s*15,22,-16-i*9.4);b.rotation.z=-s*.75;box(o.nd,1.4,26,2,st,s*22.5,0,-16-i*9.4)}
 o.nd.position.z=-7.7;
 // ville
 const sk=(x,z)=>(Math.abs(x)<44&&z>-120&&z<88)||Math.abs(z-(-150))<22||(Math.abs(x+95)<22)||(Math.abs(z-112)<20);Z.blocks(sc,-330,-420,330,330,{skip:sk,bw:33,bd:28,st:12});
 const wt=Z.waterTex();wt.repeat.set(12,1);o.wt=wt;const sm=M('#fff',{map:wt,roughness:.25});const r1=add(sc,new T.PlaneGeometry(900,30),sm,0,.25,112,0);r1.rotation.x=-Math.PI/2;const w2=wt.clone();w2.repeat.set(1,12);const r2=add(sc,new T.PlaneGeometry(30,900),M('#fff',{map:w2,roughness:.25}),-95,.2,0,0);r2.rotation.x=-Math.PI/2;for(const x of[-40,20])box(sc,9,1.6,34,M('#e4d8bd'),x,1.6,112);for(const s of[-1,1])box(sc,900,1.8,1.2,M('#e4d8bd'),0,0,112+s*15.5);
 Z.trees(sc,[...Array(26)].map((_,i)=>[(i%2?-1:1)*(34+rnd()*4),-26+Math.floor(i/2)*4.4,1.3]));
 o.cr=[];for(let i=0;i<520;i++){const a=rnd()*6.28,r=7+Math.pow(rnd(),.7)*34;const x=Math.cos(a)*r*.85,z=25+Math.sin(a)*r*.62;if(z>2.5)o.cr.push([x,z,0,1.25])}o.cp=Z.people(sc,o.cr);
 // bras levés de la foule
 o.arm=new T.InstancedMesh(new T.CapsuleGeometry(.07,.6,3,6),ML('#e9b58f'),o.cr.length*2);o.arm.frustumCulled=false;sc.add(o.arm);
 // câble
 const cb=M('#4a5058',{metalness:.5,roughness:.35});o.cab=G(sc,0,HC,0);o.cl=add(o.cab,new T.CylinderGeometry(.04,.04,15.4,12),cb);o.cl.rotation.z=Math.PI/2;for(const s of[-1,1])for(const v of[-1,1]){const b=add(o.cab,new T.CylinderGeometry(.018,.018,9,6),cb,s*3.6,-2.0,v*3.5);b.rotation.x=v*1.05}
 // pieds + balancier (vue subjective : on marche vers +x)
 o.pov=G(sc);const sh=M('#efe3cc',{roughness:.6}),pt=M('#23262e');const ft=(z)=>{const g=G(o.pov);add(g,new Z.RB(.36,.1,.14,3,.045),sh,.09,.09,0);add(g,new Z.RB(.2,.09,.115,3,.04),sh,-.0,.16,0);const l=add(g,new T.CylinderGeometry(.062,.085,.62,16),pt,-.12,.46,0);l.rotation.z=.32;return g};o.f1=ft();o.f2=ft();o.pole=add(o.pov,new T.CylinderGeometry(.022,.022,7.4,10),M('#d9a441',{roughness:.4}),.42,1.02,0);o.pole.rotation.x=Math.PI/2;for(const s of[-1,1]){const h=add(o.pov,new T.SphereGeometry(.055,14,10),M('#e9b58f'),.42,1.02,s*.36);h.scale.set(1,1.1,1.5);const a=add(o.pov,new T.CylinderGeometry(.05,.045,.5,10),pt,.24,1.12,s*.36);a.rotation.z=1.2}
 // funambule vu de l'extérieur
 o.man=G(sc);const bk=M('#1d1e24');const mp=o.man;o.mb=G(mp);add(o.mb,new T.CapsuleGeometry(.17,.42,6,14),bk,0,1.12,0);add(o.mb,new T.SphereGeometry(.125,18,14),M('#e9b58f'),0,1.62,0);add(o.mb,new T.SphereGeometry(.14,18,12,0,6.3,0,1.6),M('#9a5a2c'),0,1.645,-.01);o.l1=add(o.mb,new T.CapsuleGeometry(.075,.68,5,10),bk,.16,.46,0);o.l2=add(o.mb,new T.CapsuleGeometry(.075,.68,5,10),bk,-.16,.46,0);o.l1.rotation.z=.32;o.l2.rotation.z=-.32;for(const s of[-1,1]){const a=add(o.mb,new T.CapsuleGeometry(.05,.48,4,8),bk,.12,1.18,s*.3);a.rotation.x=s*.95}const mpol=add(o.mb,new T.CylinderGeometry(.03,.03,7.6,8),M('#d9a441'),.2,1.02,0);mpol.rotation.x=Math.PI/2;
 // policiers sur la tour d'arrivée
 o.cop=G(sc,8.6,68.2,-2.6);for(const s of[-1,1]){const g=G(o.cop,.6,0,s*.85);const nv=M('#1f3157');add(g,new T.CapsuleGeometry(.27,.6,6,14),nv,0,1.15,0);for(const q of[-.12,.12])add(g,new T.CapsuleGeometry(.1,.55,4,8),nv,0,.4,q);add(g,new T.SphereGeometry(.18,18,14),M('#e9b58f'),0,1.87,0);cyl(g,.215,.21,.17,nv,0,1.95,0,20);const v=add(g,new T.CylinderGeometry(.26,.26,.03,20),M('#111'),-.1,1.97,0);for(const q of[-1,1]){const a=add(g,new T.CapsuleGeometry(.08,.5,4,8),nv,-.12,1.2,q*.34);a.rotation.z=-.7}for(const y of[.95,1.15,1.35])add(g,new T.SphereGeometry(.03,8,6),M('#e7c35a'),-.27,y,0)}
 // copains la nuit
 o.nt=G(sc);for(const[x,z]of[[-8.9,-2.1],[-10.2,-2.4],[9,-2.2]]){const q=G(o.nt,x,67.2,z);Z.people(q,[[0,0,0,1.05]],1)}o.stars=[];const sg=new T.BufferGeometry(),sp=[];for(let i=0;i<500;i++){const a=rnd()*6.28,e=.08+rnd()*1.3;sp.push(Math.cos(a)*Math.cos(e)*1100,Math.sin(e)*1100,Math.sin(a)*Math.cos(e)*1100)}sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));o.sf=new T.Points(sg,new T.PointsMaterial({color:'#fff',size:5,sizeAttenuation:true,fog:false}));sc.add(o.sf);o.moon=add(sc,new T.SphereGeometry(36,32,24),new T.MeshBasicMaterial({color:'#fff3d0',fog:false}),-190,560,-900,0);
 o.pf=Z.puffs(sc,30,{});
 // New York 1974
 ny=Z.world({R:240,near:500,far:1900,bot:'#e6eef4',top:'#5f9fd8',nb:.4});const tw=Z.tex(256,1024,(g,w,h)=>{g.fillStyle='#d6dade';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='#6b7680';g.fillRect(x,0,3.4,h)}for(const y of[.33,.66,.97]){g.fillStyle='#59636c';g.fillRect(0,h*y,w,14)}});const tm=ML('#fff',{map:tw});for(const s of[-1,1]){const a=box(ny,63,415,63,tm,s*53,0,s*18);box(ny,64,3,64,ML('#c5cace'),s*53,415,s*18)}
 const wtx=['#c9a27c','#b7bcc2','#a88768','#d8cdb8','#8f9aa6'].map(c=>Z.tex(128,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let y=6;y<h;y+=16)for(let x=6;x<w;x+=16){g.fillStyle=rnd()<.15?'#ffe9ae':'#4a5866';g.fillRect(x,y,9,10)}},2,3)).map(m=>ML('#fff',{map:m}));for(let i=0;i<170;i++){const x=(rnd()-.5)*1300,z=(rnd()-.5)*1300;if(Math.abs(x)<130&&Math.abs(z)<110)continue;box(ny,34+rnd()*26,50+Math.pow(rnd(),2)*190,34+rnd()*26,wtx[i%5],x,0,z)}const ng=add(ny,new T.PlaneGeometry(1500,1500),ML('#8f9297'));ng.rotation.x=-Math.PI/2;const nw=add(ny,new T.PlaneGeometry(6000,6000),ML('#4f8fb8'),0,-1,0);nw.rotation.x=-Math.PI/2;
 o.nc=G(ny,0,417,0);const l=add(o.nc,new T.CylinderGeometry(.35,.35,66,8),M('#20242a'));l.rotation.z=Math.PI/2;l.rotation.y=-.3;o.nm=o.man.clone(true);o.nm.scale.setScalar(7);ny.add(o.nm);
 const pov=(x,t,o2={})=>{o.pv=x;const sw=Math.sin(t*2.1)*(o2.s??.03);look([x-.3,HC+1.75,-.14+sw*2],[x+(o2.f??.75),HC+(o2.y??0),.06+(o2.f>1?.5:0)+sw],o2.v??66,sw*1.4+(o2.r||0))};
 const A=C;S=[
 {a:0,f(t,p){const k=eio(c01(.42+t/.8));o.pv=-4.6+t*.35;look([o.pv-.3,HC+1.75,-.14],[o.pv+L(5,.5,k),HC+L(1.2,0,k),L(.6,.08,k)],L(64,80,k),Math.sin(t*3)*.03)}},
 {a:A[1],f(t,p){look([L(26,-14,eio(p)),L(82,70,p),L(56,38,p)],[0,60,0],50);o.mx=-3+p}},
 {a:A[2],f(t,p){o.mx=null;pov(-2.6+t*.25,t,{f:.5,v:L(50,58,p)})}},
 {a:A[3],f(t,p){pov(-2.0,t,{f:.42,v:L(58,92,ei(p)),r:p*.25});}},
 {a:A[4],f(t,p){o.mx=-1;look([L(-52,-30,p),L(6,14,p),L(86,80,p)],[0,L(34,46,p),0],50)}},
 {a:A[5],f(t,p){o.mx=-1+p*.8;look([L(4.6,3.2,p),HC+L(1.9,1.7,p),L(5.2,3.9,p)],[o.mx+.1,HC+1.15,0],44)}},
 {a:A[6],n:1,f(t,p){o.cabk=eio(c01((t-.4)/1.4));look([L(-20,14,eio(p)),L(76,71,p),L(27,24,p)],[0,64,0],50)}},
 {a:A[7],f(t,p){o.mx=-.5;look([L(-3,3,p),L(74,86,p),L(20,30,p)],[0,58,-4],54)}},
 {a:A[8],f(t,p){o.up=1;o.mx=0;look([L(-3,2,p),L(4.4,3.4,p),L(42,38,p)],[0,L(7,30,eio(c01((t-.5)/.8))),L(24,4,eio(c01((t-.5)/.8)))],58)}},
 {a:A[9],f(t,p){o.wind=1;pov(.4,t,{s:.10,f:2.6,y:.4,v:72})}},
 {a:A[10],f(t,p){o.sh=1;pov(.7,t*2.2,{s:.13,f:.55,v:64})}},
 {a:A[11],f(t,p){o.mx=1;o.lie=eio(c01((t-.45)/.6));look([1+L(2.6,-1.6,p),HC+L(2.4,3.4,p),L(4.2,3.6,p)],[1,HC+L(1,.3,o.lie),0],46)}},
 {a:A[12],f(t,p){o.up=1;o.clap=1;o.mx=1;o.lie=1;look([L(-9,-3,p),L(3.2,5,p),L(29,31,p)],[L(-2,0,p),L(3,3.4,p),18],56)}},
 {a:A[13],f(t,p){o.mx=L(2.5,4.6,p);look([L(3.2,4.4,p),L(70.5,70.2,p),L(-3.2,-2.9,p)],[9.2,69.1,-2.6],50)}},
 {a:A[14],f(t,p){o.mx=L(3,5,p);look([L(12,34,eo(p)),L(70,104,eo(p)),L(18,62,eo(p))],[0,58,0],48)}},
 {a:A[15],y:1,f(t,p){look([L(-240,-150,p),L(330,430,p),L(520,330,p)],[0,L(270,380,p),0],46)}},
 {a:A[16],y:1,f(t,p){o.nx=L(-14,10,p);look([L(60,-6,eio(p)),L(470,452,p),L(130,66,p)],[o.nx,L(410,418,p),0],50)}}];S.end=d.dur}
const O=new T.Object3D();
export function render(t){const[s,i,e]=Z.shotAt(S,t),lt=t-s.a,p=c01(lt/(e-s.a));Object.assign(o,{pv:null,mx:null,cabk:1,up:0,clap:0,lie:0,wind:0,sh:0,nx:-10});s.f(lt,p);
 o.pov.visible=o.pv!=null;if(o.pv!=null){const w=t*2.4;o.pov.position.set(o.pv,HC,0);o.f1.position.set(.12+Math.max(0,Math.sin(w))*.10,Math.max(0,Math.cos(w))*.05,0);o.f2.position.set(-.30+Math.max(0,-Math.sin(w))*.08,Math.max(0,-Math.cos(w))*.05,.0);const r=Math.sin(t*2.1)*(.05+.12*(o.wind||o.sh));o.pole.rotation.x=Math.PI/2+r}
 o.man.visible=o.mx!=null;if(o.mx!=null){o.man.position.set(o.mx,HC+.06,0);o.mb.rotation.z=o.lie*Math.PI/2;o.mb.position.set(o.lie*.8,o.lie*.15,0);o.mb.rotation.x=Math.sin(t*2)*.03;const k=Math.sin(t*4)*.3*(1-o.lie);o.l1.rotation.z=.32*(1-o.lie*.8)+k*.3;o.l2.rotation.z=-.32*(1-o.lie*.8)-k*.3}
 o.nm.position.set(o.nx,417.4,-o.nx*.3);
 o.cl.scale.y=Math.max(.01,o.cabk);o.cl.position.x=-7.7*(1-o.cabk);o.cl.position.z=o.sh?Math.sin(t*11)*.05:0;o.cop.visible=i===13;
 const nt=!!s.n;o.nt.visible=nt;o.sf.visible=o.moon.visible=nt;const u=sc.sky.material.uniforms;u.a.value.set(nt?'#0a1a46':'#3f97e0');u.b.value.set(nt?'#4a66b0':'#dbeefb');sc.fog.color.set(nt?'#3a529a':'#dbeefb');sc.hemi.intensity=nt?.85:1.75;sc.hemi.color.set(nt?'#8fb0ff':'#dcefff');sc.sun.intensity=nt?1.5:3.3;sc.sun.color.set(nt?'#a9c4ff':'#fff0d2');
 sc.sunAt(0,i===12||i===8?0:30,i===12||i===8?22:0);
 const n=o.cr.length;o.arm.visible=!!o.clap||!!o.up;if(o.arm.visible){o.cr.forEach(([x,z],j)=>{const c=Math.abs(Math.sin(t*9+j))*.16;for(const q of[-1,1]){O.position.set(x+q*(o.clap?.07+c:.3),2.15+(o.clap?.25:-.35),z-.12);O.rotation.set(o.clap?-.35:.2,0,o.clap?-q*(.1+c):q*.25);O.scale.setScalar(1.15);O.updateMatrix();o.arm.setMatrixAt(j*2+(q>0?1:0),O.matrix)}});o.arm.instanceMatrix.needsUpdate=true}
 o.pf.forEach((m,j)=>{const w=o.wind||o.sh;m.material.opacity=w?.5:0;if(w){const k=((t*.9+m.r[0])%1);m.position.set((o.pv||0)+m.r[1]*16-3,HC-4+m.r[2]*8,L(16,-16,k));m.scale.set(9,1.6,1)}});o.wt.offset.x=t*.02;
 Z.frame(s.y?ny:sc,t,()=>{if(i===0)Z.hookBox(['Tu es *ici.*','Ne tombe pas.'],1-seg(t,A_(1)-.1,A_(1)+.02));if(i===1)Z.chip('NOTRE-DAME DE PARIS');if(i===4)Z.big('1971',470,230,seg(lt,0,.2),'#ffc83d');if(i===6)Z.chip('LA NUIT D’AVANT');if(i===7)Z.big('10:00',470,230,back(seg(lt,0,.25)),'#ffc83d');if(i===15)Z.big('1974',470,230,seg(lt,0,.2),'#ffc83d');if(i===16)Z.sign('Tu l’aurais fait ?',seg(t,D.voice-.6,D.voice-.3));Z.flash(i&&lt<.08?.3*(1-lt/.08):0)})}
const A_=i=>C[i];
