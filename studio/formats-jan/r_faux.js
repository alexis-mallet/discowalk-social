import * as Z from './lib.js';import * as Q from './pmap.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,mp,C,S,o={};
export async function init(d){C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(21);
 sc=Z.world({R:46,near:140,far:520});
 // sol, avec le trou : dalles autour
 const pav=Z.tex(512,512,(g,w)=>{g.fillStyle='#8f8c88';g.fillRect(0,0,w,w);for(let i=0;i<1800;i++){g.fillStyle=`rgba(${rnd()<.5?'255,255,255':'40,40,45'},.08)`;g.fillRect(rnd()*w,rnd()*w,5,5)}},30,8);
 o.top=G(sc);const gd=(x0,x1,z0,z1,m,y=0,t=.4)=>{const b=add(o.top,new T.BoxGeometry(x1-x0,t,z1-z0),m,(x0+x1)/2,y-t/2,(z0+z1)/2);return b};
 gd(-200,200,4,16,ML('#fff',{map:pav}));const sw=ML('#cfc8bb');gd(-200,200,.6,4,sw,.16,.6);gd(-200,200,16,20,sw,.16,.6);const cour=ML('#b9b1a4');gd(-200,-7,-120,.6,cour);gd(7,200,-120,.6,cour);gd(-7,7,-120,-19,cour);
 for(let i=-14;i<14;i++)gd(i*7,i*7+3,9.9,10.1,ML('#f5f2ea'),.012,.02);
 // voisins
 const Cc=new Z.City();for(let i=0;i<7;i++){const w=14;Cc.add(-7.05-w/2-i*w,-7,w-.06,14,19+(i%3)*1.4,0,i%4);Cc.add(7.05+w/2+i*w,-7,w-.06,14,20-(i%3)*1.2,0,(i+2)%4)}for(let i=-7;i<7;i++){Cc.add(i*14+7,27,13.9,14,18+rnd()*4,0,(i+8)%4);if(Math.abs(i*14+7)>30)Cc.add(i*14+7,-30,13.9,13,17+rnd()*4,0,(i+9)%4);Cc.add(i*14+3,-72,13.9,13,17+rnd()*4);Cc.add(i*14,52,13.9,13,18+rnd()*4)}Cc.build(o.top);
 Z.trees(o.top,[...Array(12)].map((_,i)=>[-62+i*11.3+(i>5?3:0),17.8,1.15,.1]).concat([[-22,2.6,.0]]));
 o.pp=[];for(let i=0;i<9;i++){const g=G(o.top);Z.people(g,[[0,0,.16]]);g.x=-30+i*7.3;g.v=(i%2?1:-1)*(1.1+rnd()*.5);g.position.z=2+rnd()*1.6;if(i>5)g.position.z=18;o.pp.push(g)}
 o.cars=['#e23b3b','#f4f4f0','#2f6fb5','#f5c21b'].map((c,i)=>{const g=Z.car(o.top,c);g.i=i;return g});
 // LA façade (vraie géométrie)
 const F=o.F=G(o.top),HT=20.4,WD=14,st=M('#f0e2c4'),sh=new T.Shape([[-7,0],[7,0],[7,HT],[-7,HT]].map(p=>new T.Vector2(...p))),win=[];const cols=[-5.1,-1.75,1.75,5.1];
 const hole=(x,y,w,h)=>{const p=new T.Path();p.moveTo(x-w/2,y);p.lineTo(x-w/2,y+h);p.lineTo(x+w/2,y+h);p.lineTo(x+w/2,y);p.closePath();sh.holes.push(p)};
 for(let f=1;f<6;f++)for(const x of cols){const y=4.4+(f-1)*3.25,h=2.25;hole(x,y,1.25,h);win.push([x,y,1.25,h,f])}hole(0,.16,2.1,3.3);for(const x of[-4.6,4.6]){hole(x,.9,2.3,2.3);win.push([x,.9,2.3,2.3,0])}
 const wg=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false});add(F,wg,st,0,0,-.35);
 const gl=M('#6f94ad',{roughness:.08,metalness:.35,emissive:'#4a7796',emissiveIntensity:.35}),wh=M('#fbf8ef'),ir=ML('#1d2126'),cr=M('#fbf1db'),shut=ML('#dfe9ea');const bars=[],fr=[],cor=[];
 for(const[x,y,w,h,f]of win){box(F,w,h,.06,gl,x,y,-.12,0);for(const s of[-1,0,1])fr.push({x:x+s*(w/2-.03),y:y+h/2,z:-.05,sx:.07,sy:h,sz:.08});for(const k of[0,.5,1])fr.push({x,y:y+h*k,z:-.05,sx:w,sy:.07,sz:.08});cor.push({x,y:y+h+.16,z:.42,sx:w+.5,sy:.2,sz:.3});for(const s of[-1,1])cor.push({x:x+s*(w/2+.12),y:y+h/2,z:.38,sx:.18,sy:h,sz:.12});
  if(f>0&&f!==1&&f!==4){for(let i=0;i<=11;i++)bars.push({x:x-w/2+i*w/11,y:y+.42,z:.5,sx:.03,sy:.85,sz:.03});bars.push({x,y:y+.85,z:.5,sx:w+.1,sy:.06,sz:.07})}
  if(f===2||f===3)for(const s of[-1,1]){const b=box(F,.6,h,.06,shut,x+s*(w/2+.34),y,.4);b.sh=1;for(let q=0;q<12;q++)fr.push({x:x+s*(w/2+.34),y:y+.15+q*h/12,z:.44,sx:.5,sy:.05,sz:.03})}}
 for(const f of[1,4]){const y=4.4+(f-1)*3.25-.2;box(F,14,.24,1.1,cr,0,y,.75);for(const x of cols)for(const s of[-.5,.5])box(F,.2,.5,.8,cr,x+s,y-.5,.65);for(let i=0;i<=110;i++)bars.push({x:-6.9+i*13.8/110,y:y+.72,z:1.24,sx:.03,sy:.95,sz:.03});bars.push({x:0,y:y+1.2,z:1.24,sx:13.9,sy:.07,sz:.09},{x:0,y:y+.5,z:1.24,sx:13.9,sy:.04,sz:.04})}
 Z.inst(F,new T.BoxGeometry(1,1,1),ir,bars);Z.inst(F,new T.BoxGeometry(1,1,1),wh,fr,0);Z.inst(F,new T.BoxGeometry(1,1,1),cr,cor);
 box(F,14.2,.3,.9,cr,0,3.75,.25);box(F,14.5,.55,1.3,cr,0,HT-.4,.25);for(let i=0;i<24;i++)box(F,.22,.3,.4,cr,-6.7+i*.583,HT-.75,.55);for(let y=.5;y<3.6;y+=.5)for(const x of[-6.3,-2.2,2.2,6.3])box(F,1.0,.04,.03,ML('#c9b48d'),x,y,.35,0);
 const bl=M('#1f6fd0',{roughness:.35}),bd=M('#164f98',{roughness:.4});o.door=G(F,0,.16,-.02);for(const s of[-1,1]){box(o.door,1.02,3.2,.14,bl,s*.525,0,0);for(const[y,h]of[[.25,.8],[1.25,1.6]])box(o.door,.7,h,.06,bd,s*.525,y,.08)}box(o.door,.06,3.2,.2,bd,0,0,.02);const kn=M('#d9ad4a',{metalness:.6,roughness:.3});for(const s of[-1,1])add(o.door,new T.SphereGeometry(.075,14,12),kn,s*.16,1.45,.16);
 const ar=add(F,new T.TorusGeometry(.001,.001,3,3),cr);box(F,2.7,.35,.5,cr,0,3.5,.4);for(const s of[-1,1])box(F,.3,3.4,.3,cr,s*1.25,.16,.4);
 const pl=Z.label('145',{f:150,bg:'#17439b'});pl.scale.setScalar(.42);pl.position.set(-2.05,2.75,.42);F.add(pl);
 // arrière : béton brut + étais
 const bt=M('#a9a39a',{roughness:1});box(F,14,HT,.12,bt,0,0,-.55);for(const x of[-6,-2,2,6])for(const y of[5,11,17]){const b=box(F,.22,.22,5,ML('#c0392b'),x,y,-3.0);b.rotation.x=-.5}
 // puits
 const wl=M('#bdb6aa',{roughness:1,side:2}),dk=M('#8d877d',{roughness:1,side:2});const well=o.well=G(sc);for(const[x,z,w,d]of[[-7.2,-9.2,.4,19.6],[7.2,-9.2,.4,19.6],[0,-19.2,14.8,.4],[0,.4,14.8,.4]]){add(well,new T.BoxGeometry(w,46,d),wl,x,-23.2,z)}
 for(const y of[-3,-8,-13,-18,-23]){for(const[x,z,w,d]of[[0,-18.6,14,.7],[-6.7,-9.4,.7,18],[6.7,-9.4,.7,18]])add(well,new T.BoxGeometry(w,.6,d),dk,x,y,z)}
 for(const x of[-7.2,7.2])box(o.top,.5,1.1,19.4,ML('#efe6d2'),x,0,-9.2);box(o.top,14.9,1.1,.5,ML('#efe6d2'),0,0,-19.2);
 o.fan=G(well,0,-15,-9.4);add(o.fan,new T.TorusGeometry(6.0,.5,12,48),M('#e0a526',{roughness:.4,metalness:.3})).rotation.x=Math.PI/2;cyl(o.fan,1.1,1.1,1.2,M('#333a42'),0,-.4,0);o.bl=G(o.fan);for(let i=0;i<7;i++){const b=add(G(o.bl),new T.BoxGeometry(4.8,.14,1.5),M('#dfe5ea',{metalness:.4,roughness:.35}),3.3,.1,0);b.rotation.x=.5;b.parent.rotation.y=i*Math.PI*2/7}const pl0=new T.PointLight('#ffdf9e',900,40,1.6);pl0.position.set(0,-20,-9);well.add(pl0);
 // appartement fantôme
 o.gh=G(sc);const gm=c=>new T.MeshLambertMaterial({color:c,transparent:true,opacity:.92});o.fl=[];for(let f=0;f<5;f++){const g=G(o.gh,0,.2+f*3.6,-9.3);g.f=f;box(g,13.6,.25,17.4,gm('#c98f55'));for(const[w,h,d,c,x,z]of[[4,.9,1.6,'#d8433b',-3.5,3],[4,1.6,.5,'#c2352e',-3.5,2.0],[2.2,.9,1.6,'#8a5a2c',-3.5,6],[3.2,.8,4.2,'#f4efe4',3.6,3],[3.2,.35,3,'#4f8fd0',3.6,3.6],[.7,2.4,3,'#3f8f64',-6.2,-4],[2.4,1,2.4,'#f0c24a',1,-4]])box(g,w,h,d,gm(c),x,.25,z);box(g,.2,2.6,17,gm('#f7eed8'),.6,.25,0);o.fl.push(g)}
 o.st=G(sc);for(let i=0;i<34;i++){box(o.st,3.4,.35,1,gm('#e8d9b8'),3.4,.3+i*.52,-3-(Math.floor(i/11)%2?10-(i%11)*.95:(i%11)*.95))}
 o.rf=G(sc);const rm=add(o.rf,(()=>{const g=new T.CylinderGeometry(8.3,10.6,4,4,1);g.rotateY(Math.PI/4);return g})(),Z.mats().RT,0,HT+1.8,-9.3);rm.scale.set(.94,1,1.18);
 // coupe souterraine
 const u=o.un=G(sc,0,-200,0);const soil=Z.tex(1024,1024,(g,w)=>{const cs=['#8a6a48','#a37e52','#c09a66','#d8bc8a','#b98f5c'];for(let i=0;i<5;i++){g.fillStyle=cs[i];g.fillRect(0,i*w/5,w,w/5+2)}for(let i=0;i<1500;i++){g.fillStyle=`rgba(${rnd()<.5?'60,40,20':'255,240,210'},.13)`;g.beginPath();g.ellipse(rnd()*w,rnd()*w,3+rnd()*9,2+rnd()*5,0,0,7);g.fill()}});
 const s2=new T.Shape([[-60,-46],[60,-46],[60,0],[-60,0]].map(p=>new T.Vector2(...p)));const tn=new T.Path();tn.moveTo(-60,-34);tn.lineTo(60,-34);tn.lineTo(60,-24.5);tn.lineTo(5,-24.5);tn.lineTo(5,.1);tn.lineTo(-5,.1);tn.lineTo(-5,-24.5);tn.lineTo(-60,-24.5);const s3=[[[-60,-46],[60,-46],[60,-34],[-60,-34]],[[-60,-24.5],[-5,-24.5],[-5,0],[-60,0]],[[5,-24.5],[60,-24.5],[60,0],[5,0]]].map(a=>new T.Shape(a.map(p=>new T.Vector2(...p))));soil.repeat.set(1/50,1/46);const sm=ML('#fff',{map:soil});for(const s of s3)add(u,new T.ExtrudeGeometry(s,{depth:10,bevelEnabled:false}),sm,0,0,-10);
 add(u,new T.PlaneGeometry(120,46),M('#6e675e',{roughness:1}),0,-23,-9.7);for(const x of[-5.2,5.2])box(u,.6,25,.5,ML('#efe9dc'),x,-24.8,.1);for(const y of[-24.6,-34.4])for(const s of[-1,1])box(u,55,.7,.5,ML('#efe9dc'),s*32.6,y-.1,.1);box(u,120,.7,.5,ML('#efe9dc'),0,-34.6,.1);box(u,120,.3,.5,M('#7d8790',{metalness:.7,roughness:.3}),0,-33.7,-2.5);
 const C2=new Z.City();for(let i=-4;i<4;i++)if(i!==-0.5)C2.add(i*14+(i<0?-.0:14)+0,-7,13.9,12,18+rnd()*4,0,((i+8)%4));C2.build(u);const fm=ML('#fff',{map:Z.mats().FT[2].map});const thin=add(u,(()=>{const g=new T.BoxGeometry(13.9,19.5,.5);return g})(),fm,0,9.75,-1);
 o.tr=G(u,0,-33.4,-5);for(let i=0;i<4;i++){const c=G(o.tr,i*17-25,0,0);add(c,new RBx(16.4,6.6,5,.9),M('#f4f6f8',{roughness:.3}),0,3.8,0);box(c,16.45,1.2,5.05,M('#2a6fc9'),0,1.1,0);box(c,16.45,.4,5.06,M('#d8322f'),0,2.35,0);for(let k=0;k<5;k++)add(c,new RBx(2.1,1.9,5.1,.2),M('#24323f',{roughness:.1,emissive:'#ffe9a8',emissiveIntensity:.5}),-6.2+k*3.1,4.7,0)}
 o.af=G(u,0,-22,-3);add(o.af,new T.TorusGeometry(4.3,.35,10,40),M('#e0a526')).rotation.x=Math.PI/2;for(let i=0;i<6;i++){const b=add(G(o.af),new T.BoxGeometry(3.8,.14,1.2),M('#e9eef2'),2.2,0,0);b.rotation.x=.5;b.parent.rotation.y=i*Math.PI/3}
 const lt=new T.PointLight('#ffe2a8',260,80,1.5);lt.position.set(0,-28,8);u.add(lt);
 o.ar=[];for(let i=0;i<9;i++){const a=G(u,0,0,1.5);const m=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.95});add(a,new T.ConeGeometry(1.1,1.6,3),m,0,1.4,0,0).scale.z=.3;box(a,.7,1.7,.25,m,0,-1,0,0);a.x0=(i%3-1)*2.8;o.ar.push(a)}
 o.pf=Z.puffs(sc,26,{c:'#ffffff'});
 // carte
 mp=Q.base({R:95});Z.seed(9);const w4=Q.poly(Q.curve(Q.W4));Q.houses(mp,(x,z)=>Q.inside(w4,x,z),1.75,{h:1.1});Q.eiffel(mp,...Q.P(2.2945,48.8584),.75);Q.nd(mp,...Q.P(2.3500,48.8530),.62);
 const pts=[[2.3562,48.8792],[2.3583,48.8815],[2.3605,48.8822],[2.3520,48.8737],[2.3468,48.8680],[2.3505,48.8605],[2.3880,48.8475],[2.3940,48.8882],[2.3190,48.8860],[2.3462,48.8730],[2.3582,48.8610]];o.pins=pts.map((p,i)=>Z.pin(mp,...[Q.P(...p)[0],1,Q.P(...p)[1]],i?1.5:2.1,i?'#e8a21c':'#e23b3b'));
 Z.skipCap(1);S=[
 {a:0,f(t,p){const k=eio(c01(t/1.75));look(mixA([-1.5,3.2,18.6],[13,38,14],k),mixA([0,10.6,0],[0,4,-9],k),L(66,50,k))}},
 {a:C[1],f(t,p){look([L(-5,-2.5,p),11.2,8.2],[L(-3,1,p),11.2,0],42)}},
 {a:C[2],f(t,p){look([L(4.4,3.4,p),12.2,5.6],[1.75,8.8,0],38)}},
 {a:C[3],f(t,p){look([.8,1.9,L(9.5,6.6,eo(p))],[0,1.95,0],40)}},
 {a:C[4],f(t,p){const s=Math.sin(t*46)*.02*(t%.9<.4?1:0);o.door.position.x=s;look([.35,1.8,L(4.0,3.1,p)],[0,1.65,0],44)}},
 {a:C[5],f(t,p){const k=eio(c01(t/.75));look(mixA([2,13,17],[9,37,8],k),mixA([0,16,0],[0,5,-10],k),48)}},
 {a:C[6],f(t,p){look([L(5,3,p),L(30,27,p),-33],[0,6,-4],50)}},
 {a:C[7],f(t){o.gh.visible=true;look([7,31,-36],[0,9,-7],46);o.k=t}},
 {a:C[8],f(t){o.st.visible=true;look([-7,31,-36],[0,8,-7],46);o.k=t}},
 {a:C[9],f(t){o.rf.visible=true;look([8,38,-38],[0,12,-7],46);o.k=t}},
 {a:C[10],f(t,p){const k=ei(p);look([L(1.5,0,k),L(48,8,k),-9.3+.6],[0,-20,-9.4],L(50,62,k),t*.25)}},
 {a:C[11],f(t,p){look([L(-8,3,p),-216,L(66,54,p)],[0,-217,0],46)}},
 {a:C[12],f(t,p){const k=eio(p);look([5,L(-222,-184,k),L(44,58,k)],[0,L(-222,-190,k),-3],46)}},
 {a:C[13],f(t,p){o.gh.visible=o.rf.visible=true;o.b80=0;look([L(9,8,p),36,-40],[0,9,-7],48)}},
 {a:C[14],f(t,p){o.gh.visible=o.rf.visible=true;o.b80=t;look([L(8,5,p),36,-40],[0,9,-7],48)}},
 {a:C[15],f(t,p){look([L(-15,-9,p),L(9,12,p),L(17,22,p)],[0,10,0],48)}},
 {a:C[16],m:1,f(t,p){look([L(-5,6,p),L(74,58,p),L(66,50,p)],[4,0,-6],40)}},
 {a:C[17],f(t,p){look(mixA([-1,3.4,4.4],[0,8.5,14.5],eio(c01((t-.7)/.9))),mixA([-2.05,2.75,0],[0,9,0],eio(c01((t-.7)/.9))),L(42,62,eio(c01((t-.7)/.9))))}},
 {a:C[18],f(t,p){look([L(1.9,1.2,p),1.7,L(5.4,4.4,p)],[L(.9,.5,p),1.75,0],46)}}];S.end=d.dur;o.d=d}
