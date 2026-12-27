'use strict';
/* Class 10 questions: English, Bangla, English options, Bangla options; the first option is correct */
const Q=[[["Which organelle is called the powerhouse of the cell?", "কোষের শক্তিঘর কাকে বলা হয়?", ["Mitochondria", "Ribosome", "Nucleus", "Golgi body"], ["মাইটোকন্ড্রিয়া", "রাইবোজোম", "নিউক্লিয়াস", "গলজি বডি"]], ["Which pigment is essential for photosynthesis?", "সালোকসংশ্লেষণের জন্য কোন রঞ্জক অপরিহার্য?", ["Chlorophyll", "Haemoglobin", "Melanin", "Keratin"], ["ক্লোরোফিল", "হিমোগ্লোবিন", "মেলানিন", "কেরাটিন"]], ["Who is called the father of genetics?", "বংশগতিবিদ্যার জনক কাকে বলা হয়?", ["Gregor Mendel", "Charles Darwin", "Carl Linnaeus", "Robert Hooke"], ["গ্রেগর মেন্ডেল", "চার্লস ডারউইন", "ক্যারোলাস লিনিয়াস", "রবার্ট হুক"]], ["How many chromosomes are in a normal human body cell?", "মানুষের স্বাভাবিক দেহকোষে কয়টি ক্রোমোজোম থাকে?", ["46", "23", "44", "48"], ["৪৬", "২৩", "৪৪", "৪৮"]], ["Which blood cells carry oxygen?", "কোন রক্তকণিকা অক্সিজেন বহন করে?", ["Red blood cells", "White blood cells", "Platelets", "Lymphocytes"], ["লোহিত রক্তকণিকা", "শ্বেত রক্তকণিকা", "অণুচক্রিকা", "লিম্ফোসাইট"]], ["Which is found in plant cells but not in animal cells?", "কোনটি উদ্ভিদকোষে থাকে কিন্তু প্রাণিকোষে থাকে না?", ["Cell wall", "Mitochondria", "Nucleus", "Cell membrane"], ["কোষপ্রাচীর", "মাইটোকন্ড্রিয়া", "নিউক্লিয়াস", "কোষঝিল্লি"]], ["Who discovered the cell?", "কোষ কে আবিষ্কার করেন?", ["Robert Hooke", "Gregor Mendel", "Charles Darwin", "Louis Pasteur"], ["রবার্ট হুক", "গ্রেগর মেন্ডেল", "চার্লস ডারউইন", "লুই পাস্তুর"]], ["Which organelle makes protein?", "কোন অঙ্গাণু প্রোটিন তৈরি করে?", ["Ribosome", "Lysosome", "Centriole", "Vacuole"], ["রাইবোজোম", "লাইসোজোম", "সেন্ট্রিওল", "কোষগহ্বর"]], ["Which is the largest organ of the human body?", "মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?", ["Skin", "Liver", "Lung", "Brain"], ["ত্বক", "যকৃৎ", "ফুসফুস", "মস্তিষ্ক"]], ["Which gas do plants take in for photosynthesis?", "সালোকসংশ্লেষণে উদ্ভিদ কোন গ্যাস গ্রহণ করে?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], ["কার্বন ডাই-অক্সাইড", "অক্সিজেন", "নাইট্রোজেন", "হাইড্রোজেন"]], ["How many chambers does the human heart have?", "মানুষের হৃৎপিণ্ডে কয়টি প্রকোষ্ঠ থাকে?", ["4", "2", "3", "5"], ["৪", "২", "৩", "৫"]], ["Which tissue carries water in plants?", "উদ্ভিদে কোন টিস্যু পানি পরিবহন করে?", ["Xylem", "Phloem", "Epidermis", "Cambium"], ["জাইলেম", "ফ্লোয়েম", "এপিডার্মিস", "ক্যাম্বিয়াম"]], ["Which blood cells help clot blood?", "কোন রক্তকণিকা রক্ত জমাট বাঁধতে সাহায্য করে?", ["Platelets", "Red blood cells", "Lymphocytes", "Monocytes"], ["অণুচক্রিকা", "লোহিত রক্তকণিকা", "লিম্ফোসাইট", "মনোসাইট"]], ["Which vitamin does skin make in sunlight?", "সূর্যের আলোতে ত্বকে কোন ভিটামিন তৈরি হয়?", ["Vitamin D", "Vitamin A", "Vitamin C", "Vitamin K"], ["ভিটামিন ডি", "ভিটামিন এ", "ভিটামিন সি", "ভিটামিন কে"]], ["What is the structural unit of the kidney?", "বৃক্কের গাঠনিক একক কী?", ["Nephron", "Neuron", "Alveolus", "Villus"], ["নেফ্রন", "নিউরন", "অ্যালভিওলাস", "ভিলাস"]]], [["What is the chemical symbol of sodium?", "সোডিয়ামের রাসায়নিক প্রতীক কী?", ["Na", "So", "S", "N"], ["Na", "So", "S", "N"]], ["What is the pH of pure water at 25°C?", "২৫°C তাপমাত্রায় বিশুদ্ধ পানির pH কত?", ["7", "0", "14", "1"], ["৭", "০", "১৪", "১"]], ["The atomic number is the number of…", "পারমাণবিক সংখ্যা হলো কিসের সংখ্যা?", ["Protons", "Neutrons", "Protons and neutrons", "Electrons and neutrons"], ["প্রোটন", "নিউট্রন", "প্রোটন ও নিউট্রন", "ইলেকট্রন ও নিউট্রন"]], ["What is the formula of table salt?", "খাবার লবণের সংকেত কী?", ["NaCl", "KCl", "NaOH", "Na₂CO₃"], ["NaCl", "KCl", "NaOH", "Na₂CO₃"]], ["Which gas turns lime water milky?", "কোন গ্যাস চুনের পানি ঘোলা করে?", ["CO₂", "O₂", "H₂", "N₂"], ["CO₂", "O₂", "H₂", "N₂"]], ["Which one is a noble gas?", "কোনটি নিষ্ক্রিয় গ্যাস?", ["Neon", "Nitrogen", "Oxygen", "Chlorine"], ["নিয়ন", "নাইট্রোজেন", "অক্সিজেন", "ক্লোরিন"]], ["Maximum number of electrons in the second shell?", "দ্বিতীয় শক্তিস্তরে সর্বোচ্চ কয়টি ইলেকট্রন থাকে?", ["8", "2", "18", "32"], ["৮", "২", "১৮", "৩২"]], ["An acid turns blue litmus paper…", "অ্যাসিড নীল লিটমাস কাগজকে কী রং করে?", ["Red", "Blue", "Green", "Yellow"], ["লাল", "নীল", "সবুজ", "হলুদ"]], ["What is the chemical symbol of potassium?", "পটাশিয়ামের রাসায়নিক প্রতীক কী?", ["K", "P", "Po", "Pt"], ["K", "P", "Po", "Pt"]], ["What is the chemical symbol of iron?", "লোহার রাসায়নিক প্রতীক কী?", ["Fe", "Ir", "I", "F"], ["Fe", "Ir", "I", "F"]], ["Which particle has a negative charge?", "কোন কণার চার্জ ঋণাত্মক?", ["Electron", "Proton", "Neutron", "Nucleus"], ["ইলেকট্রন", "প্রোটন", "নিউট্রন", "নিউক্লিয়াস"]], ["What is the formula of water?", "পানির সংকেত কী?", ["H₂O", "H₂O₂", "HO₂", "OH"], ["H₂O", "H₂O₂", "HO₂", "OH"]], ["Which gas is most abundant in air?", "বাতাসে কোন গ্যাস সবচেয়ে বেশি?", ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], ["নাইট্রোজেন", "অক্সিজেন", "কার্বন ডাই-অক্সাইড", "আর্গন"]], ["What is the atomic number of carbon?", "কার্বনের পারমাণবিক সংখ্যা কত?", ["6", "12", "8", "14"], ["৬", "১২", "৮", "১৪"]], ["Which acid is found in vinegar?", "ভিনেগারে কোন অ্যাসিড থাকে?", ["Acetic acid", "Citric acid", "Lactic acid", "Nitric acid"], ["অ্যাসিটিক অ্যাসিড", "সাইট্রিক অ্যাসিড", "ল্যাকটিক অ্যাসিড", "নাইট্রিক অ্যাসিড"]], ["Changing directly from solid to gas is called…", "কঠিন থেকে সরাসরি বাষ্প হওয়াকে কী বলে?", ["Sublimation", "Evaporation", "Melting", "Condensation"], ["ঊর্ধ্বপাতন", "বাষ্পীভবন", "গলন", "ঘনীভবন"]]], [["What does ICT stand for?", "ICT-এর পূর্ণরূপ কী?", ["Information and Communication Technology", "Internet and Computer Technology", "Information and Computer Training", "Internal Communication Tool"], ["Information and Communication Technology", "Internet and Computer Technology", "Information and Computer Training", "Internal Communication Tool"]], ["What does HTML stand for?", "HTML-এর পূর্ণরূপ কী?", ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Tool Markup Language"], ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Tool Markup Language"]], ["Which one is an input device?", "কোনটি ইনপুট ডিভাইস?", ["Keyboard", "Monitor", "Printer", "Speaker"], ["কি-বোর্ড", "মনিটর", "প্রিন্টার", "স্পিকার"]], ["How many bytes are in 1 KB?", "১ KB সমান কত বাইট?", ["1024", "100", "512", "8"], ["১০২৪", "১০০", "৫১২", "৮"]], ["What is binary 101 in decimal?", "বাইনারি 101 ডেসিমালে কত?", ["5", "3", "6", "101"], ["৫", "৩", "৬", "১০১"]], ["Which HTML tag makes a paragraph?", "HTML-এ অনুচ্ছেদের ট্যাগ কোনটি?", ["<p>", "<h1>", "<br>", "<a>"], ["<p>", "<h1>", "<br>", "<a>"]], ["What is the output of an AND gate for inputs 1 and 0?", "ইনপুট 1 ও 0 হলে AND গেটের আউটপুট কত?", ["0", "1", "10", "2"], ["০", "১", "১০", "২"]], ["Which software do you use to visit websites?", "ওয়েবসাইট দেখতে কোন সফটওয়্যার লাগে?", ["Web browser", "Compiler", "Spreadsheet", "Antivirus"], ["ওয়েব ব্রাউজার", "কম্পাইলার", "স্প্রেডশিট", "অ্যান্টিভাইরাস"]], ["What is called the brain of a computer?", "কম্পিউটারের মস্তিষ্ক কাকে বলা হয়?", ["CPU", "RAM", "Hard disk", "Monitor"], ["সিপিইউ", "র‍্যাম", "হার্ড ডিস্ক", "মনিটর"]], ["Which memory loses data when power is off?", "বিদ্যুৎ চলে গেলে কোন মেমোরির ডেটা মুছে যায়?", ["RAM", "ROM", "Hard disk", "SSD"], ["র‍্যাম", "রম", "হার্ড ডিস্ক", "এসএসডি"]], ["How many bits make 1 byte?", "১ বাইট সমান কত বিট?", ["8", "4", "16", "1024"], ["৮", "৪", "১৬", "১০২৪"]], ["Which one is an output device?", "কোনটি আউটপুট ডিভাইস?", ["Printer", "Mouse", "Scanner", "Keyboard"], ["প্রিন্টার", "মাউস", "স্ক্যানার", "কি-বোর্ড"]], ["What does URL stand for?", "URL-এর পূর্ণরূপ কী?", ["Uniform Resource Locator", "Universal Read Link", "United Resource Line", "User Route Location"], ["Uniform Resource Locator", "Universal Read Link", "United Resource Line", "User Route Location"]], ["Which one is an operating system?", "কোনটি অপারেটিং সিস্টেম?", ["Linux", "Chrome", "Excel", "Google"], ["লিনাক্স", "ক্রোম", "এক্সেল", "গুগল"]], ["Which HTML tag makes a link?", "HTML-এ লিংক তৈরির ট্যাগ কোনটি?", ["<a>", "<p>", "<img>", "<ul>"], ["<a>", "<p>", "<img>", "<ul>"]], ["What is the output of an OR gate for inputs 1 and 0?", "ইনপুট 1 ও 0 হলে OR গেটের আউটপুট কত?", ["1", "0", "10", "2"], ["১", "০", "১০", "২"]]]];
const TX={en:{who:['Biology Sir','Chemistry Madam','ICT Sir'],start:'Enter the room',intro:'You’ll get two Class 10 questions each from Biology, Chemistry and ICT. Let the teacher finish the question before you answer. If you answer too early, answer incorrectly or run out of time, you’ll be kicked out.',hello:'Viva board',next:'Next question',again:'Try the viva again',n:'Question {0} of 6',out:'You were kicked out!',ans:'Correct answer: {0}',late:'Time is up.',right:'Correct!',pass:'You passed the viva! 🎉',passT:'All 6 answers were right. The faculty are clapping for you.',bam:'KICK!',asking:'Sir is asking... wait!',now:'Answer now!',early:'You answered before the question was finished!',haha:'HA HA HA! 😂'},
bn:{who:['বায়োলজি স্যার','কেমিস্ট্রি ম্যাডাম','আইসিটি স্যার'],start:'রুমে ঢোকো',intro:'দশম শ্রেণির বায়োলজি, কেমিস্ট্রি আর আইসিটি থেকে দুটি করে প্রশ্ন থাকবে। আগে স্যারকে প্রশ্ন শেষ করতে দাও। আগেভাগে উত্তর দিলে, ভুল উত্তর দিলে বা সময় শেষ হয়ে গেলে তোমাকে লাথি মেরে বের করে দেওয়া হবে।',hello:'ভাইভা বোর্ড',next:'পরের প্রশ্ন',again:'আবার ভাইভা দাও',n:'প্রশ্ন {0} / ৬',out:'তোমাকে বের করে দেওয়া হলো!',ans:'সঠিক উত্তর: {0}',late:'সময় শেষ।',right:'সঠিক!',pass:'ভাইভা পাস! 🎉',passT:'৬টা উত্তরই সঠিক। ফ্যাকাল্টিরা হাততালি দিচ্ছেন।',bam:'ধুম!',asking:'স্যার প্রশ্ন করছেন... অপেক্ষা করো!',now:'এবার উত্তর দাও!',early:'প্রশ্ন শেষ হওয়ার আগেই উত্তর দিয়েছ!',haha:'হা হা হা! 😂'}};
const $=id=>document.getElementById(id),V=THREE;
let lang='en';try{if(localStorage.getItem('vr-lang')==='bn')lang='bn'}catch(e){}
let mode='intro',deck=[],idx=0,order=[],picked=null,time=20,anim=0,ac=null,hit=false;
const num=v=>lang==='bn'?String(v).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):String(v);
function beep(f,d,type='square',vol=.08){try{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
let giggle=null;
function hush(){if(giggle){try{giggle.disconnect()}catch(e){}giggle=null}}
/* soft falling chime played when you are kicked out */
function laughSound(){try{if(!ac)return;hush();giggle=ac.createGain();giggle.connect(ac.destination);
 [784,659,587,523].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.05+i*.28;o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.16,t+.06);g.gain.exponentialRampToValueAtTime(.001,t+1.3);o.connect(g).connect(giggle);o.start(t);o.stop(t+1.35)})}catch(e){}}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* don't repeat a question until that subject's whole set has been asked */
