addEventListener('error',e=>{if(document.getElementById('oops'))return;const d=document.createElement('div');d.id='oops';d.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:99;background:#400;color:#fff;padding:10px';d.textContent='Game error: '+e.message;document.body.appendChild(d)})


"use strict";
const T=THREE,$=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const MUS=['biceps','triceps','chest','shoulders','back','legs'];
/* ---------- data ---------- */
const EX={
curl:{n:'Dumbbell Bicep Curls',w:4,m:{biceps:1},tool:'db'},
hammer:{n:'Hammer Curls',w:5,m:{biceps:.8,triceps:.3},tool:'ham'},
conc:{n:'Concentration Curls',w:4,m:{biceps:1.2},tool:'one',lv:1},
bcurl:{n:'Barbell Curls',w:10,m:{biceps:1.1},tool:'bar'},
bench:{n:'Bench Press',w:20,m:{chest:1,triceps:.7},tool:'bar'},
incline:{n:'Incline Dumbbell Press',w:8,m:{chest:.9,shoulders:.5,triceps:.4},tool:'db',lv:1},
fly:{n:'Chest Fly',w:5,m:{chest:1.2},tool:'db',lv:1},
push:{n:'Push-ups',w:0,m:{chest:.8,triceps:.8}},
lunge:{n:'Lunges',w:4,m:{legs:1},tool:'db'},
press:{n:'Shoulder Press',w:6,m:{shoulders:1,triceps:.7},tool:'db'},
lat:{n:'Lateral Raises',w:3,m:{shoulders:1.2},tool:'db'},
front:{n:'Front Raises',w:3,m:{shoulders:1.1},tool:'db',lv:1},
pulld:{n:'Lat Pulldown',w:20,m:{back:1.2,biceps:.3},tool:'wide'},
row:{n:'Seated Cable Rows',w:20,m:{back:1.1,biceps:.3},tool:'short'},
pull:{n:'Pull-ups',w:0,m:{back:1.3,biceps:.5},lv:2},
squat:{n:'Squats',w:20,m:{legs:1.4},tool:'bar'},
legp:{n:'Leg Press',w:40,m:{legs:1.3}},
calf:{n:'Calf Raises',w:10,m:{legs:.9},tool:'db'}};
const WT=[1,2,3.2],RANK=['Beginner','Intermediate','Pro'],NEED=[0,30,65];
/* stations: area 0 Iron Shed, 1 Power Hall, 2 Elite Arena */
const ST=[
{id:'db',n:'Dumbbell Rack',x:-6,z:-4,a:0,ex:['curl','hammer','conc']},
{id:'bar',n:'Barbell Stand',x:-2,z:-4,a:0,ex:['bcurl']},
{id:'bench',n:'Flat Bench',x:2,z:-4,a:0,ex:['bench']},
{id:'sh',n:'Shoulder Zone',x:6,z:-4,a:0,ex:['press','lat','front']},
{id:'mat',n:'Training Mat',x:-5.5,z:3,a:0,ex:['push','lunge']},
{id:'inc',n:'Incline Bench',x:12,z:-4,a:1,cost:60,ex:['incline','fly']},
{id:'latm',n:'Lat Pulldown',x:16,z:-4,a:1,cost:80,ex:['pulld']},
{id:'rowm',n:'Cable Row',x:20,z:-4,a:1,cost:80,ex:['row']},
{id:'squat',n:'Squat Rack',x:13,z:3,a:1,cost:100,ex:['squat']},
{id:'pu',n:'Pull-up Bar',x:26,z:-4,a:2,cost:100,ex:['pull']},
{id:'lp',n:'Leg Press',x:31,z:-4,a:2,cost:120,ex:['legp']},
{id:'calf',n:'Calf Block',x:28,z:3,a:2,cost:60,ex:['calf']}];
const AREAS=[{n:'Iron Shed',cost:0,col:0x5a4a40},{n:'Power Hall',cost:150,col:0x2f4a5c},{n:'Elite Arena',cost:400,col:0x3c2f55}];
const SKIN=[0xf0c29c,0xd9a27a,0xb87a50,0x8a5635,0x5e3a26],HAIRC=[0x17110d,0x4a2f1a,0x8a5a2a,0xd8b25a];
const CLOTH=[{n:'Grey tee',c:0x8d98a0,p:0},{n:'Red tee',c:0xc33b32,p:60},{n:'Blue tee',c:0x2b62c9,p:60},{n:'Black stringer',c:0x17191d,p:150},{n:'Champion gold',c:0xd9a520,p:600}];
const SHOES=[{n:'Old sneakers',c:0x777777,p:0},{n:'White trainers',c:0xeeeeee,p:80},{n:'Red lifters',c:0xc0392b,p:200}];
const ACC=[{id:'band',n:'Headband',p:50},{id:'wrist',n:'Wrist wraps',p:70},{id:'belt',n:'Lifting belt',p:180},{id:'phones',n:'Headphones',p:250}];
const HAIR=['Short','Spiky','Curly','Buzz','Long top'],FACE=['Calm','Smile','Determined'];
const GEAR=[{n:'Rubber starter gear',p:0},{n:'Chrome dumbbells (+25% XP, coins)',p:150},{n:'Competition plates (+60% XP, coins)',p:350}];
/* ---------- save ---------- */
const KEY='bodyRevenge2';
const DEF={hero:'Rezwan',bully:'Rakib',a:'Nowfil',b:'Tanim'};
const fresh=()=>({names:{hero:'',bully:'',a:'',b:''},low:matchMedia('(pointer:coarse)').matches,created:false,mute:false,mission:1,coins:0,xp:{biceps:0,triceps:0,chest:0,shoulders:0,back:0,legs:0},stam:100,areas:[1,0,0],own:[],gear:0,
look:{skin:1,hair:0,hairC:0,face:0,cloth:0,shoe:0,acc:{},height:1,width:1},cl:[0],sh:[0],acc:[],sets:{},m4:{},done:false});
let S=fresh();
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.xp)S=Object.assign(fresh(),d)}catch(e){}
/* story text is written with the default names; swap in the player's in one pass */
const clean=v=>v.replace(/[<>&"'`]/g,'').slice(0,12);
const nm=k=>clean(String(S.names?.[k]??'')).trim()||DEF[k];
const N=t=>t.replace(new RegExp(Object.values(DEF).join('|'),'g'),w=>nm(Object.keys(DEF).find(k=>DEF[k]==w)));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const dev=m=>clamp(S.xp[m],0,100);
const levels=()=>Object.fromEntries(MUS.map(m=>[m,1+Math.floor(dev(m)/4)*4*.49]));
const avg=()=>MUS.reduce((a,m)=>a+dev(m),0)/6;
const level=()=>avg()>=NEED[2]?2:avg()>=NEED[1]?1:0;
const strength=()=>MUS.reduce((a,m)=>a+10+Math.round(dev(m)*2),0);
/* ---------- renderer ---------- */
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color(0x0c141a);
const cam=new T.PerspectiveCamera(55,1,.1,200);
const hemi=new T.HemisphereLight(0xdcefff,0x4a3a30,1.5);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff1da,2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:50});scene.add(sun,sun.target);
const MC={};
function mat(c,r=.7,m=0){const k=c+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}))}
function mesh(g,m,p,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o}
const box=(p,w,h,d,c,x,y,z,r,m)=>mesh(new T.BoxGeometry(w,h,d),mat(c,r,m),p,x,y,z);
const cyl=(p,r,h,c,x,y,z,met=.6,r2)=>mesh(new T.CylinderGeometry(r,r2??r,h,32),mat(c,.35,met),p,x,y,z);
const SG=new T.SphereGeometry(1,28,20);
const ball=(p,m,x,y,z,sx,sy,sz)=>{const o=mesh(SG,m,p,x,y,z);o.scale.set(sx,sy??sx,sz??sx);return o};
/* ---------- character ---------- */
function makeChar(look,lv){
 const g=k=>Math.pow(clamp((lv[k]-1)/49,0,1),.65);
 const B=g('biceps'),Tr=g('triceps'),C=g('chest'),Sh=g('shoulders'),Bk=g('back'),L=g('legs');
 const skin=mat(SKIN[look.skin],.55),top=mat(look.top??CLOTH[look.cloth].c,.8),pants=mat(look.pants??0x20262e,.85),shoe=mat(look.shoeC??SHOES[look.shoe].c,.5),hair=mat(HAIRC[look.hairC],.9);
 const root=new T.Group(),J={};
 const lathe=(p,pts,m)=>mesh(new T.LatheGeometry(pts.map(a=>new T.Vector2(a[0],a[1])),18),m,p);
 const joint=(name,p,x,y,z)=>{const j=new T.Group();j.position.set(x,y,z);p.add(j);J[name]=j;return j};
 const hips=joint('hips',root,0,.98,0);
 ball(hips,pants,0,.01,0,.15+.02*L,.11,.11+.015*L);
 const spine=joint('spine',hips,0,.03,0);
 const wa=.118+.012*C,ch=.14+.05*C+.04*Bk,sw=(.15+.075*Sh+.035*Bk)*look.width;
 const tor=lathe(spine,[[.001,0],[wa+.012,.02],[wa,.14],[ch*.92,.28],[ch,.38],[sw*.98,.47],[sw*.72,.54],[.055,.58],[.001,.59]],top);tor.scale.z=.64+.1*C;
 for(const s of[-1,1]){
  
  ball(spine,top,s*(.05+.06*Bk),.33,-.02,.04+.065*Bk,.12+.05*Bk,.05+.042*Bk);
  ball(spine,(look.tee??look.cloth!=3)?top:skin,s*.06,.535,-.012,.065+.055*Sh+.02*Bk,.024+.042*Bk,.04+.008*Bk);
 }
 cyl(spine,.042+.028*((Sh+Bk)/2),.11,SKIN[look.skin],0,.62,0,0);
 const head=joint('head',spine,0,.74,0);
 ball(head,skin,0,0,0,.105,.128,.11);
 for(const s of[-1,1]){
  ball(head,mat(0xffffff),s*.037,.012,.098,.018,.012,.01);ball(head,mat(0x1a1410),s*.037,.012,.108,.008);
  const br=box(head,.04,.009,.012,HAIRC[look.hairC],s*.038,.042,.103);br.rotation.z=look.face==2?s*.3:0;
  ball(head,skin,s*.106,0,0,.016,.028,.02);
 }
 ball(head,skin,0,-.018,.106,.016,.03,.02);ball(head,skin,0,-.036,.11,.021,.012,.016);
 ball(head,skin,0,-.062,.04,.075,.06,.068);ball(head,hair,0,.02,-.028,.108,.11,.097);
 if(look.face==1){const m=mesh(new T.TorusGeometry(.028,.006,6,14,Math.PI),mat(0x8a3c38),head,0,-.052,.104);m.rotation.z=Math.PI}
 else ball(head,mat(0xa45650),0,-.063,.102,.027,.008,.009);
 const h=look.hair,cap=(sy,y)=>{const m=mesh(new T.SphereGeometry(1,20,12,0,7,0,1.45),hair,head,0,y,-.008);m.scale.set(.114,sy,.12);m.rotation.x=-.32};
 cap(h==3?.132:.145,.008);
 if(h==1)for(let i=0;i<14;i++){const a=i*2.4,r=.02+.005*i;const c=mesh(new T.ConeGeometry(.025,.08,6),hair,head,Math.cos(a)*r,.14-r*.25,Math.sin(a)*r-.01);c.rotation.set(Math.sin(a)*r*5,0,-Math.cos(a)*r*5)}
 if(h==2)for(let i=0;i<26;i++){const a=i*2.4,r=.015+.0033*i;ball(head,hair,Math.cos(a)*r,.135-r*r*5,Math.sin(a)*r-.015,.032)}
 if(h==4)ball(head,hair,0,.12,.015,.085,.055,.11);
 const a=look.acc||{};
 if(a.band){const m=mesh(new T.TorusGeometry(.107,.014,8,24),mat(0xe23b2e),head,0,.062,0);m.rotation.x=1.45}
 if(a.phones){mesh(new T.TorusGeometry(.128,.012,8,24,Math.PI),mat(0x222222),head);for(const s of[-1,1])ball(head,mat(0x222222,.3),s*.122,-.005,0,.025,.045,.038)}
 cyl(spine,wa+.016,.04,0x111418,0,.015,0,.1).scale.z=.68;
 if(a.belt){const m=cyl(spine,wa+.022,.075,0x5a3418,0,.08,0,.1);m.scale.z=.7}
 for(const s of[-1,1]){
  const n=s<0?'R':'L';
  const sho=joint('sh'+n,spine,s*(sw+.012),.47,0);
  ball(sho,(look.tee??look.cloth!=3)?top:skin,-s*.004,-.035,0,.045+.033*Sh,.072+.035*Sh,.048+.032*Sh);
  const ur=.033+.012*(B+Tr);
  lathe(sho,[[.001,-.31],[.031+.008*B,-.3],[ur,-.2],[ur+.006,-.1],[.04+.016*Sh,0],[.001,.02]],skin);
  ball(sho,skin,0,-.16,.008+.022*B,.028+.03*B,.075+.015*B,.026+.035*B);
  ball(sho,skin,0,-.13,-.012-.016*Tr,.028+.028*Tr,.09,.024+.034*Tr);
  const el=joint('el'+n,sho,0,-.3,0);
  const fr=.033+.022*(B*.6+Tr*.4);
  lathe(el,[[.001,-.28],[.022+.008*B,-.27],[fr,-.09],[.03+.01*B,0],[.001,.02]],skin);
  if(a.wrist)cyl(el,.031+.008*B,.05,0x111111,0,-.24,0,0);
  const hd=joint('hd'+n,el,0,-.3,0);ball(hd,skin,0,-.012,0,.024,.042,.036);
  for(let i=0;i<4;i++)box(hd,.022,.05,.014,SKIN[look.skin],0,-.062,-.024+i*.016);const th=box(hd,.016,.045,.016,SKIN[look.skin],-s*.008,-.022,.04);th.rotation.x=-.6;
  ball(el,skin,0,0,0,.031+.01*B);
  if(look.tee??look.cloth!=3){lathe(sho,[[.001,-.17],[.05+.014*(B+Tr),-.17],[.056+.018*Sh,-.04],[.04,.03],[.001,.04]],top);ball(spine,top,s*sw*.9,.475,0,.075,.055,.065)}
  const hip=joint('hp'+n,hips,s*(.082+.025*L),-.02,0);
  const tr=.056+.052*L;
  lathe(hip,[[.001,-.46],[.044+.016*L,-.44],[tr,-.27],[tr+.018,-.12],[.07+.025*L,0],[.001,.03]],pants);
  ball(hip,pants,s*.008,-.2,.015+.02*L,.04+.045*L,.16,.04+.04*L);
  const kn=joint('kn'+n,hip,0,-.45,0);ball(kn,skin,0,0,.004,.047+.014*L);
  const cr=.042+.032*L;
  lathe(kn,[[.001,-.45],[.03+.008*L,-.43],[.036+.012*L,-.3],[cr,-.14],[.044+.014*L,0],[.001,.02]],skin);
  ball(kn,skin,0,-.14,-.015-.02*L,.028+.028*L,.1,.026+.03*L);
  const ft=joint('ft'+n,kn,0,-.45,0);
  cyl(kn,.038+.008*L,.09,0xf2f2f2,0,-.41,0,0,.034);ball(ft,shoe,0,-.035,.055,.058,.045,.125);ball(ft,shoe,0,-.015,.005,.052,.055,.065);for(let i=0;i<3;i++)box(ft,.05,.008,.012,0xffffff,0,.012-i*.011,.075+i*.022);box(ft,.1,.022,.23,0xdddddd,0,-.069,.055);
 }
 root.scale.setScalar(look.height);root.userData.J=J;bake(root);return root;
}
function bake(o){[...o.children].forEach(c=>{if(!c.isMesh)bake(c)});
 const by=new Map();for(const c of o.children)if(c.isMesh){if(!by.has(c.material))by.set(c.material,[]);by.get(c.material).push(c)}
 for(const[m,list]of by){if(list.length<2)continue;const P_=[],N=[];
  for(const c of list){c.updateMatrix();const g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();g.applyMatrix4(c.matrix);for(const v of g.attributes.position.array)P_.push(v);for(const v of g.attributes.normal.array)N.push(v);g.dispose();if(c.geometry!==SG)c.geometry.dispose();o.remove(c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));mesh(g,m,o)}}