class RBx extends Z.RB{constructor(w,h,d,r){super(w,h,d,4,r)}}
export function render(t){const[s,i,e]=Z.shotAt(S,t),lt=t-s.a,p=c01(lt/(e-s.a));o.gh.visible=o.st.visible=o.rf.visible=false;o.un.visible=i===11||i===12;o.top.visible=o.well.visible=!o.un.visible;o.k=o.b80=null;o.door.position.x=0;
 s.f(lt,p);const pop=x=>x==null?1:1-ei(c01((x-.42)/.3));
 for(const g of o.fl){let k=1,y=0;if(o.k!=null)k=pop(o.k);if(o.b80!=null){const u=c01((o.b80-(4-g.f)*.13)/.35);y=-ei(u)*34;k=u>=1?0:1}g.position.y=.2+g.f*3.6+y;g.scale.setScalar(Math.max(.001,k));g.visible=k>.01}
 o.st.scale.setScalar(Math.max(.001,pop(o.k)));o.rf.position.y=o.b80!=null?ei(c01(o.b80/.35))*30:0;o.rf.scale.setScalar(o.k!=null?Math.max(.001,pop(o.k)):1);
 o.bl.rotation.y=t*7;o.af.rotation.y=t*8;o.tr.position.x=i===11?L(-70,70,c01(lt/2.6)):400;
 o.ar.forEach((a,j)=>{const k=((t*.75+j/9)%1);a.position.set(a.x0,L(-24,26,k),1.5)});o.pf.forEach((m,j)=>{const k=(t*.3+m.r[0])%1;m.position.set((m.r[1]-.5)*9*(1+k),(o.un.visible?-200:0)+L(-4,17,k),-9+(m.r[2]-.5)*10);m.scale.setScalar(L(3,9,k));m.material.opacity=(i===6||i===10||i===12||i===0?.32:0)*Math.sin(k*Math.PI)});
 o.pp.forEach((g,j)=>{g.position.x=((g.x+g.v*t+40)%80+80)%80-40;g.position.y=Math.abs(Math.sin(t*7+j))*.06;if((i===3||i===4||i===18||i===17)&&Math.abs(g.position.x)<4&&j<6)g.position.x+=12});o.cars.forEach((g,j)=>{const r=j%2;g.position.set(((j*19+(r?-1:1)*9*t+60)%120+120)%120-60,0,r?7.4:12.6);g.rotation.y=r?Math.PI:0});
 o.pins.forEach((g,j)=>{const k=back(seg(lt,.1+j*.1,.35+j*.1));g.visible=i===16&&k>0;const q=j?1.5:2.1;g.scale.setScalar(q);g.position.y=1+(1-k)*14});if(mp.wt)mp.wt.offset.y=t*.05;
 sc.sun.intensity=3.3;Z.frame(s.m?mp:sc,t,()=>{if(i<=1)Z.hookBox(['Cet immeuble','est *FAUX.*'],1-seg(t,C[1]-.1,C[1]+.1));if(i===11||i===12)Z.chip('SOUS LA RUE LA FAYETTE');if(i===13||i===14)Z.chip('ANNÉES 80');if(i===17)Z.chip('145 RUE LA FAYETTE · PARIS 10e');if(i===6)Z.big('RIEN.',620,230,back(seg(lt,0,.18)),'#ffc83d',-.05);if(i===18)Z.sign('Tu le savais ?',seg(t,o.d.voice-.5,o.d.voice-.2));Z.flash(i&&lt<.09?.35*(1-lt/.09):0)})}