let seen=[];try{seen=JSON.parse(localStorage.getItem('vivaSeen'))||[]}catch(e){}
function fresh(pool){let left=pool.filter(q=>!seen.includes(q[0]));
 if(left.length<2){seen=seen.filter(k=>!pool.some(q=>q[0]===k));left=pool.slice()}
 const out=shuffle(left).slice(0,2);seen.push(...out.map(q=>q[0]));try{localStorage.setItem('vivaSeen',JSON.stringify(seen))}catch(e){}return out}
function newViva(){hush();deck=[];const picks=Q.map(fresh);for(let r=0;r<2;r++)for(let s=0;s<3;s++)deck.push({s,q:picks[s][r]});idx=0;place();ask()}
let askDur=1,early=false;
const shown=()=>{const w=deck[idx].q[lang==='bn'?1:0].split(' ');return w.slice(0,Math.max(1,Math.ceil(w.length*(1-Math.max(0,typing)/askDur)))).join(' ')+(typing>0?' …':'')};
function ask(){mode='ask';picked=null;early=false;time=20;askDur=typing=deck[idx].q[0].split(' ').length*.22+.6;order=shuffle([0,1,2,3]);render()}
function answer(i){if(mode!=='ask')return;picked=i;early=i>=0&&typing>0;typing=0;
 if(i===0&&!early){mode=idx===5?'pass':'right';beep(660,.15,'sine');setTimeout(()=>beep(880,.25,'sine'),140)}else{mode='kick';anim=0;hit=false;beep(160,.6,'sawtooth')}render()}
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;$('panel').append(e);return e}
function render(){const t=TX[lang],p=$('panel');p.innerHTML='';document.documentElement.lang=lang;$('bL').textContent=lang==='en'?'বাংলা':'English';$('bam').textContent='';
 const btn=(label,fn)=>{el('button',label,'main').onclick=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}fn()}};
 if(mode==='intro'){el('p',t.hello,'q');el('p',t.intro);btn(t.start,newViva);return}
 const d=deck[idx],bn=lang==='bn';
 const w=el('div',null,'who');for(const s of[t.who[d.s],t.n.replace('{0}',num(idx+1))]){const x=document.createElement('span');x.textContent=s;w.append(x)}
 el('p',mode==='ask'?shown():d.q[bn?1:0],'q').id='qt';
 if(mode==='ask'){el('p',typing>0?t.asking:t.now).id='st';const bar=el('div',null,'bar'),i=document.createElement('i');i.id='tm';i.style.width=time*5+'%';bar.append(i)}
 for(const o of order){const b=el('button',d.q[bn?3:2][o]);b.disabled=mode!=='ask';if(mode!=='ask'){if(o===picked&&(early||o!==0))b.className='no';else if(o===0)b.className='ok'}b.onclick=()=>answer(o)}
 if(mode==='right'){el('p','✅ '+t.right);btn(t.next,()=>{idx++;ask()})}
 if(mode==='pass'){el('p',t.pass,'q');el('p',t.passT);btn(t.again,()=>{newViva()})}
 if(mode==='kick'||mode==='out'){el('p',(early?t.early+' ':picked<0?t.late+' ':'')+t.ans.replace('{0}',d.q[bn?3:2][0]))}
 if(mode==='out'){el('p','🚪 '+t.out,'q');btn(t.again,newViva)}
 if(mode==='out')$('bam').textContent=t.haha;else if(mode==='kick'&&hit)$('bam').textContent=anim>3.9?t.haha:t.bam}