function dispose(o){o.traverse(m=>{if(m.geometry&&m.geometry!==SG)m.geometry.dispose()});o.removeFromParent()}
function zero(c){const J=c.userData.J;for(const k in J)J[k].rotation.set(0,0,0);J.hips.position.set(0,.98,0)}
/* ---------- props ---------- */
function dumbbell(k=1){const g=new T.Group();const gc=[0x222428,0xc9ced4,0x222428][S.gear];
 const h=cyl(g,.014,.22,0xaab0b8,0,0,0,.9);h.rotation.z=Math.PI/2;
 for(const s of[-1,1])for(let i=0;i<2;i++){const p=cyl(g,(.052-i*.008)*k,.028,i&&S.gear==2?0xc0392b:gc,s*(.075+i*.03),0,0,S.gear==1?.9:.3);p.rotation.z=Math.PI/2}
 for(const s of[-1,1]){const q=mesh(new T.TorusGeometry(.038*k,.006,6,24),mat(0x8d949c,.3,.9),g,s*.09,0,0);q.rotation.y=Math.PI/2;const c=cyl(g,.022,.02,0xd5dae0,s*.128,0,0,.95);c.rotation.z=Math.PI/2}bake(g);return g}
function barbell(len,k=1){const g=new T.Group();const h=cyl(g,.014,len,0xbfc5cc,0,0,0,.95);h.rotation.z=Math.PI/2;
 if(len>1.2)for(const s of[-1,1])for(let i=0;i<2;i++){const p=cyl(g,(.17-i*.04)*k,.045,S.gear==2?[0xc0392b,0x2b62c9][i]:0x1b1d20,s*(len/2-.14+i*.05),0,0,.4);p.rotation.z=Math.PI/2}
 if(len>1.2)for(const s of[-1,1]){const q=mesh(new T.TorusGeometry(.13*k,.012,8,32),mat(0x555b63,.35,.85),g,s*(len/2-.165),0,0);q.rotation.y=Math.PI/2;const c=cyl(g,.035,.07,0xd5dae0,s*(len/2-.04),0,0,.95);c.rotation.z=Math.PI/2}bake(g);return g}
/* ---------- world ---------- */
const obst=[],stGroups={},doors=[];
function sign(text,w,h,bg='#14212a',fg='#ffcb2f'){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');
 x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;let fs=c.height*.55;x.font=`bold ${fs}px Impact,Arial Narrow,sans-serif`;while(x.measureText(text).width>480){fs-=2;x.font=`bold ${fs}px Impact,Arial Narrow,sans-serif`}
 x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,c.height/2);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}))}
