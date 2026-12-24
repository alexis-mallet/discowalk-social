import * as Z from './lib.js';import * as Q from './pmap.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,C,S,o={},D;
export async function init(d){D=d;C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(41);Z.skipCap(1);
 sc=Q.base({R:100});const cu=[Q.W1,Q.W2,Q.W3,Q.W4].map(w=>Q.curve(w)),pl=cu.map(c=>Q.poly(c));o.cu=cu;
 const inn=(i,x,z)=>Q.inside(pl[i],x,z);const old={cs:['#e9cfa6','#d9b98c','#f0dcb8','#cfae82'],rc:['#b5573a','#a34b32','#c56a48','#8d5a44'],rh:.6};
 o.h=[Q.houses(sc,(x,z)=>inn(0,x,z),1.0,{...old,h:.8}),Q.houses(sc,(x,z)=>inn(1,x,z)&&!inn(0,x,z),1.15,{...old,h:.8}),Q.houses(sc,(x,z)=>inn(2,x,z)&&!inn(1,x,z),1.7,{h:1.1}),Q.houses(sc,(x,z)=>inn(3,x,z)&&!inn(2,x,z),2.0,{h:1.1})];
 // périph
 o.pc=new T.CatmullRomCurve3(cu[3].getSpacedPoints(60).slice(0,60).map(v=>new T.Vector3((v.x+8)*1.075-8,0,(v.z-0)*1.09)),true);o.po=o.pc.getSpacedPoints(120).map(v=>[v.x,v.z]);
 o.h.push(Q.houses(sc,(x,z)=>!Q.inside(o.po,x,z)&&Math.hypot((x+8)*.8,z)<78&&Math.min(...o.po.map(q=>Math.hypot(q[0]-x,q[1]-z)))>3,2.9,{h:1.25}));
 const rt=Z.tex(128,256,(g,w,h)=>{g.fillStyle='#565b63';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(4,0,4,h);g.fillRect(w-8,0,4,h);g.fillStyle='#f0c33c';g.fillRect(w/2-3,0,6,h);g.fillStyle='rgba(255,255,255,.9)';for(const x of[.27,.73])for(let y=0;y<h;y+=64)g.fillRect(w*x,y,4,34)});
 o.road=Q.ribbon(sc,o.pc,4.6,ML('#fff',{map:rt}),.28,600);
 const n=300,cc=['#e23b3b','#f4f4f0','#2f6fb5','#f5c21b','#30343c','#d8dde2','#3f9a63'];o.nc=n;o.cars=new T.InstancedMesh(new Z.RB(1.25,.55,.68,2,.14),M('#fff',{roughness:.35}),n);o.cc=[];for(let i=0;i<n;i++){o.cars.setColorAt(i,new T.Color(cc[Math.floor(rnd()*7)]));o.cc.push([rnd(),i%4,.8+rnd()*.4])}o.cars.castShadow=true;o.cars.frustumCulled=false;sc.add(o.cars);o.top=new T.InstancedMesh(new Z.RB(.64,.36,.58,2,.1),M('#26323e',{roughness:.2}),n);o.top.frustumCulled=false;sc.add(o.top);
 // murs
 const s1=ML('#e3cfa4'),s2=ML('#d8bd8d'),s3=ML('#f6ecd6'),s4=ML('#c9a36c');
 o.w=[Q.wallMesh(sc,cu[0],1.7,.55,s1,{n:36,r:.62,h:1.35,roof:ML('#4f6f9f')}),Q.wallMesh(sc,cu[1],1.9,.6,s2,{n:34,r:.72,h:1.35,roof:ML('#9f4030')}),Q.wallMesh(sc,cu[2],1.5,.45,s3,{n:26,r:1.05,h:1.7,roof:ML('#7f93a5')}),Q.wallMesh(sc,cu[3],1.7,1.5,s4,null)];
 const bs=[];for(let i=0;i<94;i++){const q=cu[3].getPointAt(i/94),tn=cu[3].getTangentAt(i/94);bs.push({x:q.x-tn.z*1.0*-1,z:q.z+tn.x*1.0*-1,y:.85,sx:2.0,sy:1.7,sz:2.0,ry:Math.atan2(-tn.z,tn.x)+Math.PI/4})}Z.inst(o.w[3],new T.BoxGeometry(1,1,1),s4,bs);const gz=ML('#7fae4e');Z.inst(o.w[3],new T.BoxGeometry(1.0,.1,1.0),gz,bs.map(b=>({...b,y:1.76,sx:1.6,sz:1.6,sy:1})));
 o.ef=Q.eiffel(sc,...Q.P(2.2945,48.8584),.62);o.nd=Q.nd(sc,...Q.P(2.3500,48.8530),.5);
 // tracé rouge
 o.glow=cu.map(c=>{const m=new T.Mesh(new T.TubeGeometry(c,400,.55,8,true),new T.MeshBasicMaterial({color:'#ff3b30'}));m.position.y=1.2;m.n=m.geometry.index.count;sc.add(m);return m});
 // pièces de taxe
 o.co=[];const gm=M('#f2b92e',{metalness:.45,roughness:.3,emissive:'#7a4d00',emissiveIntensity:.3});for(let i=0;i<34;i++){const a=(i%26)/26,q=cu[2].getPointAt(a);const c=G(sc,q.x,0,q.z);const m=add(c,new T.CylinderGeometry(1.25,1.25,.32,24),gm);m.rotation.x=Math.PI/2;c.k=rnd();c.m=m;o.co.push(c)}
 o.pf=Z.puffs(sc,60,{c:'#e8d3a8'});
 // plan rapproché : bouchon le long du mur fantôme
 o.cl=G(sc,0,-300,0);{const g=o.cl;const rd=Z.tex(512,512,(c,w)=>{c.fillStyle='#5a5f67';c.fillRect(0,0,w,w);c.fillStyle='#fff';for(const y of[.03,.95])c.fillRect(0,w*y,w,9);for(const y of[.26,.49,.72])for(let x=0;x<w;x+=170)c.fillRect(x,w*y,90,9)},14,1);const p=add(g,new T.PlaneGeometry(260,15),ML('#fff',{map:rd}),0,.02,0);p.rotation.x=-Math.PI/2;const gr=add(g,new T.PlaneGeometry(500,400),ML('#9cc067'),0,-.03,0);gr.rotation.x=-Math.PI/2;box(g,260,.9,.4,ML('#dcdcd6'),0,0,8.2);box(g,260,.9,.4,ML('#dcdcd6'),0,0,-8.2);
  o.jam=[];for(let l=0;l<4;l++)for(let i=0;i<20;i++){const c=Z.car(g,cc[Math.floor(rnd()*7)]);c.position.set(-54+i*6.1+rnd()*1.0+l*1.7,0,-5.4+l*3.6);c.x0=c.position.x;for(const z of[-.55,.55])add(c,new T.BoxGeometry(.05,.18,.32),new T.MeshBasicMaterial({color:'#ff2a1a'}),-2,.8,z,0);o.jam.push(c)}
  const wt=Z.tex(512,256,(c,w,h)=>{c.fillStyle='#d6b27c';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32%2)*32;x<w;x+=64){c.strokeStyle='rgba(110,75,35,.55)';c.lineWidth=3;c.strokeRect(x,y,64,32);c.fillStyle=`rgba(${rnd()<.5?'90,60,25':'255,240,210'},.16)`;c.fillRect(x,y,64,32)}},16,1);
  o.gm=new T.MeshLambertMaterial({map:wt,transparent:true,opacity:1,emissive:'#6b4a1a',emissiveIntensity:.25});o.gw=G(g);box(o.gw,170,10,4,o.gm,0,0,-15);for(let i=-7;i<8;i++){const b=box(o.gw,9,10.8,9,o.gm,i*22,0,-13.6);b.rotation.y=Math.PI/4}
  const Cc=new Z.City();for(let i=-7;i<7;i++){Cc.add(i*14.5,-38,14,14,22+rnd()*9);Cc.add(i*14.5,40,14,14,20+rnd()*9)}Cc.build(g);Z.trees(g,[...Array(16)].map((_,i)=>[-64+i*8.4,-25+rnd()*2,1.3]).concat([]));}
 const A=C,I=Math.PI*2;
 const v=(cx,cz,r,h,a0,a1,f=42,ly=0)=>p=>{const a=L(a0,a1,p);look([cx+Math.sin(a)*r,h,cz+Math.cos(a)*r],[cx,ly,cz],f)};
 S=[
 {a:0,f(t,p){o.era=5;o.per=1;if(t<.95){o.ga=0;const k=t/.95;look([L(-7,-2,k),L(3.4,3.9,k),L(12.5,12.5,k)],[L(3,9,k),2,-6],54)}else{const k=eo(c01((t-.95)/.9));look([-8,L(120,238,k),L(70,40,k)],[-8,0,6],46)}}},
 {a:A[1],f(t,p){o.era=5;o.per=1;o.gl=3;o.gk=eio(c01(t/Math.max(.6,(A[2]-A[1])*.7)));look([-8,L(238,205,p),L(40,60,p)],[-8,0,6],46)}},
 {a:A[2],f(t,p){o.era=0;o.rise=0;look([L(-6,-2,p),L(46,34,eo(p)),L(46,36,p)],[1,0,2],44)}},
 {a:A[3],f(t,p){o.era=0;o.rise=eo(c01(t/1.2));v(1,2,L(34,28,p),L(26,20,p),-.4,.35,46)(p)}},
 {a:A[4],f(t,p){o.era=0;o.rise=1;v(0,1,L(22,17,p),L(13,10,p),.5,1.0,50)(p)}},
 {a:A[5],f(t,p){o.era=1;o.rise=0;o.gr=back(c01(t/.8));v(0,1,34,L(20,26,p),.7,.9,48)(p)}},
 {a:A[6],f(t,p){o.era=1;o.gr=1;o.rise=eo(c01(t/1.1));v(0,1,L(36,40,p),L(24,30,p),.9,.1,48)(p)}},
 {a:A[7],f(t,p){o.era=2;o.gr=back(c01(t/.8));o.rise=eo(c01((t-.35)/1));v(-5,2,L(62,72,p),L(44,60,p),-.35,.05,48)(p)}},
 {a:A[8],f(t,p){o.era=2;o.gr=1;o.rise=1;const[x,z]=Q.P(2.3770,48.8722);look([x+L(18,10,p),L(10,7,p),z-L(9,14,p)],[x-3,1,z+1],50)}},
 {a:A[9],f(t,p){o.era=2;o.gr=1;o.rise=1;o.tax=t;v(-5,2,L(56,48,p),L(38,30,p),.2,.55,48)(p)}},
 {a:A[10],f(t,p){o.era=3;o.gr=back(c01(t/.8));o.rise=eo(c01((t-.25)/1));v(-8,3,L(80,90,p),L(80,104,p),-.1,.1,50)(p)}},
 {a:A[11],f(t,p){o.era=3;o.gr=1;o.rise=1;const c=o.cu[3],u=L(.60,.70,p),q=c.getPointAt(u),r=c.getPointAt(u+.055);look([q.x*1.10,7.5,q.z*1.08],[r.x,1,r.z],56)}},
 {a:A[12],f(t,p){o.era=3;o.gr=1;o.rise=1-ei(c01(t/1.0));o.dust=t;v(-8,3,L(76,70,p),L(62,56,p),.1,.35,50)(p)}},
 {a:A[13],f(t,p){o.era=4;o.gr=1;o.per=0;o.gl=3;o.gk=1;o.blink=t;v(-8,3,L(84,92,p),L(78,100,p),.35,.1,48)(p)}},
 {a:A[14],f(t,p){o.era=5;o.per=eo(c01(t/.8));const q=o.pc.getPointAt(.73);look([q.x+L(-9,-2,p),L(7,30,eio(p)),q.z+L(9,26,eio(p))],[q.x+4,0,q.z-L(0,6,p)],50)}},
 {a:A[15],cl:1,f(t,p){o.ga=0;look([L(-9,0,p),L(5.2,4.6,p),L(15,13.5,p)],[L(4,11,p),1.8,-6],52)}},
 {a:A[16],cl:1,f(t,p){o.ga=eio(c01((t-.25)/.9))*.88;look([L(6,2,p),L(7,14,p),L(17,25,p)],[L(4,0,p),L(3,3,p),-10],54)}},
 {a:A[17],cl:1,f(t,p){o.ga=.88*(1-eio(c01((t-.15)/.7)));look([L(2,-2,p),L(14,17,p),L(25,27,p)],[0,3,-10],54)}}];S.end=d.dur}