$('bL').onclick=()=>{lang=lang==='en'?'bn':'en';try{localStorage.setItem('vr-lang',lang)}catch(e){}render()};

/* ---------- 3D room ---------- */
let R,scene,cam,profs=[],crowd=[],laughed=0,me,door,fan,camPos,camAt,fov=45,typing=0;
const Z=[-27,0,27],MC={};
const mat=(c,rough=.75)=>MC[c+'_'+rough]||(MC[c+'_'+rough]=new V.MeshStandardMaterial({color:c,roughness:rough,metalness:0}));
function add(g,geo,m,x=0,y=0,z=0){const o=new V.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
const box=(g,w,h,d,c,x,y,z)=>add(g,new V.BoxGeometry(w,h,d),mat(c),x,y,z);
const ball=(g,r,c,x,y,z)=>add(g,new V.SphereGeometry(r,24,18),mat(c),x,y,z);
const cyl=(g,r1,r2,h,c,x,y,z)=>add(g,new V.CylinderGeometry(r1,r2,h,20),mat(c),x,y,z);
const group=(g,x,y,z)=>{const o=new V.Group();o.position.set(x,y,z);g.add(o);return o};
/* a person faces +x, with hips, knees, shoulders and elbows as joints */
function person(o){
 const g=new V.Group(),u=g.userData={hips:[],knees:[],arms:[],elbows:[]};
 const body=u.body=group(g,0,24,0);
 for(const side of[-1,1]){
  const hip=group(body,0,0,side*3.4);cyl(hip,2.9,2.3,12,o.pants,0,-6,0);ball(hip,2.9,o.pants,0,0,0);
  const knee=group(hip,0,-12,0);ball(knee,2.3,o.pants,0,0,0);cyl(knee,2.3,1.7,11,o.pants,0,-5.5,0);
  const shoe=ball(knee,2.2,0x17120f,1.4,-11,0);shoe.scale.set(1.7,.75,1.1);u.hips.push(hip);u.knees.push(knee);
  const sh=group(body,0,15,side*7.6);ball(sh,2.6,o.shirt,0,0,0);cyl(sh,2.4,1.8,9,o.shirt,0,-4.5,0);
  const el=group(sh,0,-9,0);ball(el,1.8,o.shirt,0,0,0);cyl(el,1.8,1.35,7,o.shirt,0,-3.5,0);cyl(el,1.1,1.1,2,o.skin,0,-7.6,0);
  const hand=ball(el,1.6,o.skin,0,-9.4,0);hand.scale.set(.85,1.3,.7);u.arms.push(sh);u.elbows.push(el);}
 cyl(body,4.4,4.6,4,o.pants,0,1,0).scale.z=1.35;
 cyl(body,5.4,4.4,13,o.shirt,0,9,0).scale.z=1.35;
 const top=ball(body,5.4,o.shirt,0,15.2,0);top.scale.set(1,.55,1.35);
 if(o.tie){box(body,.8,9,2,o.tie,5,11,0).rotation.z=-.07;ball(body,1,o.tie,4.9,16,0)}
 for(const z of[-1.6,1.6])box(body,.8,1.2,2.6,0xf5f5f0,4.6,17,z).rotation.x=z>0?-.5:.5;
 cyl(body,2,2.2,4,o.skin,0,19,0);
 const head=u.head=group(body,0,25,0);
 ball(head,5.6,o.skin,0,0,0).scale.set(.96,1.12,.94);
 for(const z of[-5.3,5.3])ball(head,1.3,o.skin,-.3,0,z).scale.set(.8,1.2,.45);
 const hair=add(head,new V.SphereGeometry(5.95,28,18,0,Math.PI*2,0,Math.PI*.52),mat(o.hair,.9),-.35,.6,0);hair.rotation.z=.5;hair.scale.set(1,1.14,.99);
 if(o.bun){ball(head,3,o.hair,-6,-.5,0);ball(head,5.4,o.hair,-1.6,-.6,0).scale.set(.85,1.15,1.05)}
 u.eyes=[-2,2].map(z=>{const e=group(head,4.9,1,z);ball(e,1,0xf6f4ee,0,0,0).scale.set(.55,.75,1.1);ball(e,.52,0x23150c,.55,0,0);return e});
 u.brows=[-2,2].map(z=>box(head,.5,.45,2.4,o.hair,5.25,2.7,z));
 const nose=cyl(head,.35,.95,2.6,o.skin,5.7,-.4,0);nose.rotation.z=.28;
 u.mouth=ball(head,1,0x7d3330,5,-3,0);u.mouth.scale.set(.45,.32,1.7);
 if(o.mous)box(head,.8,.9,4.2,o.hair,5.35,-1.95,0);
 if(o.glass){for(const z of[-2,2]){const r=add(head,new V.TorusGeometry(1.55,.18,8,24),mat(0x14161a,.3),5.8,1,z);r.rotation.y=Math.PI/2}box(head,.2,.25,1,0x14161a,5.8,1.3,0);for(const z of[-3.6,3.6])box(head,6,.22,.22,0x14161a,2.8,1.2,z*1.45)}
 return g}
/* 1 = sitting on a chair, 0 = standing */
function pose(p,sit){const u=p.userData;u.body.position.y=24-9*sit;u.body.rotation.z=0;u.hips.forEach(h=>h.rotation.z=1.52*sit);u.knees.forEach(k=>k.rotation.z=-1.52*sit);
 u.arms.forEach((a,i)=>{a.rotation.set(0,0,.55*sit)});u.elbows.forEach(e=>e.rotation.z=.15+.95*sit);u.head.rotation.set(0,0,0);u.mouth.scale.y=.32;u.brows.forEach(b=>b.rotation.x=0)}
function place(){profs.forEach((p,i)=>{p.position.set(-30,0,Z[i]);p.rotation.set(0,0,0);pose(p,1)});
 me.position.set(34,0,0);me.rotation.set(0,Math.PI,0);pose(me,0);door.rotation.y=0}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new V.CanvasTexture(c)}