function place(o,x,y,z,p=scene){o.position.set(x,y,z);p.add(o);return o}
const mirrorRT=new T.WebGLRenderTarget(1024,512,{samples:2});
const mirrorMat=new T.ShaderMaterial({uniforms:{t:{value:mirrorRT.texture},res:{value:new T.Vector2()}},
 vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D t;uniform vec2 res;void main(){vec2 u=gl_FragCoord.xy/res;vec3 c=texture2D(t,vec2(1.-u.x,u.y)).rgb*.85+vec3(.02,.035,.045);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
const mirrors=new T.Group();scene.add(mirrors);
(function buildGym(){
 const spans=[[-9,9],[9,23],[23,35]];
 spans.forEach(([a,b],i)=>{const w=b-a,cx=(a+b)/2;
  box(scene,w,.2,15,AREAS[i].col,cx,-.1,0,.9);
  for(let x=a+1;x<b;x+=2)box(scene,.03,.01,15,0x111418,x,.003,0);
  box(scene,w,4,.3,[0x8a5a46,0x3d6478,0x54417a][i],cx,2,-7.15,.9);
  box(scene,w,.8,.3,0x24303a,cx,.4,7.65);
  place(sign(AREAS[i].n.toUpperCase(),4,.7),cx,3.45,-6.98);
  const m=new T.Mesh(new T.PlaneGeometry(w-2,2.2),mirrorMat);place(m,cx,1.55,-6.98,mirrors);
  for(let x=a+1;x<=b-1;x+=(w-2)/4)box(scene,.05,2.25,.05,0x1b2329,x,1.55,-6.96);
  for(let x=a+2;x<b;x+=4)box(scene,1.6,.05,.3,0xffffff,x,3.95,-6).material=new T.MeshBasicMaterial({color:0xfff6df});
 });
 for(const x of[-9.15,35.15])box(scene,.3,4,15,0x39454f,x,2,.25);
 [9,23].forEach((x,i)=>{box(scene,.3,4,9,0x39454f,x,2,-2.6);box(scene,.3,4,2.6,0x39454f,x,2,6.2);
  const d=new T.Group();box(d,.18,3,3,0x99722a,0,1.5,0,.4,.6);
  const s=sign(`${AREAS[i+1].n.toUpperCase()}  ${AREAS[i+1].cost} COINS`,2.8,.5);s.rotation.y=-Math.PI/2;s.position.set(-.11,1.8,0);d.add(s);
  place(d,x,0,3.4);doors.push(d)});
 const ex=box(scene,1.6,2.6,.2,0x2a7a5c,0,1.3,7.45);place(sign('EXIT TO SCHOOL',1.5,.35),0,2.85,7.3).rotation.y=Math.PI;
 /* plants, lockers, water */
 for(const x of[-8.3,8.3,22.3,34.3]){cyl(scene,.3,.6,0x7a4a30,x,.3,6.6,0);ball(scene,mat(0x2f7d46),x,1,6.6,.45,.6,.45);obst.push([x,6.6,.5])}
 for(let i=0;i<4;i++)box(scene,.6,1.9,.55,0x46687a,-8.6,.95,-1+i*.62,.4,.5);
})();
function bench(g,z,len,h=.45){box(g,.42,.12,len,0x9b2f2a,0,h-.06,z);for(const s of[-1,1])box(g,.36,h-.12,.08,0x2a2f35,0,(h-.12)/2,z+s*(len/2-.1),.4,.7)}
function post(g,x,z,h){box(g,.1,h,.1,0x2b3138,x,h/2,z,.4,.7);box(g,.16,.06,.6,0x2b3138,x,.03,z,.4,.7)}
function stack(g,x,z){post(g,x,z,2.35);for(let i=0;i<9;i++)box(g,.42,.075,.2,0x16181b,x,.3+i*.085,z-.14,.4,.6)}
ST.forEach(s=>{
 const g=new T.Group();g.position.set(s.x,0,s.z);scene.add(g);stGroups[s.id]=g;
 const gear=new T.Group();g.add(gear);g.userData.gear=gear;
 const zf=-1.6;
 if(s.id=='db'||s.id=='sh'){for(const y of[.45,.85]){box(gear,2.2,.07,.45,0x2b3138,0,y,zf,.4,.7);for(let i=0;i<5;i++){const d=dumbbell(.8+i*.12);d.rotation.y=Math.PI/2;place(d,-.9+i*.45,y+.1,zf,gear)}}post(gear,-1.05,zf,.9);post(gear,1.05,zf,.9);const b=new T.Group();b.position.x=1.25;gear.add(b);bench(b,0,.45)}
 if(s.id=='bar'){for(const x of[-.7,.7])post(gear,x,zf,1.1);for(let i=0;i<3;i++){const b=barbell(1.6,.8);place(b,0,.45+i*.33,zf+.08,gear)}}
 if(s.id=='bench'){bench(gear,.0,1.4);for(const x of[-.55,.55])post(gear,x,-.62,1.15)}
 if(s.id=='inc'){bench(gear,.25,.5);const b=box(gear,.42,.1,.9,0x9b2f2a,0,.72,-.28);b.rotation.x=.72;box(gear,.2,.6,.1,0x2a2f35,0,.3,-.4)}
 if(s.id=='mat'){box(gear,2,.04,2.4,0x276a8c,0,.02,0,.95)}
 if(s.id=='latm'){bench(gear,0,.45);stack(gear,0,-.75);box(gear,.1,.1,1,0x2b3138,0,2.35,-.3,.4,.7)}
 if(s.id=='rowm'){bench(gear,-.05,.6);stack(gear,0,1.6);box(gear,.6,.4,.08,0x2b3138,0,.25,.95,.4,.7)}
 if(s.id=='squat'){for(const x of[-.75,.75])for(const z of[-.45,.45])post(gear,x,z,2.2);for(const x of[-.75,.75])box(gear,.08,.08,1,0xc0392b,x,2.2,0)}
 if(s.id=='pu'){for(const x of[-.8,.8])post(gear,x,0,2.55);const b=cyl(gear,.022,1.7,0xbfc5cc,0,2.5,0,.95);b.rotation.z=Math.PI/2}
 if(s.id=='lp'){box(gear,.6,.15,.6,0x9b2f2a,0,.3,-.4);const b=box(gear,.6,.12,.8,0x9b2f2a,0,.65,-.9);b.rotation.x=1;for(const x of[-.5,.5]){const r=box(gear,.08,.08,2.2,0x2b3138,x,.75,.55,.4,.7);r.rotation.x=-.65}}
 if(s.id=='calf'){box(gear,.9,.12,.3,0x2b3138,0,.06,.07,.5,.5);for(const x of[-.7,.7])post(gear,x,-.3,1.2)}
 const l=sign(s.n,1.5,.3);l.position.set(0,2.75,-.2);g.add(l);g.userData.label=l;
 const ring=new T.Mesh(new T.RingGeometry(1.05,1.15,40),new T.MeshBasicMaterial({color:0xffcb2f,transparent:true,opacity:.45}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;g.add(ring);
 obst.push([s.x,s.z,.55]);
});
/* school */
const SX=100;
(function(){box(scene,24,.2,18,0x55664a,SX,-.1,0,.6);box(scene,7,.02,18,0x6e6a63,SX,.01,0,.35);
 box(scene,18,5,.4,0xc0714f,SX,2.5,-7,.9);for(let i=-3;i<=3;i++)if(i)for(const y of[1.5,3.6])box(scene,1.3,1.1,.05,0x9fd4ea,SX+i*2.4,y,-6.77,.1,.5);
 box(scene,1.8,2.6,.1,0x5a3a28,SX,1.3,-6.76);place(sign('NORTHFIELD HIGH SCHOOL',8,.8,'#eee4d0','#3a2418'),SX,4.6,-6.77);
 for(const x of[-9,9]){cyl(scene,.25,2,0x6b4a30,SX+x,1,-2,0);ball(scene,mat(0x3f8a44),SX+x,2.7,-2,1.4)}
 for(let i=0;i<6;i++)box(scene,.6,1.9,.4,0x3f6fa0,SX-7+i*.62,.95,-6.55,.4,.5)})();
const flat=n=>Object.fromEntries(MUS.map(m=>[m,n]));
const npc=(look,lv,x,z,ry)=>{const c=makeChar(Object.assign({skin:1,hair:0,hairC:0,face:0,cloth:0,shoe:0,width:1,height:1},look),flat(lv));c.position.set(x,0,z);c.rotation.y=ry;scene.add(c);return c};
const coach=npc({skin:2,hair:3,top:0x1f8a5f,tee:1,face:1,height:1.04},27,-1.5,3,.3);obst.push([-1.5,3,.4]);
place(sign('COACH RAFI',.9,.2),0,2.02,0,coach);
const marcus=npc({skin:0,hair:1,hairC:2,top:0x8e1f2b,tee:1,pants:0x2b3a55,face:2,height:1.09},14,SX+1,-.5,-.9);
const crowd=[[SX+1.5,-1.5,-.8,0,0x3a6ea5,3],[SX+1.5,.5,-1.2,4,0xd98c2b,2],[SX-2.6,-1.6,1,2,0x6a4c93,0],[SX-2.9,.9,1.6,3,0x2a9d8f,4]].map(([x,z,r,sk,c,h])=>npc({skin:sk,hair:h,top:c,tee:1,pants:0x333a48},3,x,z,r));
let tags=[];
function nameSigns(){tags.forEach(t=>{t.material.map.dispose();t.material.dispose();t.geometry.dispose();t.removeFromParent()});
 tags=[[marcus,'bully'],[crowd[0],'a'],[crowd[1],'b']].map(([c,k])=>place(sign(nm(k).toUpperCase(),.7,.18),0,2.05,0,c))}
nameSigns();
/* ---------- graphics layers ---------- */
/* 2: procedural PBR textures and environment light */
function tex(size,draw,srgb){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
const speck=(x,n,count,lo,hi,sz)=>{for(let i=0;i<count;i++){const v=lo+Math.random()*(hi-lo)|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*n,Math.random()*n,sz,sz)}};
const rubber=tex(256,(x,n)=>{x.fillStyle='#ccc';x.fillRect(0,0,n,n);speck(x,n,5000,140,255,2);x.strokeStyle='#555';x.lineWidth=3;x.strokeRect(0,0,n,n)},true);
const rubberH=tex(256,(x,n)=>{x.fillStyle='#888';x.fillRect(0,0,n,n);speck(x,n,4000,70,200,3)});
const brickDraw=col=>(x,n)=>{x.fillStyle=col?'#8c8c8c':'#333';x.fillRect(0,0,n,n);for(let row=0;row<8;row++)for(let i=-1;i<4;i++){const v=col?190+((row*7+i*13+40)%6)*11:200;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i*64+(row%2)*32+3,row*32+3,58,26)}speck(x,n,1500,col?150:120,col?240:230,2)};
const brick=tex(256,brickDraw(true),true),brickH=tex(256,brickDraw(false));
const leather=tex(128,(x,n)=>{x.fillStyle='#888';x.fillRect(0,0,n,n);speck(x,n,2600,60,210,2)});
const rep=(t,u,v)=>{const c=t.clone();c.repeat.set(u,v);c.needsUpdate=true;return c};
const pm=new T.PMREMGenerator(R);
{const e=new T.Scene();e.background=new T.Color(0x1a222b);for(const[c,x,y,z,w,h,d]of[[0xffffff,0,4,0,6,.1,2],[0xffd9a0,-5,1.5,0,.1,2,5],[0x7fb6ff,5,1.5,0,.1,2,5],[0x4a3a30,0,-3,0,10,.1,10]]){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(c>0x800000?3:1)}));m.position.set(x,y,z);e.add(m)}
 scene.environment=pm.fromScene(e,.04).texture}
hemi.intensity=.8;
function roundBox(w,h,d){const b=Math.min(.035,h*.3,d*.3,w*.3),sh=new T.Shape(),x=w/2-b,y=h/2-b,q=Math.min(b,x,y);
 sh.moveTo(-x+q,-y);sh.lineTo(x-q,-y);sh.quadraticCurveTo(x,-y,x,-y+q);sh.lineTo(x,y-q);sh.quadraticCurveTo(x,y,x-q,y);sh.lineTo(-x+q,y);sh.quadraticCurveTo(-x,y,-x,y-q);sh.lineTo(-x,-y+q);sh.quadraticCurveTo(-x,-y,-x+q,-y);
 const g=new T.ExtrudeGeometry(sh,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:4});g.translate(0,0,-(d-2*b)/2);return g}
const WALLS=[0x8a5a46,0x3d6478,0x54417a,0xc0714f,0x39454f],FLOORS=AREAS.map(a=>a.col);
scene.traverse(o=>{if(!o.isMesh||o.geometry.type!='BoxGeometry')return;const{width:w,height:h,depth:d}=o.geometry.parameters,c=o.material.color?.getHex();
 if(h==.2&&FLOORS.includes(c))o.material=new T.MeshStandardMaterial({color:c,map:rep(rubber,w/1.5,d/1.5),bumpMap:rep(rubberH,w/1.5,d/1.5),bumpScale:1.5,roughness:.55,metalness:.05,envMapIntensity:.5});
 else if(WALLS.includes(c)&&h>=3){const u=Math.max(w,d)/2;o.material=new T.MeshStandardMaterial({color:c,map:rep(brick,u,h/2),bumpMap:rep(brickH,u,h/2),bumpScale:4,roughness:.85,envMapIntensity:.3})}
 else if(c==0x9b2f2a){o.geometry=roundBox(w,h,d);o.material=new T.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.4,clearcoatRoughness:.35,bumpMap:rep(leather,.02+2,2),bumpScale:.8})}});
/* 1: extra architecture */
for(let x=-7;x<35;x+=4){box(scene,.12,.2,13.8,0x20272e,x,4.15,-.1,.4,.7);for(const z of[-5,0,5])box(scene,.3,.08,.3,0x3a434c,x,4,z,.4,.7)}
for(const z of[-6.7,-6.45]){const p=cyl(scene,.06,44,0x6d7680,13,3.93,z,.85);p.rotation.z=Math.PI/2}
for(const x of[-7.2,8.2]){const tr=new T.Group();box(tr,.1,1.1,.1,0x2b3138,0,.55,0,.4,.8);for(let i=0;i<3;i++)for(const d of[-1,1]){const p=cyl(tr,.22-i*.04,.07,0x17191c,d*.11,.35+i*.33,0,.4);p.rotation.z=Math.PI/2;mesh(new T.TorusGeometry(.17-i*.035,.012,8,32),mat(0x5a626b,.3,.9),tr,d*.15,.35+i*.33,0).rotation.y=Math.PI/2}place(tr,x,0,-6.1)}
/* 4: emissive lamps and neon for bloom */
const glow=(c,k)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)});
const NEON=[0xff7a1a,0x19c8ff,0xb35cff];
[[-9,9],[9,23],[23,35]].forEach(([a,b],i)=>{const m=glow(NEON[i],3.2),w=b-a-.6,cx=(a+b)/2;
 for(const y of[.3,2.86])mesh(new T.BoxGeometry(w,.035,.035),m,scene,cx,y,-6.92).castShadow=false;
 const pl=new T.PointLight(NEON[i],9,10,1.8);place(pl,cx,2.6,-5.2)});
/* 5: light shafts and haze */
const shaftMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{time:{value:0}},
 vertexShader:'varying vec3 n,v,w;varying vec2 q;void main(){q=uv;vec4 wp=modelMatrix*vec4(position,1.);w=wp.xyz;n=normalize(normalMatrix*normal);vec4 mv=viewMatrix*wp;v=-mv.xyz;gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform float time;varying vec3 n,v,w;varying vec2 q;void main(){float edge=pow(abs(dot(normalize(n),normalize(v))),2.5);float dust=.75+.25*sin(w.x*3.+time*.5)*sin(w.y*4.-time*.7)*sin(w.z*3.+time*.3);float a=edge*smoothstep(0.,.75,q.y)*.11*dust;gl_FragColor=vec4(vec3(1.,.86,.62)*a,1.);}'});
