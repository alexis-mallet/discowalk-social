import * as Z from './lib.js';
const{T,G,add,box,cyl,M,ML,L,seg,eio,eo,ei,back,look,mixA,rnd,c01}=Z;let sc,C,S,o={},D;
// x = nord(-)/sud(+), z négatif = vers l'ouest (Tuileries)
export async function init(d){D=d;C=d.cap.map(c=>c.a);C.push(d.voice);Z.seed(58);Z.skipCap(1);
 sc=Z.world({R:170,near:420,far:1500,bot:'#dff0fb',nb:.35,cop:.32});
 const wingTex=Z.tex(512,512,(g,w,h)=>{g.fillStyle='#ecdcba';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=18){g.fillStyle='rgba(120,90,50,.09)';g.fillRect(0,y,w,2)}for(let f=0;f<3;f++){const y=f*h/3;g.fillStyle='#f9efd6';g.fillRect(0,y,w,16);g.fillStyle='rgba(90,60,30,.3)';g.fillRect(0,y+16,w,5);for(let b=0;b<4;b++){const x=(b+.5)*w/4;g.fillStyle='#fbf3df';g.fillRect(x-31,y+30,62,h/3-44);g.fillStyle='#41566a';g.beginPath();if(f===2){g.arc(x,y+72,22,Math.PI,0);g.lineTo(x+22,y+h/3-12);g.lineTo(x-22,y+h/3-12)}else g.rect(x-20,y+42,40,h/3-66);g.fill();g.fillStyle='#f6f1e4';g.fillRect(x-2,y+44,4,h/3-68);if(f<2){g.fillStyle='#f9efd6';g.beginPath();g.moveTo(x-34,y+38);g.lineTo(x,y+22);g.lineTo(x+34,y+38);g.fill()}g.fillStyle='rgba(255,250,235,.9)';g.fillRect(b*w/4-7,y+22,14,h/3-22);g.fillStyle='rgba(120,90,50,.28)';g.fillRect(b*w/4+7,y+22,3,h/3-22)}}});
 const wm=ML('#fff',{map:wingTex}),RT=Z.mats().RT,cr=ML('#f6ead0'),zn=ML('#6f8598');
 const wing=(p,x,z,w,dp,h,ry=0)=>{const g=G(p,x,0,z);g.rotation.y=ry;const q=new T.BoxGeometry(w,h,dp),u=q.attributes.uv;for(let i=0;i<u.count;i++){const f=Math.floor(i/4);if(f===2||f===3)u.setXY(i,.5,.985);else u.setX(i,u.getX(i)*Math.max(1,Math.round((f<2?dp:w)/22)))}q.translate(0,h/2,0);add(g,q,wm);box(g,w+1.2,1.2,dp+1.2,cr,0,h,0);const r=new T.BoxGeometry(w,8,dp),a=r.attributes.position,v=r.attributes.uv;for(let i=0;i<a.count;i++){if(a.getY(i)>0){a.setX(i,a.getX(i)*(1-6/w));a.setZ(i,a.getZ(i)*(1-10/dp))}const f=Math.floor(i/4);if(f===2||f===3)v.setXY(i,.02,.95);else v.setX(i,v.getX(i)*Math.max(1,Math.round((f<2?dp:w)/16)))}r.computeVertexNormals();add(g,r,RT,0,h+5.2,0);return g};
 const pav=(p,x,z,s=1,dome=1,hh=25)=>{const g=G(p,x,0,z);wing(g,0,0,22*s,22*s,hh);for(const a of[-1,1])for(const b of[-1,1])cyl(g,1.1,1.1,hh,cr,a*11.2*s,0,b*11.2*s,12);const r=add(g,new T.CylinderGeometry(6.5*s,15.2*s,15,4,6),zn,0,hh+8.6,0);r.rotation.y=Math.PI/4;const P=r.geometry.attributes.position;for(let i=0;i<P.count;i++){const u=(P.getY(i)+7.5)/15,k=1+Math.sin(u*Math.PI)*.17;P.setX(i,P.getX(i)*k);P.setZ(i,P.getZ(i)*k)}r.geometry.computeVertexNormals();box(g,10*s,1.4,10*s,cr,0,hh+16,0);for(const a of[-1,1])box(g,1.6,9,4,ML('#c98a5e'),a*8.5*s,hh+6,0);return g};
 const pave=Z.tex(512,512,(g,w)=>{g.fillStyle='#d9ccb0';g.fillRect(0,0,w,w);for(let y=0;y<w;y+=32)for(let x=0;x<w;x+=32){g.fillStyle=`rgba(${rnd()<.5?'130,105,70':'255,250,235'},.16)`;g.fillRect(x,y,31,31)}},50,50);
 const field=Z.tex(1024,1024,(g,w)=>{g.fillStyle='#9cc163';g.fillRect(0,0,w,w);const c=['#b7cf7a','#8db455','#dccf83','#c7b86d','#a5c76c'];for(let i=0;i<260;i++){g.save();g.translate(rnd()*w,rnd()*w);g.rotate(rnd()*.5);g.fillStyle=c[Math.floor(rnd()*5)];g.globalAlpha=.85;const a=40+rnd()*90,b=26+rnd()*60;g.fillRect(-a/2,-b/2,a,b);g.globalAlpha=.18;g.fillStyle='#4d6b2a';for(let k=-b/2;k<b/2;k+=7)g.fillRect(-a/2,k,a,2);g.restore()}},3,3);
 const pl=(w,h,m,x,y,z)=>{const q=add(sc,new T.PlaneGeometry(w,h),m,x,y,z,0);q.rotation.x=-Math.PI/2;return q};
 o.gM=pl(3000,3000,ML('#fff',{map:field}),0,-.3,0);o.gC=pl(640,1200,ML('#fff',{map:pave}),0,0,-140);
 const wt=Z.waterTex();wt.repeat.set(3,34);o.wt=wt;pl(80,2400,M('#fff',{map:wt,roughness:.25}),235,.25,-300);
 // ailes modernes
 o.mod=G(sc);for(const s of[-1,1]){wing(o.mod,s*92,-95,26,170,23);pav(o.mod,s*92,-12,1.15);pav(o.mod,s*92,-95,1.15);pav(o.mod,s*92,-180,1.15);wing(o.mod,s*118,-330,20,290,21);pav(o.mod,s*118,-476,1.25)}
 // aile est : cour carrée côté spectateur
 o.est=G(sc);
 // tuileries (palais)
 o.tui=G(sc,0,0,-476);for(const s of[-1,1]){wing(o.tui,s*62,0,96,24,20);pav(o.tui,s*40,0,.95,1,23)}pav(o.tui,0,0,1.55,1,28);
 // jardin + arc + ville
 const tr=[];for(let i=0;i<150;i++)tr.push([(rnd()<.5?-1:1)*(18+rnd()*85),-520-rnd()*330,2.2]);o.gar=G(sc);Z.trees(o.gar,tr);const ga=add(o.gar,new T.PlaneGeometry(230,380),ML('#a7c56b'),0,.12,-710,0);ga.rotation.x=-Math.PI/2;const al=add(o.gar,new T.PlaneGeometry(26,900),ML('#ecdcb8'),0,.2,-930,0);al.rotation.x=-Math.PI/2;
 o.ville=G(sc);Z.blocks(o.ville,-620,-1250,-150,60,{bw:52,bd:44,st:16,h:20});Z.blocks(o.ville,300,-1250,620,60,{bw:52,bd:44,st:16,h:20});Z.blocks(o.ville,-150,-1300,-125,-880,{bw:52,bd:44,st:16,h:20});Z.blocks(o.ville,125,-1300,200,-880,{bw:52,bd:44,st:16,h:20});o.et=G(o.ville,0,0,-1330);box(o.et,16,40,22,cr,-18,0,0);box(o.et,16,40,22,cr,18,0,0);box(o.et,52,20,22,cr,0,38,0);
 // pyramide
 o.pyr=G(sc,0,0,-52);o.pyr.scale.set(1.6,2.1,1.6);const gl=new T.MeshStandardMaterial({color:'#4f9ecb',transparent:true,opacity:.86,roughness:.12,metalness:.1,emissive:'#2f7fae',emissiveIntensity:.18,flatShading:true});const pyr=(x,z,b,h)=>{const g=G(o.pyr,x,0,z);const c=add(g,new T.ConeGeometry(b*.7071,h,4),gl,0,h/2,0);c.rotation.y=Math.PI/4;const ln=[];const n=Math.round(b/2.6);const A=new T.Vector3(0,h,0);for(let f=0;f<4;f++){const a=f*Math.PI/2,R=v=>v.applyAxisAngle(new T.Vector3(0,1,0),a);for(let i=0;i<=n;i++){const u=i/n;const P=R(new T.Vector3((u-.5)*b,0,b/2)),e1=R(new T.Vector3(-b/2,0,b/2)),e2=R(new T.Vector3(b/2,0,b/2));ln.push(P,u<=.5?e1.clone().lerp(A,0).lerp(A,0).set(0,0,0).copy(A).lerp(e2,1-u):A.clone().lerp(e1,u));ln.push(P.clone(),u<=.5?A.clone().lerp(e1,1-u):A.clone().lerp(e2,u))}}g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ln),new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:1})));return g};pyr(0,0,35,21.6);pyr(-34,10,8,5);pyr(34,10,8,5);pyr(0,-36,8,5);const bs=pl(80,80,M('#8cc4d8',{roughness:.1,metalness:.3}),0,.15,-52);o.bas=bs;
 o.tour=G(sc);Z.people(o.tour,[...Array(150)].map(()=>{const a=rnd()*6.28,r=50+rnd()*40;return[Math.cos(a)*r*.9,-52+Math.sin(a)*r,0,1.9]}));
 // feu
 o.fire=Z.puffs(sc,90,{c:'#ff8a1e',add:1});o.smk=Z.puffs(sc,90,{c:'#3a3230'});o.fl=new T.PointLight('#ff7a1a',0,420,1.1);o.fl.position.set(0,50,-440);sc.add(o.fl);
 o.sold=G(sc);Z.people(o.sold,[...Array(90)].map(()=>[(rnd()-.5)*130,-60-rnd()*200,0,1.9]),1);
 // quartier 1850
 o.qt=G(sc);const Cc=new Z.City();for(let x=-66;x<=66;x+=16.5)for(let z=-60;z>-420;z-=30){if(Math.abs(x)<9||rnd()<.1)continue;for(const k of[-6.5,6.5])Cc.add(x+(rnd()-.5)*2,z+k,14.5,12,12+rnd()*13,(rnd()-.5)*.08)}Cc.build(o.qt);const tl=ML('#c0603f');Z.people(o.qt,[...Array(60)].map(()=>[(rnd()-.5)*14,-40-rnd()*230,0,1.9]),1);o.qt.fade=1;const st=[];for(let i=0;i<26;i++)st.push([(rnd()-.5)*130,-45-rnd()*300]);
 // forteresse 1202
 o.ft=G(sc,0,0,-70);const wtx=Z.tex(512,512,(g,w)=>{g.fillStyle='#ddccaa';g.fillRect(0,0,w,w);for(let y=0;y<w;y+=32)for(let x=(y/32%2)*-32;x<w;x+=64){g.fillStyle=`rgba(${rnd()<.5?'110,85,50':'255,248,225'},.2)`;g.fillRect(x+1,y+1,62,30);g.strokeStyle='rgba(95,70,40,.4)';g.lineWidth=2;g.strokeRect(x,y,64,32)}});const wx=(a,b)=>{const t=wtx.clone();t.repeat.set(a,b);return ML('#fff',{map:t})};const sw=wx(6,2),ss=wx(3,2),bl=ML('#4a6e9e'),dk=ML('#2f2a26'),wd=ML('#7c5232');
 const moat=add(o.ft,new T.BoxGeometry(118,.6,118),M('#fff',{map:Z.waterTex('#3e8b8f','#86c9bd'),roughness:.2}),0,.1,0,0);box(o.ft,92,1.6,92,ML('#b9b07f'),0,0,0);o.moat=moat;
 const crn=(p,x0,z0,x1,z1,y,n)=>{for(let i=0;i<n;i++){const k=(i+.5)/n;box(p,x0===x1?2.6:(Math.abs(x1-x0)/n*.55),2.4,z0===z1?2.6:(Math.abs(z1-z0)/n*.55),ss,L(x0,x1,k),y,L(z0,z1,k))}};
 for(const[x,z,w,dp]of[[0,-36,74,3.4],[0,36,74,3.4],[-36,0,3.4,74],[36,0,3.4,74]]){box(o.ft,w,17,dp,sw,x,1.4,z);if(w>dp)crn(o.ft,-34,z,34,z,18.4,16);else crn(o.ft,x,-34,x,34,18.4,16)}
 const tw=(x,z,r,h,rr=1)=>{cyl(o.ft,r*1.06,r,h,ss,x,1,z,28);cyl(o.ft,r*1.13,r*1.13,1.6,cr,x,h+.4,z,28);for(let i=0;i<10;i++){const a=i/10*6.283;const b=box(o.ft,1.5,1.9,1.1,ss,x+Math.cos(a)*r*1.02,h+2,z+Math.sin(a)*r*1.02);b.rotation.y=-a+Math.PI/2}if(rr){add(o.ft,new T.ConeGeometry(r*1.12,r*2.1,28),bl,x,h+2.6+r*1.05,z);cyl(o.ft,.12,.12,5,wd,x,h+2.6+r*2.1,z,6);const f=add(o.ft,new T.PlaneGeometry(4,2.2),ML('#2b56b8',{side:2}),x+2,h+6.5+r*2.1,z);o.fg.push(f)}for(let i=0;i<4;i++){const s=box(o.ft,.5,3,.4,dk,x+Math.sin(i*1.57+.6)*r*1.02,h*.55,z+Math.cos(i*1.57+.6)*r*1.02,0);s.rotation.y=i*1.57+.6}};o.fg=[];
 for(const x of[-36,36])for(const z of[-36,36])tw(x,z,6,25);for(const x of[-36,36])tw(x,0,5,22);for(const z of[-36,36])for(const x of[-6.5,6.5])tw(x,z,4.4,23);box(o.ft,7,9,4.6,dk,0,1.4,36,0);box(o.ft,6,.7,22,wd,0,1.6,50);
 o.dj=1;cyl(o.ft,16.5,16.5,.6,M('#3e8b8f'),0,1.7,0,40);tw(0,0,11.5,46);
 for(const[x,z,w,dp]of[[-24,-20,10,26],[24,-18,10,30],[-22,24,18,9]]){box(o.ft,w,9,dp,ss,x,1.5,z);const r=add(o.ft,new T.CylinderGeometry(.4,Math.min(w,dp)*.75,6,4,1),tl,x,13.4,z);r.rotation.y=Math.PI/4;if(dp>w)r.scale.z=dp/w;else r.scale.x=w/dp}
 {const mc=new Map();o.fm=[];o.ft.traverse(m=>{if(!m.isMesh)return;if(!mc.has(m.material)){const c=m.material.clone();c.side=2;mc.set(m.material,c);o.fm.push(c)}m.material=mc.get(m.material)})}o.cpl=[new T.Plane(new T.Vector3(0,-1,0),9)];
 o.dig=G(sc);box(o.dig,700,1,700,ML('#c9a878'),0,-1.2,-70);box(o.dig,3,15,130,ML('#b08a5c'),63,0,-70);box(o.dig,3,15,130,ML('#b08a5c'),-63,0,-70);box(o.dig,130,15,3,ML('#b08a5c'),0,0,-134);
 const vs=[];for(let i=0;i<80;i++){const a=rnd()<.5;vs.push(a?[(rnd()<.5?-1:1)*(44+rnd()*13),-128+rnd()*116,0,1.7]:[(rnd()-.5)*112,-70+(rnd()<.5?-1:1)*(44+rnd()*13),0,1.7])}Z.people(o.dig,vs);
 o.dl=[];for(let i=0;i<9;i++)for(const x of[-60,60])add(o.dig,new T.SphereGeometry(.7,10,8),new T.MeshBasicMaterial({color:'#ffe2a0'}),x,11,-126+i*14,0);
 o.slab=G(sc);box(o.slab,300,7,560,ML('#cdbb98'),0,-7.2,-240);box(o.slab,300.5,2,560.5,ML('#c9b594',{emissive:'#6b5a42'}),0,-9.2,-240);
 // campagne : fermes, moulins, arbres ; mur de Paris derrière nous à l'est
 o.cp=G(sc);const t2=[];for(let i=0;i<260;i++){const x=(rnd()-.5)*900,z=-170-rnd()*900;if(x>180&&x<290)continue;t2.push([x,z,1.6+rnd()*1.8])}Z.trees(o.cp,t2);for(let i=0;i<22;i++){const x=(rnd()-.5)*420,z=-190-rnd()*500;if(x>180)continue;const g=G(o.cp,x,0,z);g.rotation.y=rnd()*3;box(g,13,6,8,ML('#ead9b4'));const r=add(g,(()=>{const s=new T.Shape([[-5.2,0],[5.2,0],[0,6]].map(a=>new T.Vector2(...a)));return new T.ExtrudeGeometry(s,{depth:14,bevelEnabled:false})})(),ML('#b98a4a'),-7,6,0);r.rotation.y=Math.PI/2}
 o.mill=[];for(const[x,z]of[[-70,-260],[55,-330],[-130,-420]]){const g=G(o.cp,x,0,z);g.scale.setScalar(1.7);cyl(g,5,3.6,14,ML('#efe4c9'),0,0,0,16);add(g,new T.ConeGeometry(4.3,5,16),wd,0,16.4,0);const v=G(g,0,13.5,4.6);for(let i=0;i<4;i++){const b=G(v);b.rotation.z=i*Math.PI/2;box(b,.4,12,.3,wd,0,0,0);box(b,2.4,9.5,.12,ML('#fbf4e2'),1.2,2.2,0)}o.mill.push(v)}
 const K=[0,54,118],T0=[0,8,-140];
 o.view=(p,a=0)=>look([Math.sin(t0*.35)*2.2,64+a,112-a*.4],[0,L(6,9,0),-120],56);let t0=0;o.vt=t=>t0=t;
 S=[{a:0,y:2026},{a:C[1],y:2026,rew:1},{a:C[2],y:2026},{a:C[3],y:1985},{a:C[4],y:1871},{a:C[8],y:1850},{a:C[11],y:1202},{a:C[15],y:1202,m:'low'},{a:C[16],y:1202},{a:C[16]+.01,y:2027},{a:C[18],y:2028}];S.end=d.dur;o.ys=[2026,2026,2026,1985,1871,1850,1202,1202,1202,2026,2026]}