const O=new T.Object3D();
export function render(t){let[s,i,e]=Z.shotAt(S,t);if(i===0)s.cl=t<.95?1:0;const lt=t-s.a,p=c01(lt/(e-s.a));Object.assign(o,{era:0,rise:0,gr:1,per:0,gl:-1,gk:0,tax:null,dust:null,ga:0,blink:null});s.f(lt,p);const E=o.era,ez=Math.min(E,3);
 o.h.forEach((g,j)=>{g.visible=j<=(E>=5?4:ez);g.scale.y=j===ez&&E<4?Math.max(.01,o.gr):1});o.w.forEach((g,j)=>{const on=(E<=3&&j===E)||(E===1&&j===0&&lt<.0);g.visible=on&&o.rise>.01;g.scale.y=Math.max(.01,o.rise)});
 o.ef.visible=E>=4;o.nd.visible=true;o.road.visible=o.per>0;if(o.per>0)o.road.geometry.setDrawRange(0,Math.floor(o.road.n/6*o.per)*6);
 const nc=o.per>0?o.nc:0;o.cars.visible=o.top.visible=nc>0;for(let j=0;j<nc;j++){const[u0,l,v]=o.cc[j],dir=l<2?1:-1,u=((u0+dir*t*.012*v)%1+1)%1,q=o.pc.getPointAt(u),tn=o.pc.getTangentAt(u),of=(l-1.5)*1.1,sh=u<o.per?1:.0001;O.position.set(q.x-tn.z*of,.5,q.z+tn.x*of);O.rotation.set(0,Math.atan2(-tn.z,tn.x),0);O.scale.setScalar(sh);O.updateMatrix();o.cars.setMatrixAt(j,O.matrix);O.position.y=.95;O.updateMatrix();o.top.setMatrixAt(j,O.matrix)}o.cars.instanceMatrix.needsUpdate=o.top.instanceMatrix.needsUpdate=true;
 o.glow.forEach((m,j)=>{m.visible=j===o.gl&&(o.blink==null||(o.blink*3.2)%1<.72);if(m.visible)m.geometry.setDrawRange(0,Math.floor(m.n/48*o.gk)*48)});
 o.co.forEach((c,j)=>{c.visible=o.tax!=null;if(c.visible){const k=((o.tax*.8+c.k)%1);c.position.y=2+k*9;c.rotation.y=o.tax*5+j;c.scale.setScalar(Math.sin(Math.min(1,k*1.1)*Math.PI)*1.15+.001)}});
 o.pf.forEach((m,j)=>{const on=o.dust!=null;m.material.opacity=on?.6*Math.sin(c01(o.dust/1.5)*Math.PI):0;if(on){const q=o.cu[3].getPointAt(m.r[0]);m.position.set(q.x+(m.r[1]-.5)*4,1+m.r[2]*4*c01(o.dust),q.z+(m.r[3]-.5)*4);m.scale.setScalar(6+o.dust*7)}});
 sc.wt.offset.y=-t*.05;if(s.cl){sc.position.y=300;sc.sunAt(0,0,0,[-.4,.9,.75]);o.gm.opacity=o.ga;o.gw.visible=o.ga>.01;o.gm.depthWrite=true;o.jam.forEach((c,j)=>c.position.x=c.x0+Math.max(0,Math.sin(t*1.1+c.position.z))*.5)}else{sc.position.y=0;sc.sunAt(-8,0,2)}
 sc.sky.position.y=-sc.position.y;Z.frame(sc,t,()=>{const Y=(y,k=1)=>Z.big(y,470,230,k,'#ffc83d');if(i<=1)Z.hookBox(['Pourquoi le périph','fait *le tour* de Paris ?'],1-seg(t,C[1]+.1,C[1]+.35));if(i>=2&&i<=4)Y('1190',seg(t,C[2],C[2]+.2));if(i===6)Y('1356');if(i>=7&&i<=9)Y('1784',seg(t,C[7],C[7]+.2));if(i===10||i===11)Y('1841',seg(t,C[10],C[10]+.2));if(i===12)Y('1919');if(i===17)Z.sign('Et toi, coincé où ?',seg(t,D.voice-.35,D.voice));Z.flash(i&&lt<.08?.3*(1-lt/.08):0)})}