for(let x=-7;x<35;x+=4){const lamp=mesh(new T.CylinderGeometry(.2,.28,.14,20),mat(0x20262c,.4,.8),scene,x,3.82,-2);lamp.castShadow=false;
 mesh(new T.CircleGeometry(.22,20),glow(0xffe2ae,6),scene,x,3.74,-2).rotation.x=Math.PI/2;
 mesh(new T.CylinderGeometry(.22,1.25,3.7,28,1,true),shaftMat,scene,x,1.9,-2).castShadow=false}
scene.fog=new T.FogExp2(0x131c25,.016);
/* 6: rainy windows and falling rain */
const glassMat=new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float time;varying vec2 q;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec3 c=mix(vec3(.015,.03,.06),vec3(.07,.13,.22),q.y);float city=step(.78,h(floor(q*vec2(26.,30.))))*step(q.y,.3+.2*h(vec2(floor(q.x*9.),1.)));c+=city*vec3(1.6,1.0,.35)*.7;vec2 g=q*vec2(34.,6.);float id=floor(g.x);g.y+=time*(1.5+h(vec2(id,3.))*2.)+h(vec2(id,7.))*9.;float drop=smoothstep(.45,0.,abs(fract(g.x)-.5))*smoothstep(.55,1.,fract(g.y))*step(.4,h(vec2(id,floor(g.y))));c+=drop*vec3(.35,.5,.7);gl_FragColor=vec4(c,1.);}'});
for(const[x,ry]of[[-8.98,Math.PI/2],[34.98,-Math.PI/2]])for(const z of[-4.6,-1.4,3.6]){const win=new T.Group();mesh(new T.PlaneGeometry(2.4,1.5),glassMat,win).castShadow=false;for(const a of[-1.23,0,1.23])box(win,.07,1.62,.08,0x171c21,a,0,.02);for(const b of[-.79,.79])box(win,2.55,.07,.08,0x171c21,0,b,.02);win.rotation.y=ry;place(win,x,2.55,z)}
const DROPS=1400,rainPos=new Float32Array(DROPS*6),rainGeo=new T.BufferGeometry();
const rainSeed=Array.from({length:DROPS},()=>[Math.random()*22-11,Math.random()*9,Math.random()*18-9,8+Math.random()*5]);
rainGeo.setAttribute('position',new T.BufferAttribute(rainPos,3));
const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xb8d4f0,transparent:true,opacity:.45}));rain.frustumCulled=false;scene.add(rain);
const skyDay=new T.Color(0x86b7df),skyWet=new T.Color(0x3a4654),skyGym=new T.Color(0x0c141a);
function weather(now){const t=now/1000;glassMat.uniforms.time.value=shaftMat.uniforms.time.value=t;
 const school=cam.position.x>60,wet=S.mission<7;rain.visible=school&&wet;
 scene.background.copy(school?(wet?skyWet:skyDay):skyGym);scene.fog.color.copy(scene.background);scene.fog.density=school?(wet?.035:.006):.016;sun.intensity=school&&wet?.9:1.8;
 if(rain.visible)rainSeed.forEach(([x,y,z,v],i)=>{const h=((y-t*v)%9+9)%9;rainPos.set([SX+x,h,z,SX+x+.04,h+.38,z],i*6)}),rainGeo.attributes.position.needsUpdate=true}
/* 3: glossy floor reflection (the wall mirrors are planar too) */
const floorRT=new T.WebGLRenderTarget(512,384);
const floorMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:floorRT.texture},res:{value:mirrorMat.uniforms.res.value}},
 vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
 fragmentShader:'uniform sampler2D t;uniform vec2 res;varying vec3 w;void main(){vec2 u=gl_FragCoord.xy/res;u.y=1.-u.y;vec3 c=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++)c+=texture2D(t,u+vec2(float(i)*.0025,float(j)*.004)).rgb;c/=15.;float f=1.-clamp(normalize(cameraPosition-w).y,0.,1.);gl_FragColor=vec4(c,.07+.35*f*f);\n#include <colorspace_fragment>\n}'});
const floorGloss=new T.Mesh(new T.PlaneGeometry(44,14),floorMat);floorGloss.rotation.x=-Math.PI/2;floorGloss.position.set(13,.008,.2);scene.add(floorGloss);
/* post: HDR target, bloom, grading */
const hdr=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});
const bl=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false}));
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));qs.add(quad);
const QV='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}';
const blurMat=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2()},th:{value:0}},vertexShader:QV,
 fragmentShader:'uniform sampler2D t;uniform vec2 d;uniform float th;varying vec2 q;vec3 s(float o){vec3 c=texture2D(t,q+d*o).rgb;return th>0.?c*clamp(max(c.r,max(c.g,c.b))-th,0.,1.5):c;}void main(){gl_FragColor=vec4(s(0.)*.227+(s(1.385)+s(-1.385))*.316+(s(3.23)+s(-3.23))*.07,1.);}'});
const gradeMat=new T.ShaderMaterial({uniforms:{t:{value:hdr.texture},a:{value:bl[1].texture},b:{value:bl[3].texture},time:{value:0}},vertexShader:QV,
 fragmentShader:'uniform sampler2D t,a,b;uniform float time;varying vec2 q;void main(){vec3 c=texture2D(t,q).rgb+texture2D(a,q).rgb*.45+texture2D(b,q).rgb*.6;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);c*=mix(vec3(.9,1.0,1.1),vec3(1.08,1.0,.91),smoothstep(.1,.7,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);vec2 d=q-.5;c*=1.-dot(d,d)*.65;c+=(fract(sin(dot(q*(time+1.),vec2(12.9898,78.233)))*43758.5)-.5)*.025;gl_FragColor=vec4(c,1.);}'});
function pass(m,target){quad.material=m;R.setRenderTarget(target);R.render(qs,qc)}
function sizePost(){const v=R.getDrawingBufferSize(new T.Vector2());hdr.setSize(v.x,v.y);[4,4,8,8].forEach((n,i)=>bl[i].setSize(Math.max(1,v.x/n|0),Math.max(1,v.y/n|0)))}
function blur(src,out,x,y,th){blurMat.uniforms.t.value=src.texture;blurMat.uniforms.d.value.set(x,y);blurMat.uniforms.th.value=th;pass(blurMat,out)}
function present(){
 if(S.low){R.setRenderTarget(null);R.render(scene,cam);return}
 R.setRenderTarget(hdr);R.render(scene,cam);
 const a=bl[0],b=bl[2];
 blur(hdr,bl[1],1/a.width,0,1.05);blur(bl[1],bl[0],0,1/a.height,0);blur(bl[0],bl[1],1/a.width,0,0);
 blur(bl[1],bl[2],1/b.width,0,0);blur(bl[2],bl[3],0,1/b.height,0);
 gradeMat.uniforms.time.value=performance.now()%1000/1000;pass(gradeMat,null)}
/* ---------- gym members ---------- */
const DOOR={x:5,z:7.4};
const doorPane=[-1,1].map(d=>{const m=new T.Mesh(new T.BoxGeometry(.7,2.3,.05),new T.MeshStandardMaterial({color:0x9fd4ea,transparent:true,opacity:.35}));m.userData.d=d;return place(m,DOOR.x+d*.36,1.15,7.55)});
for(const x of[-.78,.78])box(scene,.1,2.5,.2,0x20282e,DOOR.x+x,1.25,7.55);box(scene,1.66,.12,.2,0x20282e,DOOR.x,2.5,7.55);
place(sign('ENTRANCE',1.3,.26),DOOR.x,2.75,7.45).rotation.y=Math.PI;
function treadmill(x,z){box(scene,1.5,.16,.7,0x17191d,x,.08,z);box(scene,1.3,.02,.5,0x303438,x,.17,z);for(const d of[-.3,.3]){box(scene,.06,1.05,.06,0x8a949c,x+.68,.65,z+d,.3,.8);box(scene,.5,.05,.05,0x8a949c,x+.45,1.1,z+d,.3,.8)}box(scene,.08,.25,.6,0x222a33,x+.72,1.22,z);obst.push([x,z,.6])}
treadmill(7.6,.6);treadmill(7.6,2.6);
for(const[x,z]of[[3,.6],[5,-.4]]){box(scene,1.3,.03,1,0x1d2226,x,.015,z,.95);const d=dumbbell(1.1);place(d,x+.5,.08,z-.3)}
box(scene,.9,.04,2,0x7a3d8c,2.8,.02,4,.95);
const SPOTS=[{x:7.55,z:.6,ry:Math.PI/2,k:'run'},{x:7.55,z:2.6,ry:Math.PI/2,k:'run'},{x:3,z:.6,ry:0,k:'curl'},{x:5,z:-.4,ry:0,k:'press'},{x:2.8,z:4.6,ry:Math.PI,k:'push'},{x:4.8,z:2,ry:-.6,k:'squat'},{x:8,z:-1.2,ry:-Math.PI/2,k:'lat'}];
const NAMES=['Sami','Nadia','Tuhin','Riya','Fahim','Jamal','Mitu','Arif','Lina','Omar'];
const pick=a=>a[Math.random()*a.length|0];
const members=[];
function newLook(m){if(m.c)dispose(m.c);const woman=Math.random()<.35;
 const look={skin:pick([0,1,2,3]),hair:woman?pick([2,4]):pick([0,1,2,3,4]),hairC:pick([0,0,1,2]),face:pick([0,1,2]),cloth:0,shoe:0,acc:{band:Math.random()<.2,phones:Math.random()<.25,wrist:Math.random()<.2},
  top:pick([0x2f6f8f,0xb5485d,0x3f7d4e,0x6b5b95,0xd07a2c,0x30343b,0xc9ced4]),pants:pick([0x20262e,0x333a48,0x4a3f35]),shoeC:pick([0xeeeeee,0x333333,0xc0392b,0x2b62c9]),tee:Math.random()<.65,height:woman?.93+Math.random()*.04:.98+Math.random()*.09,width:woman?.84:.95+Math.random()*.12};
 const l=woman?6+Math.random()*10:8+Math.random()*28;m.c=makeChar(look,flat(l));m.name=pick(NAMES);scene.add(m.c);
 m.props=[];for(const n of['L','R']){const d=dumbbell(.9);d.position.y=-.02;m.c.userData.J['hd'+n].add(d);d.visible=false;m.props.push(d)}}
function freeSpot(){const f=SPOTS.filter(s=>!members.some(m=>m.spot==s));return f.length?pick(f):null}
function send(m){m.spot=freeSpot();if(!m.spot){m.state='away';m.t=5;return}
 newLook(m);m.pos=new T.Vector3(DOOR.x,0,9);m.path=[[DOOR.x,6.4],[m.spot.x-(m.spot.k=='run'?.9:0),m.spot.z]];m.state='in';m.ry=Math.PI}