function init(){
 R=new V.WebGLRenderer({canvas:$('c'),antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=V.PCFSoftShadowMap;
 scene=new V.Scene();scene.background=new V.Color(0x0d141b);cam=new V.PerspectiveCamera(45,4/3,1,900);camPos=new V.Vector3(30,80,190);camAt=new V.Vector3(6,22,0);
 scene.add(new V.HemisphereLight(0xfff8ee,0x5a4636,.72));const s=new V.DirectionalLight(0xffefd2,.6);s.position.set(50,130,70);s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.bias=-.0015;Object.assign(s.shadow.camera,{left:-170,right:220,top:170,bottom:-170,far:450});scene.add(s);
 const tiles=tex(256,256,c=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#b9ab97':'#c9bca8';c.fillRect(i*64,j*64,64,64);c.strokeStyle='#8f8373';c.strokeRect(i*64,j*64,64,64)}});
 tiles.wrapS=tiles.wrapT=V.RepeatWrapping;tiles.repeat.set(4,4);
 add(scene,new V.BoxGeometry(200,2,220),new V.MeshStandardMaterial({map:tiles,roughness:.55}),15,-1,30);
 box(scene,190,86,3,0xe6dcc6,15,43,-57);box(scene,3,86,190,0xd8ccb2,-80,43,38);box(scene,190,7,1,0x7a5a40,15,3.5,-55);box(scene,1,7,190,0x7a5a40,-78,3.5,38);
 /* whiteboard behind the board members, window, clock, bookshelf */
 const wb=tex(512,256,c=>{c.fillStyle='#f7f8f6';c.fillRect(0,0,512,256);c.fillStyle='#1d3f8f';c.font='bold 34px sans-serif';c.fillText('VIVA BOARD',24,46);c.font='28px sans-serif';c.fillText('H₂O        NaCl',24,104);c.fillText('DNA → RNA → Protein',24,154);c.fillText('<html> ... </html>',24,206)});
 const bz=group(scene,-78,48,-12);box(bz,1,34,64,0x8d9399,0,0,0);const board=add(bz,new V.PlaneGeometry(61,31),new V.MeshBasicMaterial({map:wb,color:0xdddddd}),.7,0,0);board.rotation.y=Math.PI/2;
 box(scene,46,34,1,0xf2f2ee,30,50,-55);box(scene,42,30,1,0x9fd3f5,30,50,-54.5);box(scene,1.5,30,1,0xf2f2ee,30,50,-54);box(scene,42,1.5,1,0xf2f2ee,30,50,-54);
 const clk=cyl(scene,8,8,1.5,0x22262b,-20,66,-55);clk.rotation.x=Math.PI/2;const fc=cyl(scene,6.8,6.8,1.7,0xf8f8f4,-20,66,-55);fc.rotation.x=Math.PI/2;box(scene,.6,5,.4,0x111111,-20,68,-53.8);box(scene,4,.6,.4,0x111111,-18.4,66,-53.8);
 box(scene,26,52,9,0x6b4a30,78,26,-50);for(let y=0;y<3;y++)for(let i=0;i<8;i++)box(scene,2.2,10+(i%3),2,[0x9b2d30,0x2d5f9b,0x3d7a4e,0xc9a23a][(i+y)%4],68+i*2.8,11+y*16,-45);
 fan=group(scene,0,79,-10);cyl(fan,3,3,3,0x9a9a9a,0,0,0);for(let i=0;i<3;i++){const a=group(fan,0,0,0);a.rotation.y=i*Math.PI*2/3;box(a,22,.5,5,0xb9c0c7,13,0,0)}
 /* wall with a doorway on the right */
 box(scene,3,86,40,0xd8ccb2,110,43,-37);box(scene,3,86,40,0xd8ccb2,110,43,37);box(scene,3,30,34,0xd8ccb2,110,71,0);
 door=new V.Group();door.position.set(108,0,-17);box(door,2,56,34,0x7a4a2a,0,28,17);for(const y of[15,40])box(door,.6,18,24,0x694024,-1.2,y,17);ball(door,1.6,0xd9b44a,-2.6,27,30);scene.add(door);
 /* desk and chairs */
 box(scene,20,2,88,0x6b4226,-11,22,0);box(scene,2,19,84,0x57351e,-3,10.5,0);for(const z of[-42,42])box(scene,16,21,2,0x57351e,-11,10.5,z);
 for(const z of Z){box(scene,12,2,14,0x33383f,-31,13,z);box(scene,2,20,14,0x33383f,-37,24,z);for(const dx of[-36,-26])for(const dz of[-6,6])box(scene,1.5,12,1.5,0x777d85,dx,6,z+dz);
  box(scene,9,.4,11,0xfbfaf4,-10,23.2,z);box(scene,.8,.6,8,0x1c4ea0,-8,23.6,z+7)}
 cyl(scene,1.6,1.4,6,0x4cc9f0,-6,26,-13);cyl(scene,2,2,3,0xf4f4f0,-7,24.5,14);
 /* corridor of the building, outside the viva room door */
 const hf=tex(128,128,c=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#8e9aa3':'#a7b1b8';c.fillRect(i*64,j*64,64,64)}});hf.wrapS=hf.wrapT=V.RepeatWrapping;hf.repeat.set(2,6);
 add(scene,new V.BoxGeometry(108,2,300),new V.MeshStandardMaterial({map:hf,roughness:.4}),166,-1.2,20);
 box(scene,3,86,73,0xcfd8d2,111,43,-93.5);box(scene,3,86,113,0xcfd8d2,111,43,113.5);
 box(scene,3,86,300,0xcfd8d2,220,43,20);box(scene,106,86,3,0xc2ccc6,166,43,-130);
 box(scene,1,24,300,0x4f7a6b,218,12,20);
 for(const z of[-85,45,120]){box(scene,2,58,32,0x8a5a32,218,29,z);box(scene,1,14,18,0x9fd3f5,216.8,44,z);ball(scene,1.5,0xd9b44a,216.5,28,z+11)}
 const sign=(text,w,h,x,y,z,bg)=>{const t=tex(256,Math.round(256*h/w),c=>{c.fillStyle=bg;c.fillRect(0,0,256,256);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='bold 30px sans-serif';c.fillText(text,128,128*h/w)});const m=add(scene,new V.PlaneGeometry(w,h),new V.MeshBasicMaterial({map:t}),x,y,z);m.rotation.y=-Math.PI/2};
 sign('ROOM 301',26,9,217,68,-85,'#1f3a5f');sign('ICT LAB',26,9,217,68,45,'#1f3a5f');sign('NOTICE BOARD',46,26,217,44,-24,'#8b6b3f');
 for(const z of[-80,0,80]){const l=box(scene,30,1.5,8,0xffffff,165,85,z);l.material=new V.MeshBasicMaterial({color:0xfffbe8});l.castShadow=false}
 for(const z of[-108,95]){cyl(scene,5,4,9,0xb4553a,205,4.5,z);ball(scene,8,0x3f8f4f,205,15,z)}
 crowd=[[188,-34,0x3a7ca5,0x2b2d42,0],[196,6,0xc44569,0x35304f,1],[178,-62,0x4f9d69,0x2f3640,0],[140,-52,0xe0a030,0x2b3a55,1],[126,40,0x6c5ce7,0x222831,0]].map(([x,z,shirt,pants,bun],i)=>{const p=person({shirt,pants,bun,skin:i%2?0xd39c74:0xc48a62,hair:0x17110e,glass:i===2});p.position.set(x,0,z);p.rotation.y=-Math.atan2(-z,150-x);p.scale.setScalar(.94+i%3*.04);pose(p,0);scene.add(p);return p});
 profs=[person({shirt:0x2f5f93,pants:0x252a36,skin:0xc48a62,hair:0x17110e,glass:1,tie:0x7b1f2b}),person({shirt:0x7a2f5e,pants:0x2d2340,skin:0xd39c74,hair:0x241712,glass:1,bun:1}),person({shirt:0xe4e1d8,pants:0x3b3f46,skin:0xb47c56,hair:0x8b8b8b,mous:1,tie:0x1f4d3a})];profs.forEach(p=>scene.add(p));
 me=person({shirt:0xd9702f,pants:0x2b3a55,skin:0xc99068,hair:0x14100d});scene.add(me);place()}
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
function animate(dt,now){
 const active=deck[idx]?deck[idx].s:-1,kick=mode==='kick'||mode==='out',pov=mode==='ask'||mode==='right';
 fan.rotation.y+=dt*9;
 /* students in the corridor chat quietly, then point and laugh once you land outside */
 const laugh=kick&&anim>3.6;
 crowd.forEach((p,i)=>{const u=p.userData,w=now*(8+i*.5)+i*1.7,ha=(1-Math.cos(w*2))/2,sway=Math.sin(now*1.9+i*2);pose(p,0);u.eyes.forEach(e=>e.scale.y=laugh?.2:1);
  if(!laugh){u.head.rotation.y=Math.sin(now*.8+i*2)*.4;u.mouth.scale.set(.45,.32,1.7);return}
  u.body.position.y+=ha*.5;u.mouth.scale.set(.6,1.2+ha*.7,1.9);u.head.rotation.x=sway*.12;
  const arm=(j,a,b,side=0)=>{u.arms[j].rotation.z=a;u.arms[j].rotation.x=side;u.elbows[j].rotation.z=b};
  if(i%3===0){u.body.rotation.z=.14+ha*.06+sway*.05;u.head.rotation.z=.22+ha*.08;arm(1,1.45+ha*.1,.08);arm(0,.55,1.75+ha*.1)} /* points at you */
  else if(i%3===1){const bend=.5+.3*Math.max(0,sway);u.body.rotation.z=-bend-ha*.07;u.head.rotation.z=bend*.55+ha*.12;arm(0,.6,1.65,.12);arm(1,.6,1.65,-.12);u.knees.forEach((k,j)=>{k.rotation.z=-.3;u.hips[j].rotation.z=.18})} /* doubled over */
  else{u.body.rotation.z=.08+sway*.22;u.head.rotation.z=.3+ha*.1;arm(1,1.05,2.05,-.3);arm(0,.5+Math.max(0,Math.sin(now*6+i))*.7,.5)} /* hand over mouth, slaps knee */
 });
 if(laugh&&!laughed){laughed=1;laughSound()}if(!kick)laughed=0;
 profs.forEach((p,i)=>p.userData.eyes.forEach(e=>e.scale.y=(now+i*1.3)%3.7<.12?.1:1));
 if(!kick){
  profs.forEach((p,i)=>{const u=p.userData,on=i===active&&pov;pose(p,mode==='pass'?0:1);u.body.position.y+=Math.sin(now*1.7+i)*.18;
   if(mode==='pass'){u.arms.forEach((a,j)=>{a.rotation.z=1.25;a.rotation.y=(j?1:-1)*(.28+Math.sin(now*15)*.22)});return}
   if(on){const talk=typing>0;u.body.rotation.z=-.16;u.head.rotation.z=.08;u.mouth.scale.y=talk?.35+Math.abs(Math.sin(now*13))*1.1:.32;
    u.arms[1].rotation.z=talk?1+Math.sin(now*4)*.22:.55;u.elbows[1].rotation.z=talk?1.25+Math.sin(now*6)*.3:1.1;if(mode==='right')u.head.rotation.z=Math.sin(now*9)*.14}
   else if(pov){u.head.rotation.y=(i<active?-1:1)*.3}
   else u.head.rotation.y=Math.sin(now*.7+i*2)*.25});
  pose(me,0);if(mode==='pass'){me.position.y=Math.abs(Math.sin(now*7))*8;me.userData.arms.forEach((a,j)=>a.rotation.x=(j?-1:1)*2.6)}else me.position.y=0}
 else{
  anim+=dt;const k=profs[active],u=k.userData,t=anim;
  /* stand up, walk round the desk, wind up, kick, then the student flies out */
  profs.forEach((p,i)=>{if(i!==active){pose(p,1);p.userData.head.rotation.y=(i<active?-1:1)*.4}});
  u.brows.forEach((b,i)=>b.rotation.x=i?.45:-.45);u.mouth.scale.y=t<2.7?.4+Math.abs(Math.sin(now*12))*.8:.9;
  const zs=Z[active],way=[[.45,-32,zs],[1.1,-28,54],[1.8,12,48],[2.3,22,0]];
  if(t<.45){pose(k,1-t/.45)}
  else if(t<2.3){pose(k,0);let i=0;while(t>way[i+1][0])i++;const a=way[i],b=way[i+1],f=(t-a[0])/(b[0]-a[0]);
   k.rotation.y=-Math.atan2(b[2]-a[2],b[1]-a[1]);k.position.set(lerp(a[1],b[1],f),0,lerp(a[2],b[2],f));
   u.hips.forEach((h,j)=>{const w=Math.sin(t*14+j*Math.PI);h.rotation.z=w*.55;u.knees[j].rotation.z=-Math.max(0,Math.cos(t*14+j*Math.PI))*.9;u.arms[j].rotation.z=-w*.5});
   me.rotation.y=lerp(Math.PI,0,(t-1.4)/.6)}
  else{pose(k,0);k.rotation.y=0;k.position.set(22,0,0);me.rotation.y=0;
   const wind=t<2.7;u.hips[1].rotation.z=wind?lerp(0,-.8,(t-2.3)/.4):lerp(-.8,1.5,(t-2.7)/.12);u.knees[1].rotation.z=wind?lerp(0,-1.5,(t-2.3)/.4):lerp(-1.5,0,(t-2.7)/.12);
   u.body.rotation.z=wind?-.1:.2;u.arms.forEach((a,j)=>a.rotation.x=(j?-1:1)*.9)}
  if(t>=2.78){if(!hit){hit=true;beep(70,.5,'sawtooth',.25);$('bam').textContent=TX[lang].bam}
   const f=(t-2.78)/1.1;door.rotation.y=lerp(0,1.9,f*4);me.position.set(lerp(34,150,f),Math.sin(Math.min(1,f)*Math.PI)*24+(f>=1?4:0),0);me.rotation.z=f<1?-f*Math.PI*4.5:-Math.PI/2;
   me.userData.arms.forEach((a,j)=>{a.rotation.x=(j?-1:1)*2;a.rotation.z=.4});me.userData.hips.forEach((h,j)=>h.rotation.z=(j?1:-1)*.8);me.userData.knees.forEach(n=>n.rotation.z=-.6)}
  else if(t<1.4)pose(me,0);
  if(t>3.9&&hit)$('bam').textContent=TX[lang].haha;
  if(mode==='kick'&&t>6.2){mode='out';beep(110,.4,'triangle');render()}}
 /* camera: through your own eyes while questions are asked, from the side otherwise */
 const want=new V.Vector3(),look=new V.Vector3();let f=45;
 if(pov&&active>=0){want.set(32,47+Math.sin(now*1.5)*.35,0);look.set(-30,33,Z[active]*.8);f=36}
 else{const wide=Math.max(1,1.3/cam.aspect);if(kick&&anim>3.1){want.set(206,82,112*wide);look.set(150,18,-16);f=52}else if(kick){want.set(55,80,215*wide);look.set(34,24,0)}else{want.set(45,80,180*wide);look.set(0,24,0)}}
 me.visible=!(pov&&camPos.distanceTo(want)<60);
 const e=1-Math.exp(-dt*5);camPos.lerp(want,e);camAt.lerp(look,e);fov+=(f-fov)*e;cam.position.copy(camPos);cam.lookAt(camAt);cam.fov=fov;cam.updateProjectionMatrix();
}
let last=0;
function loop(ms){const dt=Math.min(.05,(ms-last)/1000||0),now=ms/1000;last=ms;typing-=dt;
 if(mode==='ask'){const q=$('qt'),n=$('st');if(q)q.textContent=shown();if(n)n.textContent=TX[lang][typing>0?'asking':'now'];if(typing<=0)time-=dt;const b=$('tm');if(b){b.style.width=Math.max(0,time*5)+'%';b.style.background=time<6?'var(--red)':'var(--green)'}if(time<=0)answer(-1)}
 const c=R.domElement,w=c.clientWidth,h=c.clientHeight;if(c.userData!==w+'x'+h){c.userData=w+'x'+h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 animate(dt,now);
 R.render(scene,cam);requestAnimationFrame(loop)}
try{init()}catch(e){console.error(e)}
render();if(R)requestAnimationFrame(loop);