const seqv=(k)=>back(c01(k));
export function render(t){const[s,i,e]=Z.shotAt(S,t),lt=t-s.a,p=c01(lt/(e-s.a)),y=s.y;const k=c01(lt/.55),gr=eo(k);o.vt(t);
 const mod=y>=1985,t71=y===1871,t50=y===1850,med=y===1202;const rew=i===1;
 let hid=1;const vis=(g,on,sc_=1)=>{g.visible=on;if(on)g.scale.y=Math.max(.001,sc_)};
 vis(o.mod,!med&&!t50,1);vis(o.est,!med);vis(o.tui,t71||t50,t71&&i===4?1:1);
 vis(o.pyr,y>=2026);if(i===3){vis(o.pyr,k<1,1-ei(c01(lt/.35)))}o.bas.visible=y>=2026;o.tour.visible=y>=1985;vis(o.gar,!med);vis(o.ville,!med);o.sold.visible=t71;vis(o.qt,t50,seqv(lt/.7));vis(o.ft,med,i===6?seqv(lt/.75):1);vis(o.cp,med,i===6?seqv((lt-.1)/.8):1);o.gC.visible=!med;
 const U=i>=9;o.dig.visible=o.slab.visible=U;sc.sun.castShadow=!U;o.moat.visible=!U;o.fm.forEach(m=>m.clippingPlanes=U?o.cpl:null);o.lift=0;if(U){vis(o.ft,true);vis(o.mod,true);vis(o.pyr,true);o.tour.visible=o.gC.visible=o.gM.visible=o.gar.visible=o.ville.visible=o.bas.visible=false;o.lift=i===9?eio(c01((lt-.25)/1.1))*78:30}else o.gM.visible=true;
 if(U&&o.lift<9.5){o.ft.visible=o.dig.visible=false;o.gC.visible=true}for(const g of[o.mod,o.pyr,o.slab])g.position.y=o.lift;
 const u=sc.sky.material.uniforms;const n=t71?1:0;u.a.value.set(n?'#3a2440':'#3f97e0');u.b.value.set(n?'#ff9a4a':med?'#fbeccb':'#dff0fb');sc.fog.color.set(n?'#b5653a':med?'#efe6c6':'#dff0fb');sc.fog.near=n?300:420;sc.hemi.intensity=n?.95:1.75;sc.sun.intensity=n?1.3:3.3;sc.sun.color.set(n?'#ff9a50':'#fff0d2');o.fl.intensity=n?1100*(1+.2*Math.sin(t*17)+.12*Math.sin(t*31)):0;
 o.fire.forEach((m,j)=>{m.visible=!!n;if(!n)return;const q=(t*(.7+m.r[2]*.5)+m.r[0])%1,x=(m.r[1]-.5)*215;m.position.set(x+Math.sin(t*3+j)*3,27+q*55*(1.2-Math.abs(x)/170),-470+(m.r[3]-.5)*26);m.scale.setScalar(L(34,9,q));m.material.opacity=.4*(1-q);m.material.color.set(q<.35?'#ffd05a':'#ff6a14')});
 o.smk.forEach((m,j)=>{m.visible=!!n;if(!n)return;const q=(t*.16+m.r[0])%1;m.position.set((m.r[1]-.5)*200+q*90,55+q*210,-485-m.r[2]*50);m.scale.setScalar(50+q*130);m.material.opacity=.42*(1-q)*Math.min(1,q*6)});
 o.mill.forEach((v,j)=>v.rotation.z=t*1.5+j);o.fg.forEach((f,j)=>f.rotation.y=Math.sin(t*5+j)*.35);o.wt.offset.y=t*.03;
 const sw=Math.sin(t*.5)*1.5;let cam_=[[sw,66,112],[0,8,-128],56];
 if(i===0)cam_=[[sw,L(82,66,eo(c01(lt/1.2))),L(140,112,eo(c01(lt/1.2)))],[0,8,-128],56];
 if(t71){const q=eio(c01((t-C[5])/(C[8]-C[5])));cam_=[[sw,66,112],[0,L(8,22,q),L(-128,-300,q)],L(56,30,q)]}
 if(t50){const q=eio(c01((t-C[9])/(C[11]-C[9])));cam_=[[sw,L(66,74,q),112],[0,L(8,4,q),L(-128,-150,q)],L(56,44,q)]}
 if(i===6){const q=eio(c01((t-C[13])/(C[14]-C[13])));cam_=[[sw,66,112],[0,L(24,30,q),L(-128,-70,q)],L(56,38,q)];const r=eio(c01((t-C[14])/.8));if(t>C[14])cam_=[[sw,L(66,92,r),112],[0,L(30,14,r),L(-70,-240,r)],L(38,50,r)]}
 if(i===7||i===8)cam_=i===7?[[L(-60,-30,p),L(16,20,p),L(74,60,p)],[0,33,-70],56]:[[sw,66,112],[0,24,-90],52];
 if(i===9)cam_=[[L(-24,18,p),L(52,44,p),L(128,112,p)],[0,L(14,32,eio(c01((lt-.25)/1.1))),-70],60];
 if(i===10)cam_=[[52,L(9,8,p),L(6,-22,p)],[L(46,49,p),L(8,9,p),-130],62];
 if(rew){const r=lt;cam_[0]=[sw+Math.sin(t*60)*.35,66,112]}
 look(...cam_);sc.sunAt(0,0,-60);
 Z.frame(sc,t,()=>{let Y=o.ys[i],pv=i?o.ys[i-1]:2026;if(rew){Y=Math.round(2026-ei(p)*824)}else if(lt<.45&&pv!==Y)Y=Math.round(L(pv,Y,eo(lt/.45)));if(i===3)Y='1988';if(i===2||i===0)Y=2026;if(i<=0)Z.hookBox(['On *remonte le temps*','sans bouger.'],1-seg(t,C[1]-.1,C[1]+.1));else if(i<9)Z.big(''+Y,420,230,1,'#ffc83d');if(i===9)Z.chip('SOUS LE MUSÉE');if(i===10)Z.sign('Tu les as vus ?',seg(t,D.voice-.5,D.voice-.2));const tr=[3,4,5,6,10].includes(i);Z.flash(i&&lt<(tr?.16:.07)?(tr?.75:.25)*(1-lt/(tr?.16:.07)):0)})}