for(let i=0;i<7;i++){const m={state:'away',t:2+i*3,phase:i};members.push(m);if(i<4){const sp=SPOTS[[0,2,3,4][i]];m.spot=sp;newLook(m);m.state='train';m.t=18+i*9;m.pos=new T.Vector3(sp.x,0,sp.z);m.ry=sp.ry}}
function strideNPC(J,w,amp){const a=Math.sin(w)*amp;J.hpL.rotation.x=a;J.hpR.rotation.x=-a;J.knL.rotation.x=Math.max(0,-Math.cos(w))*amp*1.3;J.knR.rotation.x=Math.max(0,Math.cos(w))*amp*1.3;J.shL.rotation.set(-a*.8,0,.1);J.shR.rotation.set(a*.8,0,-.1);J.elL.rotation.x=J.elR.rotation.x=amp>.6?-1.3:-.2}
function crowdTick(dt,now){const t=now/1000;let open=false;
 for(const m of members){
  if(m.state=='away'){if(m.c)m.c.visible=false;if((m.t-=dt)<=0)send(m);continue}
  const c=m.c,J=c.userData.J,H=c.scale.y;c.visible=true;zero(c);c.rotation.set(0,0,0);let y=0,x=m.pos.x,z=m.pos.z;
  if(m.state=='in'||m.state=='out'){const[tx,tz]=m.path[0],dx=tx-x,dz=tz-z,d=Math.hypot(dx,dz),st=1.35*dt;
   if(d<=st){m.pos.set(tx,0,tz);m.path.shift();if(!m.path.length){if(m.state=='in'){m.state='train';m.t=20+Math.random()*25;m.pos.set(m.spot.x,0,m.spot.z);m.ry=m.spot.ry}else{m.state='away';m.spot=null;m.t=3+Math.random()*8}}}
   else{m.pos.x+=dx/d*st;m.pos.z+=dz/d*st;m.ry=Math.atan2(dx,dz)}
   strideNPC(J,t*7+m.phase,.45);x=m.pos.x;z=m.pos.z}
  else{const k=m.spot.k,p=.5-.5*Math.cos(t*2.6+m.phase*1.7);
   if(k=='run'){strideNPC(J,t*10+m.phase,.75);J.spine.rotation.x=.12;y=.18+Math.abs(Math.cos(t*10+m.phase))*.04}
   else if(k=='push'){const a=lerp(.43,.17,p),f=Math.PI/2-a;c.rotation.x=f;y=.1;for(const[n,d]of[['L',1],['R',-1]]){J['sh'+n].rotation.set(-f+1.25*p,0,d*(.12+.45*p));J['el'+n].rotation.x=-1.3*p;J['ft'+n].rotation.x=-.9}J.head.rotation.x=-.45}
   else for(const[n,d]of[['L',1],['R',-1]]){const S_=J['sh'+n].rotation,E=J['el'+n].rotation;
    if(k=='curl'){S_.set(-.1*p,0,d*.1);E.x=lerp(-.15,-2.3,p)}
    if(k=='press'){S_.set(0,0,d*lerp(1.35,2.9,p));E.z=d*lerp(1.75,.15,p)}
    if(k=='lat'){S_.set(0,0,d*lerp(.12,1.5,p));E.x=-.25}
    if(k=='squat'){J['hp'+n].rotation.x=-1.4*p;J['kn'+n].rotation.x=1.9*p;J['ft'+n].rotation.x=-.5*p;S_.set(-1.5*p,0,d*.1);J.spine.rotation.x=.4*p;J.hips.position.y=.98-.34*p}}
   if((m.t-=dt)<=0){m.state='out';m.path=[[DOOR.x,6.4],[DOOR.x,9]];if(k=='run')m.pos.x-=.9}}
  m.props.forEach(d=>d.visible=m.state=='train'&&['curl','press','lat'].includes(m.spot?.k));
  c.position.set(x,y,z);if(c.rotation.x==0)c.rotation.y=m.ry;else{c.rotation.order='YXZ';c.rotation.y=m.ry;c.position.x-=Math.sin(m.ry)*.75;c.position.z-=Math.cos(m.ry)*.75}
  if(Math.hypot(x-DOOR.x,z-7.4)<1.6)open=true}
 if(open!=crowdTick.open){crowdTick.open=open;if(inGym()&&Math.hypot(pos.x-DOOR.x,pos.z-7)<8)sfx('door')}
 for(const d of doorPane){const tx=DOOR.x+d.userData.d*(open?1.05:.36);d.position.x+=(tx-d.position.x)*Math.min(1,dt*6)}
 /* people breathe and glance around */
 coach.userData.J.head.rotation.y=Math.sin(t*.5)*.35;coach.userData.J.spine.rotation.x=Math.sin(t*1.8)*.015;
 [marcus,...crowd].forEach((c,i)=>{c.userData.J.head.rotation.y=Math.sin(t*.4+i*2)*.2;c.userData.J.spine.rotation.x=Math.sin(t*1.7+i)*.015})}
/* ---------- player ---------- */
let P=null;const pos=new T.Vector3(0,0,4.5);let face=Math.PI,vy=0,py=0,camYaw=0,camPit=.28,camD=4.6,walkT=0;
function rebuild(){if(P)dispose(P);P=makeChar(S.look,levels());scene.add(P);syncWorld()}
function syncWorld(){ST.forEach(s=>{const own=!s.cost||S.own.includes(s.id),g=stGroups[s.id];g.userData.gear.visible=own});
 doors.forEach((d,i)=>d.visible=!S.areas[i+1])}
/* ---------- audio ---------- */
let AC=null,OUT=null,NB=null;
function audio(){if(AC){if(AC.state=='suspended')AC.resume();return}
 try{AC=new AudioContext();OUT=AC.createGain();OUT.gain.value=S.mute?0:1;OUT.connect(AC.destination);
  NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();n.buffer=NB;n.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=0;n.connect(f).connect(g).connect(OUT);n.start();audio.room=g;
  setInterval(music,230)}catch(e){AC=null}}
function tone(f,d,v,type='sine',when=0,to){if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(OUT);o.start(t);o.stop(t+d)}
function noise(f,d,v,type='bandpass',attack=.005){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();n.buffer=NB;q.type=type;q.frequency.value=f;g.gain.setValueAtTime(.0005,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0005,t+d);n.connect(q).connect(g).connect(OUT);n.start(t,Math.random());n.stop(t+d)}
function sfx(k,v=1){if(!AC)return;
 if(k=='clank'){for(const f of[1830,2760,3910])tone(f*(.96+Math.random()*.08),.22,.035*v,'triangle');noise(3200,.06,.12*v)}
 else if(k=='breath')noise(900,.55,.09*v,'bandpass',.2);
 else if(k=='step')noise(230,.09,.16*v,'lowpass');
 else if(k=='door')noise(1400,.5,.07*v,'bandpass',.25);
 else if(k=='win')[523,659,784,1047].forEach((f,i)=>tone(f,.25,.06,'triangle',i*.09))}
let beat=0;const inGym=()=>!cine&&S.created&&pos.x<60;
function music(){if(!AC||document.hidden)return;const g=inGym();audio.room.gain.value=g?.12:0;if(!g)return;const i=beat++%16;
 if(i%4==0)tone(120,.18,.11,'sine',0,45);if(i%4==2)noise(7000,.05,.03,'highpass');
 if(i%2==1)tone([55,55,65.4,49][(beat>>4)%4],.2,.035,'sawtooth');
 if(Math.random()<.07)sfx('clank',.35)}
function beep(f,d=.08,v=.05){tone(f,d,v)}
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
let tT=0;function toast(m){const e=$('toast');e.innerHTML=N(m);e.hidden=false;tT=2.6}
/* ---------- workout ---------- */
let W=null,rest=0;
const unlocked=k=>level()>=(EX[k].lv||0);
const maxTier=()=>level();
const kg=(k,t)=>Math.round(EX[k].w*WT[t]);
function startWork(st,k){
 closeModal();endWork(true);
 W={st,k,tier:maxTier(k),reps:0,t:-1,phase:0,props:[],side:1,coins:0,target:10};
 const e=EX[k];document.body.classList.add('work');$('work').hidden=false;$('hint').hidden=true;
 makeProps();camYaw=({bench:1.15,fly:1.15,incline:1.1,push:1.4,legp:1.35,row:1.35,squat:.55,lunge:1.2,conc:.3}[k]??.5);camPit=.22;camD=3.3;drawWork();
}
function makeProps(){const e=EX[W.k];W.props.forEach(dispose);W.props=[];const J=P.userData.J,k=1+W.tier*.09;
 if(['db','ham','one'].includes(e.tool))for(const n of e.tool=='one'?['R']:['L','R']){const d=dumbbell(k);d.position.y=-.02;if(e.tool=='ham')d.rotation.y=Math.PI/2;J['hd'+n].add(d);W.props.push(d)}
 if(e.tool=='bar'||e.tool=='wide'||e.tool=='short'){const b=barbell(e.tool=='bar'?1.6:e.tool=='wide'?1.05:.45,k);scene.add(b);W.follow=b;W.props.push(b)}else W.follow=null;
 if(W.k=='legp'){const b=new T.Group();box(b,.8,.55,.08,0x2b3138,0,0,0,.4,.7);for(const s of[-1,1])for(let i=0;i<=W.tier/2;i++){const p=cyl(b,.2,.05,0x1b1d20,s*(.46+i*.06),0,0);p.rotation.z=Math.PI/2}scene.add(b);W.props.push(b);W.plate=b}
 if(['pulld','row'].includes(W.k)){const c=cyl(scene,.006,1,0x111111,0,0,0);W.props.push(c);W.cable=c}else W.cable=null;
}
function endWork(silent){if(!W)return;W.props.forEach(dispose);W=null;rest=0;document.body.classList.remove('work');$('work').hidden=true;zero(P);P.rotation.set(0,face,0);camD=4.6;
 pos.z=Math.max(pos.z,-2.6);if(!silent){save();rebuild()}}
function doRep(){
 if(!W||W.t>=0||rest>0||!$('modal').hidden)return;
 if(W.reps>=W.target){W.reps=0;W.coins=0}
 const cost=2.5+W.tier*.9;
 if(S.stam<cost){toast('Out of stamina. Press Rest.');beep(160,.2);return}
 S.stam-=cost;W.t=0;W.side*=-1;sfx('breath');drawWork();
}
function finishRep(){
 const e=EX[W.k],before={...S.xp},bl=level(),mult=[1,1.25,1.6][S.gear];
 for(const m in e.m)S.xp[m]=Math.min(100,S.xp[m]+.72*(1+W.tier*.14)*e.m[m]*mult);
 const c=Math.round((2+W.tier)*mult);S.coins+=c;W.coins+=c;W.reps++;sfx('clank');
 const step=(m,n)=>Math.floor(S.xp[m]/n)>Math.floor(before[m]/n);
 const up=MUS.filter(m=>step(m,20));
 if(level()>bl){toast(`<b>You are now ${RANK[level()]}!</b><br>Heavier weights unlocked`);sfx('win')}else if(up.length)toast(up.map(m=>`${m.toUpperCase()} ${Math.floor(S.xp[m])}%`).join('<br>'));
 if(MUS.some(m=>step(m,4))){dispose(P);P=makeChar(S.look,levels());scene.add(P);makeProps()}
 if(W.reps==W.target){const b=Math.round((30+W.tier*10)*mult);S.coins+=b;W.coins+=b;rest=8;toast(`Set complete! +${W.coins} GYM COINS`);sfx('win');
  S.sets[W.k]=(S.sets[W.k]||0)+1;
  if(S.mission==4){for(const m of Object.keys(e.m)){if(m=='chest')S.m4.chest=1;if(m=='shoulders')S.m4.shoulders=1;if(m=='biceps')S.m4.arms=1}}
  questEvent('set',W.k)}
 check();save();drawWork();
}
function drawWork(){if(!W)return;const e=EX[W.k],mt=maxTier(W.k);
 $('work').innerHTML=`<h3>${e.n}</h3><div id="reps" class="big">${W.reps} / ${W.target}</div>
 <div class="mut">Trains ${Object.keys(e.m).join(', ')}</div>
 <div class="chips">${e.w?WT.map((_,i)=>`<button data-w="${i}" class="${i==W.tier?'on':''}" ${i>mt?'disabled':''}>${i>mt?RANK[i]:kg(W.k,i)+' kg'}</button>`).join(''):'<span class="mut">Bodyweight</span>'}</div>
 <div class="chips"><button class="pri" id="bRep">Rep (click)</button><button id="bRest">${rest>0?'Resting '+Math.ceil(rest)+'s · skip':'Rest'}</button><button id="bStop">Stop</button></div>`;
 $('bRep').onclick=doRep;$('bStop').onclick=()=>endWork();
 $('bRest').onclick=()=>{if(rest>0)rest=0;else rest=8;drawWork()};
 $('work').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{W.tier=+b.dataset.w;makeProps();drawWork()});
}
const V=()=>new T.Vector3();
function hand(n){return P.userData.J['hd'+n].getWorldPosition(V())}
function foot(n){return P.userData.J['ft'+n].getWorldPosition(V())}
function pose(k,p){ /* p: 0 start, 1 peak */
 const J=P.userData.J,s=W.st,H=S.look.height;zero(P);P.position.set(s.x,0,s.z);P.rotation.set(0,0,0);
 const both=f=>{f('L',1);f('R',-1)};
 const set=(j,x,y=0,z=0)=>J[j].rotation.set(x,y,z);
 const sit=(y,lean=0)=>{J.hips.position.y=y;set('spine',lean);both(n=>{set('hp'+n,-1.5);set('kn'+n,1.5)})};
 const arms=(sx,sz,ex,ez=0)=>both((n,d)=>{set('sh'+n,sx,0,d*sz);set('el'+n,ex,0,d*ez)});
 let ground=true;
 if(k=='curl'||k=='hammer'||k=='bcurl')arms(-.12*p,.1,lerp(-.12,-2.35,p));
 else if(k=='conc'){ground=false;sit(.55/H,.65);both((n,d)=>set('hp'+n,-1.5,d*.35,0));set('shR',-.95,0,.12);set('elR',lerp(-.1,-2,p));set('shL',-1,0,.1);set('elL',-.7,0,-.3)}
 else if(k=='press'){ground=false;sit(.55/H);arms(0,lerp(1.35,2.9,p),0,lerp(1.75,.15,p))}
 else if(k=='lat')arms(0,lerp(.12,1.55,p),-.25);
 else if(k=='front')arms(lerp(0,-1.6,p),.08,-.1);
 else if(k=='squat'){const q=p;set('spine',.55*q);arms(.35,.9,-2.3,.5);both(n=>{set('hp'+n,-1.55*q,0,0);set('kn'+n,2.05*q);set('ft'+n,-.5*q)})}
 else if(k=='lunge'){const f=W.side>0?'L':'R',b=W.side>0?'R':'L';set('hp'+f,-1.35*p);set('kn'+f,1.45*p);set('ft'+f,-.1*p);set('hp'+b,.2*p);set('kn'+b,1.55*p);set('ft'+b,-.5*p);arms(0,.14,-.05)}
 else if(k=='calf'){arms(0,.14,-.05);both(n=>set('ft'+n,.75*p))}
 else if(k=='bench'||k=='fly'||k=='incline'){ground=false;const inc=k=='incline'||k=='fly';const tilt=inc?.85:Math.PI/2;
  P.rotation.x=-tilt;const hy=inc?.56:.57,hz=inc?.12:.28;P.position.set(s.x,hy-.98*H*Math.cos(tilt),s.z+hz+.98*H*Math.sin(tilt));
  both(n=>{set('hp'+n,inc?-.7:0);set('kn'+n,inc?1.55:1.5)});
  const up=1-p,fwd=inc?-(Math.PI-tilt):-Math.PI/2;
  if(k=='fly')arms(lerp(fwd,fwd*.15,up),lerp(.1,1.5,up),-.3);
  else arms(lerp(fwd*.05,fwd,p),lerp(1.25,.15,p),lerp(-1.75,-.05,p))}
 else if(k=='push'){ground=false;const d=p,a=lerp(.43,.17,d),f=Math.PI/2-a;P.rotation.x=f;P.position.set(s.x,.1,s.z-.75);
  arms(-f+1.25*d,.12+.45*d,-1.3*d);set('head',-.45);both(n=>set('ft'+n,-.9))}
 else if(k=='pulld'){ground=false;sit(.55/H,-.15);arms(lerp(-.25,.25,p),lerp(2.75,1.25,p),0,lerp(.15,1.7,p))}
 else if(k=='row'){ground=false;J.hips.position.y=.56/H;set('spine',lerp(.3,-.12,p));both(n=>{set('hp'+n,-1.65);set('kn'+n,.75)});arms(lerp(-1.6,.55,p),.1,lerp(-.1,-2,p))}
 else if(k=='pull'){ground=false;arms(lerp(0,-.3,p),lerp(2.85,1.3,p),0,lerp(.2,1.75,p));both(n=>set('kn'+n,.9))}
 else if(k=='legp'){ground=false;J.hips.position.y=.5/H;P.position.z=s.z-.4;set('spine',-.6);both(n=>{set('hp'+n,lerp(-2.35,-2,p));set('kn'+n,lerp(1.9,.25,p));set('ft'+n,.3)});arms(.2,.25,-.5)}
 if(k=='conc'||k=='press')P.position.x+=1.25;
 P.updateMatrixWorld(true);
 if(ground){const low=Math.min(foot('L').y,foot('R').y);P.position.y+=.08*H-low;if(k=='calf')P.position.y+=.12+.12*p}
 if(k=='pull'){const m=hand('L').add(hand('R')).multiplyScalar(.5);P.position.y+=2.5-m.y;P.position.z+=s.z-m.z}
 P.updateMatrixWorld(true);
 if(W.follow){let a=hand('L'),b=hand('R');const m=a.clone().add(b).multiplyScalar(.5);
  if(k=='squat'){J.spine.localToWorld(m.set(0,.52,-.11));W.follow.position.copy(m);W.follow.rotation.set(0,0,0)}
  else{W.follow.position.copy(m);W.follow.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),a.sub(b).normalize())}
  if(W.cable){const end=k=='row'?new T.Vector3(s.x,.75,s.z+1.45):new T.Vector3(s.x,2.32,s.z+.15),d=end.clone().sub(m),len=d.length();
   W.cable.position.copy(m).addScaledVector(d,.5);W.cable.scale.y=len;W.cable.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}}
 if(k=='legp'){const m=foot('L').add(foot('R')).multiplyScalar(.5);W.plate.position.set(s.x,m.y+.04,m.z+.12);W.plate.rotation.x=-.65}
}
/* ---------- story ---------- */
const MIS=[,['The Bullying','Face the day everything started.'],['First Day at Gym','Walk to Coach Rafi and press E.'],['First Workout','Finish 1 set of Dumbbell Bicep Curls (10 reps).'],
['Build Your Strength','Finish one set each for chest, shoulders and biceps.'],['The Transformation','Train until you reach Pro level.'],['The Reunion','Go to the green EXIT TO SCHOOL door.'],['Prove Yourself','Talk to Rakib.']];
let cine=null;
function play(lines,done){endWork(true);closeModal();cine={lines,i:0,done};$('hint').hidden=true;$('work').hidden=true;line()}
function line(){const L=cine.lines[cine.i],d=$('dlg');d.hidden=false;
 d.innerHTML=`<h3>${N(L.who)}</h3><p>${N(L.t)}</p><div class="chips" style="justify-content:flex-end">${L.ch?L.ch.map((c,i)=>`<button data-c="${i}">${c}</button>`).join(''):'<button class="pri" id="nx">Next</button>'}</div>`;
 if(L.cam){cam.position.set(...L.cam[0]);cam.lookAt(...L.cam[1])}
 L.fn&&L.fn();
 if(L.ch)d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cine.lines.splice(cine.i+1,0,...L.re[+b.dataset.c]);next()});else $('nx').onclick=next}
function next(){if(!cine)return;cine.i++;if(cine.i<cine.lines.length)line();else{const f=cine.done;cine=null;$('dlg').hidden=true;f&&f()}}
const camN=[[SX-.6,1.8,-1.1],[SX+1.5,1.55,-1.5]],camT=[[SX-.6,1.8,.1],[SX+1.5,1.55,.5]],wide=[[SX-.5,2.1,5.2],[SX,1,-.8]],closeM=[[SX-.5,1.8,1.6],[SX+1,1.55,-.5]],closeA=[[SX+1.2,1.7,1.6],[SX-.8,1.4,-.2]];
function atSchool(){pos.set(SX-.8,0,0);face=1.7;zero(P);P.position.copy(pos);P.rotation.set(0,face,0)}
function goGym(){pos.set(0,0,5);face=Math.PI;camYaw=0;camPit=.28;camD=4.6}
function intro(){atSchool();play([
 {who:'Narrator',t:'Rezwan is 17. He is quiet, skinny, and he tries not to be noticed.',cam:wide},
 {who:'Rakib',t:'"Look at your arms! You\'re so skinny. Have you ever even touched a dumbbell?"',cam:closeM},
 {who:'Nowfil',t:'"Careful, Rakib. A strong wind might carry him away!"',cam:camN},
 {who:'Tanim',t:'"He probably gets tired lifting his own school bag."',cam:camT},
 {who:'Crowd',t:'Everyone laughs.',cam:wide,fn:()=>[220,260,220,200].forEach((f,i)=>setTimeout(()=>beep(f,.12),i*140))},
 {who:'Rezwan',t:'...',cam:closeA},
 {who:'Rezwan',t:'I can\'t change what he said. But I can decide what I do next. There\'s a gym near my house.',cam:closeA},
],()=>{S.mission=2;goGym();save();toast('Mission 2: First Day at Gym')})}
function meetCoach(){const talk=[[-.2,1.7,5],[-1.5,1.4,3]];play([
 {who:'Coach Rafi',t:'New face. Welcome to the Iron Shed. What brings you in?',cam:talk},
 {who:'Rezwan',t:'Someone laughed at how skinny I am. I want to get strong.'},
 {who:'Coach Rafi',t:'That can get you through the door. To stay, lift for yourself. Good form, steady progress, real rest.'},
 {who:'Coach Rafi',t:'Start at the Dumbbell Rack. Press E there, pick Bicep Curls, and click once for each rep.'},
],()=>{S.mission=3;save();toast('Mission 3: First Workout')})}
function questEvent(){
 if(S.mission==3&&S.sets.curl){S.mission=4;S.m4={};setTimeout(()=>toast('Mission 4: Build Your Strength'),1500)}
}
function check(){
 if(S.mission==4&&S.m4.chest&&S.m4.shoulders&&S.m4.arms){S.mission=5;setTimeout(()=>toast('Mission 5: The Transformation'),1500)}
 if(S.mission==5&&level()>=2){S.mission=6;setTimeout(()=>toast('Your shirt fits differently now.<br>Mission 6: The Reunion'),1500)}
}
function reunion(){atSchool();play([
 {who:'Narrator',t:'Months of training later, Rezwan walks across the same courtyard. This time his head is up.',cam:wide},
 {who:'Rakib',t:'Wait... Rezwan? Is that you?',cam:closeM},
 {who:'Nowfil',t:'No way. Look at those shoulders.',cam:camN},
 {who:'Tanim',t:'Rakib... maybe we should not laugh this time.',cam:camT},
],()=>{S.mission=7;save();pos.set(SX-.8,0,2.5);face=2.2;toast('Mission 7: walk up to Rakib and press E')})}
function prove(){atSchool();play([
 {who:'Rakib',t:'So you went to the gym. You think some muscles make you better than me?',cam:closeM},
 {who:'Rezwan',t:'How do you answer him?',cam:closeA,ch:['"No. I\'m not competing with you."','"Your words hurt. They don\'t decide who I am."'],
  re:[[{who:'Rezwan',t:'No. I\'m not competing with you. I\'m competing with who I was yesterday.'}],[{who:'Rezwan',t:'What you said really hurt. But you don\'t get to decide what I\'m worth.'}]]},
 {who:'Rezwan',t:'The muscles are nice. What changed most is that I kept a promise to myself.',cam:closeA,fn:()=>{const J=P.userData.J;for(const[n,d]of[['L',1],['R',-1]]){J['sh'+n].rotation.z=d*1.55;J['el'+n].rotation.z=d*2}}},
 {who:'Rakib',t:'...I was a jerk. I\'m sorry. I said that stuff because I didn\'t feel great about myself either.',cam:closeM},
 {who:'Rezwan',t:'What do you say?',cam:wide,ch:['Invite him to train','Accept and move on'],
  re:[[{who:'Rezwan',t:'Coach Rafi says everyone starts somewhere. Come by if you want. Just no laughing at beginners.'}],[{who:'Rezwan',t:'Thanks for saying it. Be kinder to the next skinny kid.'}]]},
 {who:'Narrator',t:'Rezwan built a stronger body. The confidence and self-respect he built will stay with him even on rest days.',cam:wide},
],()=>{S.mission=8;S.done=true;S.coins+=1000;save();goGym();
 openModal(`<h1 style="color:var(--hot)">The End</h1><p>You finished Rezwan's story. +1000 GYM COINS.</p><p class="mut">Free training is open. Keep building every muscle to 100%.</p><button class="pri" onclick="closeModal()">Keep training</button>`)})}
/* ---------- menus ---------- */
function openModal(h){$('sheet').innerHTML=N(h);$('modal').hidden=false;for(const k in keys)keys[k]=0}
function closeModal(){$('modal').hidden=true}
window.closeModal=closeModal;
const head=t=>`<div class="row"><h2>${t}</h2><button onclick="closeModal()">Close</button></div>`;
const card=(t,sub,btn,id,dis,cls='')=>`<div class="card"><div><b>${t}</b><br><small>${sub}</small></div><button data-a="${id}" class="${cls}" ${dis?'disabled':''}>${btn}</button></div>`;
const bind=f=>$('sheet').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>f(b.dataset.a));
function pay(p){if(S.coins<p){toast(`Need ${p-S.coins} more GYM COINS`);return false}S.coins-=p;beep(700,.2);return true}
function stationMenu(s){
 if(s.cost&&!S.own.includes(s.id)){openModal(head(s.n)+`<p class="mut">You don't own this machine yet.</p>`+card(s.n,s.ex.map(k=>EX[k].n).join(', '),s.cost+' coins','buy',S.coins<s.cost,'pri'));bind(()=>{if(pay(s.cost)){S.own.push(s.id);save();syncWorld();stationMenu(s)}});return}
 openModal(head(s.n)+s.ex.map(k=>card(EX[k].n,unlocked(k)?`Trains ${Object.keys(EX[k].m).join(', ')} · sets done: ${S.sets[k]||0}`:`Unlocks at ${RANK[EX[k].lv]} level`,'Start',k,!unlocked(k),'pri')).join(''));
 bind(k=>startWork(s,k))}
function shop(){
 let h=head('Shop')+`<p class="big" style="color:var(--hot)">${S.coins} GYM COINS</p><h3>Gyms</h3>`;
 AREAS.forEach((a,i)=>{if(i)h+=card(a.n,i==1?'Incline bench, lat pulldown, cable row, squat rack':'Pull-up bar, leg press, calf block',S.areas[i]?'Open':a.cost+' coins','a'+i,S.areas[i]||(i==2&&!S.areas[1])||S.coins<a.cost)});
 h+='<h3>Machines</h3>';ST.filter(s=>s.cost).forEach(s=>{const o=S.own.includes(s.id);h+=card(s.n,AREAS[s.a].n,o?'Owned':s.cost+' coins','m'+s.id,o||!S.areas[s.a]||S.coins<s.cost)});
 h+='<h3>Equipment</h3>';GEAR.forEach((g,i)=>{if(i)h+=card(g.n,'Upgrades every weight you lift',S.gear>=i?'Owned':g.p+' coins','g'+i,S.gear>=i||S.gear<i-1||S.coins<g.p)});
 h+='<h3>Outfits and accessories</h3>';
 const item=(n,p,own,on,id)=>card(n,own?(on?'Wearing':'Owned'):p+' coins',own?(on?'On':'Wear'):'Buy',id,(!own&&S.coins<p)||(on&&id[0]!='x'),on?'on':'');
 CLOTH.forEach((c,i)=>h+=item(c.n,c.p,S.cl.includes(i),S.look.cloth==i,'c'+i));
 SHOES.forEach((c,i)=>h+=item(c.n,c.p,S.sh.includes(i),S.look.shoe==i,'s'+i));
 ACC.forEach((c,i)=>h+=item(c.n,c.p,S.acc.includes(c.id),!!S.look.acc[c.id],'x'+i));
 const y=$('sheet').scrollTop;openModal(h);$('sheet').scrollTop=y;
 bind(id=>{const k=id[0],v=id.slice(1);
  if(k=='c'&&(S.cl.includes(+v)||pay(CLOTH[+v].p))){if(!S.cl.includes(+v))S.cl.push(+v);S.look.cloth=+v;rebuild()}
  if(k=='s'&&(S.sh.includes(+v)||pay(SHOES[+v].p))){if(!S.sh.includes(+v))S.sh.push(+v);S.look.shoe=+v;rebuild()}
  if(k=='x'){const c=ACC[+v];if(S.acc.includes(c.id)){S.look.acc[c.id]=!S.look.acc[c.id];rebuild()}else if(pay(c.p)){S.acc.push(c.id);S.look.acc[c.id]=1;rebuild()}}
  if(k=='a'&&pay(AREAS[+v].cost))S.areas[+v]=1;
  if(k=='m'&&pay(ST.find(s=>s.id==v).cost))S.own.push(v);
  if(k=='g'&&pay(GEAR[+v].p))S.gear=+v;
  save();syncWorld();shop()})}
function creator(){const L=S.look,el=$('creator');endWork(true);closeModal();document.body.classList.add('creating');el.hidden=false;
 pos.set(0,0,1.8);face=0;rebuild();
 const row=(t,arr,cur,key)=>`<h3 style="margin-top:10px">${t}</h3><div class="chips" style="justify-content:flex-start">${arr.map((n,i)=>`<button data-a="${key}:${i}" class="${cur==i?'on':''}">${n}</button>`).join('')}</div>`;
 const y=el.scrollTop;
 const field=(k,label)=>`<label>${label}<input data-n="${k}" maxlength="12" autocomplete="off" spellcheck="false" value="${clean(String(S.names[k]??''))}"></label>`;
 el.innerHTML=`<h2 id="ctitle">Create your character's name</h2><div class="mut">Choose once. It stays until you restart the game.</div>${row('Gender',['Male','Female'],L.g||0,'g')}<h3 style="margin-top:10px">Names</h3><div class="names">${field('hero','Your name')}${field('bully','Bully')}${field('a','Friend 1 of bully')}${field('b','Friend 2 of bully')}</div>`+row('Hairstyle',HAIR,L.hair,'hair')+row('Hair colour',['Black','Brown','Chestnut','Blond'],L.hairC,'hairC')+row('Face',FACE,L.face,'face')+row('Skin tone',['1','2','3','4','5'],L.skin,'skin')+row('Shirt',['Grey','Red','Blue'],L.cloth,'cloth')+row('Shoes',['Old sneakers','White trainers'],L.shoe,'shoe')+row('Height',['Shorter','Average','Taller'],[.95,1,1.06].indexOf(L.height),'height')+row('Frame',['Narrow','Average','Broad'],[.92,1,1.1].indexOf(L.width),'width')+'<div id="err" role="alert" style="color:var(--hot);margin-top:10px"></div><button class="pri" id="go" style="width:100%;margin-top:14px">Start game</button>';
 el.scrollTop=y;
 el.querySelectorAll('[data-n]').forEach(i=>i.oninput=()=>{S.names[i.dataset.n]=clean(i.value)});
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{let[k,i]=b.dataset.a.split(':');i=+i;if(k=='height')L.height=[.95,1,1.06][i];else if(k=='width')L.width=[.92,1,1.1][i];else{L[k]=i;if(k=='g'){L.hair=i?2:0;L.width=i?.92:1}}creator()});
 $('go').onclick=()=>{const miss=[...el.querySelectorAll('[data-n]')].find(i=>!i.value.trim());if(miss){miss.focus();$('err').textContent='Fill in all four names to start.';return}for(const k in DEF)S.names[k]=nm(k);nameSigns();S.created=true;S.cl=[...new Set([0,L.cloth])];S.sh=[...new Set([0,L.shoe])];el.hidden=true;document.body.classList.remove('creating');cam.clearViewOffset();save();rebuild();intro()}}
function menu(){openModal(head('Body Revenge')+`<p><b>Controls</b><br>WASD move · Shift run · Space jump · move mouse to turn camera · wheel zoom<br>E use equipment or talk · click to do a rep · Esc stop<br>On a phone use the joystick and buttons.</p><p class="mut">Progress saves in this browser.</p><div class="chips" style="justify-content:flex-start"><button class="pri" onclick="closeModal()">Resume</button><button id="gq">Graphics: ${S.low?'Low':'High'}</button><button id="rs">Restart game</button></div>`);
 $('gq').onclick=()=>{S.low=!S.low;save();W_=0;$('gq').textContent='Graphics: '+(S.low?'Low':'High')};
 $('rs').onclick=()=>{const b=$('rs');if(b.dataset.s){const mu=S.mute,lo=S.low;S=fresh();S.mute=mu;S.low=lo;save();syncWorld();creator()}else{b.dataset.s=1;b.textContent='Tap again to erase progress'}}}
$('bSnd').textContent=S.mute?'Sound off':'Sound on';
$('bShop').onclick=()=>{if(!cine){endWork();shop()}};$('bSnd').onclick=()=>{S.mute=!S.mute;audio();if(OUT)OUT.gain.value=S.mute?0:1;$('bSnd').textContent=S.mute?'Sound off':'Sound on';save()};$('bMenu').onclick=()=>{if(!cine)menu()};
/* ---------- input ---------- */
const keys={};let near=null,joy={x:0,y:0},drag=null,pinch=0;
addEventListener('keydown',e=>{const c=e.code;if(e.target.tagName=='INPUT'){if(c=='Enter')e.target.blur();return}if(c=='Space')e.preventDefault();if(e.repeat)return;keys[c]=1;
 if(c=='Escape'){if(!$('modal').hidden)closeModal();else if(W)endWork()}
 if(cine){if((c=='Enter'||c=='KeyE')&&$('nx'))next();return}
 if(c=='KeyE')interact();if(c=='Space')jump()});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
function jump(){if(!W&&py<=0)vy=3.6}
function interact(){if(!S.created||!$('modal').hidden||W||!near)return;near.go()}
const cv=$('c');
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0,id:e.pointerId};if(e.pointerType!='mouse'){cv.setPointerCapture(e.pointerId);return}
 if(!document.pointerLockElement&&canLock()){try{const r=cv.requestPointerLock();if(r)r.catch(()=>{})}catch(x){}}});
const canLock=()=>S.created&&!cine&&!W&&$('modal').hidden;
setInterval(()=>{cv.style.cursor=canLock()?'none':'';if(document.pointerLockElement&&!canLock())document.exitPointerLock()},100);
cv.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){const dx=e.movementX,dy=e.movementY;if(drag)drag.m+=Math.abs(dx)+Math.abs(dy);if(!cine&&S.created){camYaw-=dx*.006;camPit=clamp(camPit+dy*.004,0,1.1)}return}if(!drag||e.pointerId!=drag.id||cine)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.m+=Math.abs(dx)+Math.abs(dy);camYaw-=dx*.006;camPit=clamp(camPit+dy*.004,0,1.1)});
cv.addEventListener('pointerup',e=>{if(drag&&drag.m<6&&W)doRep();drag=null});
cv.addEventListener('wheel',e=>{camD=clamp(camD+e.deltaY*.003,2,8)},{passive:true});
if(matchMedia('(pointer:coarse)').matches){$('joy').hidden=false;$('tb').hidden=false;
 const j=$('joy'),n=j.firstElementChild;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-55)/45,y=(e.clientY-r.top-55)/45;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy={x,y};n.style.transform=`translate(${x*33}px,${y*33}px)`};
 j.onpointerdown=e=>{j.setPointerCapture(e.pointerId);mv(e)};j.onpointermove=e=>{if(j.hasPointerCapture(e.pointerId))mv(e)};j.onpointerup=j.onpointercancel=()=>{joy={x:0,y:0};n.style.transform=''};
 $('tE').onclick=()=>{if(!cine)interact()};$('tJ').onclick=jump}
/* ---------- loop ---------- */
const arrow=mesh(new T.ConeGeometry(.18,.4,4),new T.MeshBasicMaterial({color:0x35d0a0}),scene);arrow.rotation.x=Math.PI;
const weakest=()=>MUS.reduce((a,m)=>dev(m)<dev(a)?m:a);
function target(){const m=S.mission;const st=id=>[stGroups[id].position.x,stGroups[id].position.z,3.1];
 if(m==2)return[-1.5,3,2.4];if(m==3)return st('db');if(m==4)return !S.m4.chest?st('bench'):!S.m4.shoulders?st('sh'):st('db');
 if(m==5){const w=weakest();const id=['inc','latm','rowm','squat','pu','lp','calf','db','bar','bench','sh','mat'].find(i=>{const s=ST.find(x=>x.id==i);return S.areas[s.a]&&(!s.cost||S.own.includes(i))&&s.ex.some(k=>unlocked(k)&&EX[k].m[w])});return id?st(id):null}
 if(m==6)return[0,7,3.2];if(m==7)return[SX+1,-.5,2.5];return null}
function walk(dt){
 if(!S.created){zero(P);P.position.set(0,0,1.8);P.rotation.set(0,Math.sin(performance.now()/1600)*.5,0);P.userData.J.shL.rotation.z=.1;P.userData.J.shR.rotation.z=-.1;return}
 let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x,z=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joy.y;
 if(cine||!$('modal').hidden)x=z=0;
 const l=Math.hypot(x,z),run=keys.ShiftLeft||keys.ShiftRight;
 if(l>.1){const n=Math.max(1,l),sp=(run?5:2.6)*dt/n,c=Math.cos(camYaw),s=Math.sin(camYaw);
  const dx=(x*c+z*s)*sp,dz=(z*c-x*s)*sp;
  const school=pos.x>60;
  let nx=pos.x+dx,nz=pos.z+dz;
  if(school){nx=clamp(nx,SX-9,SX+9);nz=clamp(nz,-6,7)}
  else{nx=clamp(nx,-8.6,34.6);nz=clamp(nz,-6.5,7);
   [9,23].forEach((wx,i)=>{const open=S.areas[i+1]&&nz>2.1&&nz<4.7;if(!open&&(pos.x-wx)*(nx-wx)<=0||!open&&Math.abs(nx-wx)<.35)nx=pos.x<wx?wx-.35:wx+.35});
   for(const[ox,oz,r]of obst){const ax=nx-ox,az=nz-oz,d=Math.hypot(ax,az);if(d<r&&d>0){nx=ox+ax/d*r;nz=oz+az/d*r}}}
  if(!school)for(const m of members)if(m.state!='away'){const ax=nx-m.pos.x,az=nz-m.pos.z,d=Math.hypot(ax,az);if(d<.55&&d>0){nx=m.pos.x+ax/d*.55;nz=m.pos.z+az/d*.55}}
  pos.x=nx;pos.z=nz;
  const want=Math.atan2(dx,dz);face+=Math.atan2(Math.sin(want-face),Math.cos(want-face))*Math.min(1,dt*12);
  const before_=Math.floor(walkT/Math.PI);walkT+=dt*(run?11:7);if(py==0&&Math.floor(walkT/Math.PI)!=before_)sfx('step',run?1:.6)}
 vy-=11*dt;py=Math.max(0,py+vy*dt);if(py==0)vy=0;
 zero(P);P.position.set(pos.x,py,pos.z);P.rotation.set(0,face,0);
 const J=P.userData.J,m=l>.1?1:0,a=Math.sin(walkT)*(run?.8:.5)*m;
 J.hpL.rotation.x=a;J.hpR.rotation.x=-a;J.knL.rotation.x=Math.max(0,-Math.cos(walkT))*m*.9;J.knR.rotation.x=Math.max(0,Math.cos(walkT))*m*.9;
 J.shL.rotation.set(-a*.8,0,.09);J.shR.rotation.set(a*.8,0,-.09);J.elL.rotation.x=J.elR.rotation.x=run&&m?-1.3:-.15;
 J.hips.position.y=.98+Math.abs(Math.cos(walkT))*.03*m;
 /* interaction */
 near=null;
 if(pos.x>60){if(S.mission==7&&Math.hypot(pos.x-SX-1,pos.z+.5)<2)near={t:'Talk to Rakib',go:prove}}
 else{if(Math.hypot(pos.x+1.5,pos.z-3)<1.5)near={t:'Talk to Coach Rafi',go:()=>S.mission==2?meetCoach():openModal(head('Coach Rafi')+`<p>${MIS[S.mission]?MIS[S.mission][1]:'Train what you enjoy, and do not skip legs.'}</p><p class="mut">Tip: heavier weight gives more XP and coins but uses more stamina. Better gear and new gyms speed you up.</p>`)};
  for(const s of ST)if(S.areas[s.a]&&Math.hypot(pos.x-s.x,pos.z-s.z)<1.35)near={t:s.n,go:()=>S.mission<3?toast('Talk to Coach Rafi first'):stationMenu(s)};
  if(Math.hypot(pos.x,pos.z-7)<1.4)near={t:S.mission==6?'Go to school':'School door',go:()=>S.mission==6?reunion():toast(S.mission>7?'School is out. Keep training.':'Not yet. Keep training first.')};}
}
let ui=0;
function hud(){const l=level(),lv=levels();
 $('lvl').textContent=RANK[l];$('str').textContent='Strength '+strength();$('xp').style.width=(l==2?avg():(avg()-NEED[l])/(NEED[l+1]-NEED[l])*100)+'%';
 $('stam').style.width=S.stam+'%';$('stxt').textContent='Stamina '+Math.round(S.stam);$('coin').textContent='● '+S.coins;
 $('mus').innerHTML=MUS.map(m=>`<span>${m}</span><div class="bar"><i style="width:${dev(m)}%;background:#6cc7ff"></i></div><b>${Math.floor(dev(m))}%</b>`).join('');
 const q=$('quest');if(MIS[S.mission]){let t=MIS[S.mission][1];if(S.mission==4)t=`Chest ${S.m4.chest?'✓':'○'} Shoulders ${S.m4.shoulders?'✓':'○'} Biceps ${S.m4.arms?'✓':'○'}`;if(S.mission==5)t+=` ${Math.floor(avg())}% / ${NEED[2]}%. Weakest: ${weakest()}`;
  q.innerHTML=N(`<b class="big" style="color:var(--hot)">Mission ${S.mission}: ${MIS[S.mission][0]}</b><br>${t}`)}else q.innerHTML='<b class="big" style="color:var(--hot)">Free training</b><br>Take every muscle to 100%.';
 q.hidden=!!cine;
 const h=$('hint');h.hidden=!near||!!W||!!cine;if(near)h.innerHTML=`<b style="color:var(--hot)">E</b> · ${N(near.t)}`;
}
let W_=0,H_=0;
function resize(){const w=innerWidth,h=innerHeight;if(w==W_&&h==H_)return;W_=w;H_=h;R.setPixelRatio(Math.min(devicePixelRatio,S.low?1.25:1.6));R.setSize(w,h);sizePost();cam.aspect=w/h;cam.fov=w<h?68:52;cam.updateProjectionMatrix();R.getDrawingBufferSize(mirrorMat.uniforms.res.value)}
const vcam=new T.PerspectiveCamera(),clip=[new T.Plane(new T.Vector3(0,0,1),6.96)],floorClip=new T.Plane(new T.Vector3(0,1,0),-.06);
function render(){
 if(cam.position.x<60){const d=cam.getWorldDirection(V()),t=cam.position.clone().add(d);
  floorGloss.visible=false;
  const bounce=(axis,m,plane,target)=>{vcam.copy(cam);const look=t.clone();vcam.position[axis]=2*m-cam.position[axis];look[axis]=2*m-look[axis];vcam.lookAt(look);vcam.updateMatrixWorld();R.clippingPlanes=[plane];R.setRenderTarget(target);R.render(scene,vcam);R.clippingPlanes=[]};
  mirrors.visible=false;bounce('z',-6.98,clip[0],mirrorRT);mirrors.visible=true;
  if(!S.low){bounce('y',0,floorClip,floorRT);floorGloss.visible=true}
 }
 present()}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;resize();
 if(W){
  if(W.t>=0){W.t+=dt/(1.15+W.tier*.14);if(W.t>=1){W.t=-1;finishRep()}}
  if(W){const t=W.t<0?0:W.t;pose(W.k,.5-.5*Math.cos(t*Math.PI*2))}
  if(keys.Mouse)doRep();
 }else if(!cine)walk(dt);
 if(rest>0){const b=Math.ceil(rest);rest-=dt;S.stam=Math.min(100,S.stam+13*dt);if(Math.ceil(rest)!=b&&W){drawWork();if(rest<=0)beep(600,.2)}}
 else if(!W||W.t<0)S.stam=Math.min(100,S.stam+(W?3:8)*dt);
 if(!S.created){const n=innerWidth<=700;cam.position.set(0,1.3,n?7:5.5);cam.lookAt(0,.95,1.8);cam.setViewOffset(innerWidth,innerHeight,n?0:186,n?innerHeight*.25:0,innerWidth,innerHeight)}
 else if(!cine){const tg=W?V().set(P.position.x,W.k=='pull'?1.6:1,W.st.z+(W.k=='push'?0:.1)):V().set(pos.x,1.25+py*.5,pos.z);
  const cp=Math.cos(camPit),want=V().set(tg.x+Math.sin(camYaw)*cp*camD,tg.y+Math.sin(camPit)*camD,tg.z+Math.cos(camYaw)*cp*camD);
  want.z=clamp(want.z,-6.6,tg.x<60?7.2:14);if(tg.x<60)want.x=clamp(want.x,-8.8,34.8);
  cam.position.lerp(want,Math.min(1,dt*10));cam.lookAt(tg.x,tg.y-(W?.12:0),tg.z)}
 const tg=target();arrow.visible=!!tg&&!W&&!cine;if(tg){arrow.position.set(tg[0],tg[2]+Math.sin(now/250)*.12,tg[1]);arrow.rotation.y=now/400}
 const fx=cam.position.x>60?SX:clamp(pos.x,-3,29);sun.position.set(fx+4,11,7);sun.target.position.set(fx,0,0);
 crowdTick(dt,now);
 ui-=dt;if(ui<=0){ui=.15;hud()}
 if(tT>0&&(tT-=dt)<=0)$('toast').hidden=true;
 weather(now);render();requestAnimationFrame(frame)}
/* ---------- boot ---------- */
rebuild();resize();
if(!S.created)creator();else if(S.mission==1)intro();else{if(S.mission==7){atSchool();pos.set(SX-.8,0,2.5)}else goGym();toast('Welcome back, '+nm('hero'))}
cam.position.x||cam.position.set(0,2,9);
requestAnimationFrame(frame);
addEventListener('pagehide',save);
window.__game={members,creator,S:()=>S,startWork,ST,doRep,pos,finishRep,pose,get W(){return W},levels,rebuild,endWork};
