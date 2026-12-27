const N = 20, S = 20;                 // 20x20 ঘর, প্রতি ঘর 20px
const $ = id => document.getElementById(id);
const DIRS = {up:[0,-1], down:[0,1], left:[-1,0], right:[1,0]};
let snake, dir, queue, food, score, state = 'ready';
let acc = 0, last = 0, prevTail, eaten;   // দুই ধাপের মাঝের অবস্থা
let best = 0;
try { best = +localStorage.getItem('snakeBest') || 0; } catch (e) {}
$('best').textContent = best;

// Sound: কোনো audio file লাগে না, Web Audio দিয়ে সুর বানানো
let audio, muted = false;
try { muted = localStorage.getItem('snakeMuted') === '1'; } catch (e) {}
function unlock() {                    // browser শুধু click/key চাপার পরে sound দেয়
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
  } catch (e) {}
}
// notes: [frequency, কতক্ষণ পরে, দৈর্ঘ্য]
function play_(notes, type = 'square', vol = 0.08) {
  if (muted || !audio) return;
  notes.forEach(([f, at, len]) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g); g.connect(audio.destination);
    o.start(t); o.stop(t + len);
  });
}
const SFX = {
  start: () => play_([[392,0,.1],[523,.1,.1],[659,.2,.15]]),
  eat:   () => play_([[660,0,.07],[990,.07,.1]]),
  turn:  () => play_([[240,0,.04]], 'triangle', 0.06),
  pause: () => play_([[440,0,.08],[330,.09,.1]]),
  over:  () => play_([[330,0,.15],[247,.15,.15],[165,.3,.35]], 'sawtooth'),
  win:   () => play_([[523,0,.12],[659,.12,.12],[784,.24,.12],[1047,.36,.3]])
};

// ১. নতুন খেলা
function reset() {
  snake = [[10,10],[9,10],[8,10]];    // প্রথমটা মাথা
  dir = DIRS.right; queue = []; score = 0;
  prevTail = [7,10]; eaten = null;
  $('score').textContent = 0;
  placeFood(); draw(1);
}

// ২. ফাঁকা ঘরে খাবার বসানো
function placeFood() {
  const free = [];
  for (let x = 0; x < N; x++)
    for (let y = 0; y < N; y++)
      if (!snake.some(p => p[0] === x && p[1] === y)) free.push([x,y]);
  food = free[Math.floor(Math.random() * free.length)];
}

// ৩. প্রতি ধাপে সাপ এক ঘর এগোয়
function step() {
  if (queue.length) dir = queue.shift();
  const head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
  const eats = head[0] === food[0] && head[1] === food[1];
  const body = eats ? snake : snake.slice(0, -1);   // লেজ সরে যাবে
  const hit = head[0] < 0 || head[1] < 0 || head[0] >= N || head[1] >= N ||
              body.some(p => p[0] === head[0] && p[1] === head[1]);
  if (hit) return end('Game Over');
  prevTail = snake[snake.length - 1];
  eaten = eats ? food : null;
  snake.unshift(head);
  if (eats) {
    SFX.eat();
    score++; $('score').textContent = score;
    if (score > best) {
      best = score; $('best').textContent = best;
      try { localStorage.setItem('snakeBest', best); } catch (e) {}
    }
    if (snake.length === N * N) { return end('আপনি জিতেছেন!', 'win'); }
    placeFood();
  } else snake.pop();
}
// score বাড়লে গতি বাড়ে (মিলিসেকেন্ড প্রতি ঘর)
const interval = () => Math.max(100, 220 - score * 4);

// ৪. 3D দৃশ্য: renderer, camera, আলো
let renderer;
try { renderer = new THREE.WebGLRenderer({canvas: $('c'), antialias: true}); } catch (e) {}
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f1a1e);
const camera = new THREE.PerspectiveCamera(44, 4/3, 0.1, 100);
camera.position.set(0, 21, 17);
camera.lookAt(0, 0, 1);
scene.add(new THREE.HemisphereLight(0xffffff, 0x223322, 0.75));
const sun = new THREE.DirectionalLight(0xffffff, 0.7);
sun.position.set(-8, 18, 6);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {left:-15, right:15, top:15, bottom:-15});
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);
if (renderer) {
  renderer.shadowMap.enabled = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
}

// মাটি (দুই রঙের ঘর) আর চারপাশের দেয়াল
function box(w, h, d, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({color}));
  m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); return m;
}
const pos = i => i - N/2 + 0.5;       // grid ঘর থেকে 3D অবস্থান
const tile = document.createElement('canvas');
tile.width = tile.height = N;
const tc = tile.getContext('2d');
for (let x = 0; x < N; x++)
  for (let y = 0; y < N; y++) { tc.fillStyle = (x + y) % 2 ? '#9cb34f' : '#a9bf5a'; tc.fillRect(x, y, 1, 1); }
const tex = new THREE.CanvasTexture(tile);
tex.magFilter = THREE.NearestFilter;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(N, N), new THREE.MeshLambertMaterial({map: tex}));
floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
[-1, 1].forEach(k => {
  box(N + 1, 0.9, 0.5, 0x5d737c, 0, 0.25, k * (N/2 + 0.25));
  box(0.5, 0.9, N, 0x5d737c, k * (N/2 + 0.25), 0.25, 0);
});

// সাপের অংশ: একবার বানিয়ে বারবার ব্যবহার
const ballGeo = new THREE.SphereGeometry(1, 20, 16);
const tubeGeo = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true);
const headMat = new THREE.MeshLambertMaterial({color: 0x14240c});
const bodyMat = new THREE.MeshLambertMaterial({color: 0x2f5a1c});
const parts = [], links = [];   // গোল জোড়া আর মাঝের নল
const eyes = new THREE.Group();
[-0.22, 0.22].forEach(s => {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), new THREE.MeshBasicMaterial({color: 0xffffff}));
  eye.position.set(s, 0.82, 0); eyes.add(eye);
});
scene.add(eyes);
const apple = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 20), new THREE.MeshPhongMaterial({color: 0xc62f1b, shininess: 80}));
apple.castShadow = true;
scene.add(apple);

function mesh(geo, list) {
  const m = new THREE.Mesh(geo, bodyMat);
  m.castShadow = true; scene.add(m); list.push(m);
}
// লেজের দিকে ধীরে ধীরে সরু
const radius = i => 0.42 - 0.18 * Math.max(0, (i - snake.length * 0.6) / (snake.length * 0.4));

// t = 0 থেকে 1: পরের ঘরে কতটা এগিয়েছে
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function draw(t) {
  const n = snake.length;
  // শুধু মাথা আর লেজ সরে, মাঝের বাঁকগুলো জায়গায় থাকে
  const pts = [mix(snake[1], snake[0], t), ...snake.slice(1), mix(prevTail, snake[n-1], t)];
  while (parts.length < pts.length) { mesh(ballGeo, parts); mesh(tubeGeo, links); }
  parts.forEach((m, i) => {
    const link = links[i];
    m.visible = i < pts.length;
    link.visible = i < pts.length - 1;
    if (!m.visible) return;
    const r = radius(Math.min(i, n - 1)), p = pts[i];
    m.material = i ? bodyMat : headMat;
    m.scale.setScalar(i ? r : 0.48);
    m.position.set(pos(p[0]), i ? r : 0.48, pos(p[1]));
    if (!link.visible) return;
    const q = pts[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz);
    link.visible = len > 0.001;
    const w = (r + radius(Math.min(i + 1, n - 1))) / 2;
    link.scale.set(w, len, w);
    link.position.set(pos((p[0] + q[0]) / 2), w, pos((p[1] + q[1]) / 2));
    const alongX = Math.abs(dx) > Math.abs(dz);
    link.rotation.set(alongX ? 0 : Math.PI/2, 0, alongX ? Math.PI/2 : 0);
  });
  eyes.position.set(pos(pts[0][0]) + dir[0]*0.22, 0, pos(pts[0][1]) + dir[1]*0.22);
  eyes.rotation.y = dir[0] ? Math.PI/2 : 0;
  const f = eaten && t < 0.9 ? eaten : food;   // মুখ পৌঁছানো পর্যন্ত খাবার থাকে
  apple.position.x = pos(f[0]); apple.position.z = pos(f[1]);
}

function resize() {
  if (renderer) renderer.setSize($('c').clientWidth, $('c').clientWidth * 0.75, false);
}
addEventListener('resize', resize);
function animate(now) {                 // প্রতি frame-এ চলে
  const dt = Math.min(now - last, 100);
  last = now;
  if (state === 'playing') {
    acc += dt;
    while (state === 'playing' && acc >= interval()) { acc -= interval(); step(); }
  }
  draw(state === 'ready' || state === 'over' ? 1 : Math.min(acc / interval(), 1));
  apple.position.y = 0.6 + Math.sin(now / 250) * 0.15;
  if (renderer) renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

function show(title, sub, label) {
  $('title').textContent = title; $('sub').textContent = sub;
  $('start').textContent = label; $('msg').hidden = false;
}
function play() {
  unlock(); SFX.start();
  if (state !== 'paused') { reset(); acc = interval(); }
  state = 'playing'; $('msg').hidden = true;
}
function pause() {
  if (state !== 'playing') return;
  state = 'paused'; SFX.pause();
  show('Paused', 'আবার শুরু করতে নিচে চাপুন', 'চালিয়ে যান');
}
function end(title, sound = 'over') {
  SFX[sound]();
  state = 'over';
  show(title, 'আপনার score: ' + score, 'আবার খেলুন');
}

// ৫. দিক বদলানো (সোজা উল্টো দিকে ঘোরা যাবে না)
function turn(name) {
  if (state !== 'playing') return;
  const d = DIRS[name], last = queue.length ? queue[queue.length-1] : dir;
  if (queue.length < 2 && d[0] !== -last[0] && d[1] !== -last[1] && d !== last) { queue.push(d); SFX.turn(); }
}

// ৬. Input: keyboard, button, swipe
const KEYS = {ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right', KeyW:'up', KeyS:'down', KeyA:'left', KeyD:'right'};
addEventListener('keydown', e => {
  if (KEYS[e.code]) { e.preventDefault(); turn(KEYS[e.code]); }
  else if (e.code === 'Space') { e.preventDefault(); if (e.repeat) return; state === 'playing' ? pause() : play(); }
});
addEventListener('keyup', e => { if (e.code === 'Space') e.preventDefault(); });
Object.keys(DIRS).forEach(n => $(n).addEventListener('pointerdown', () => turn(n)));
$('start').onclick = () => { $('start').blur(); play(); };
$('pause').onclick = () => { $('pause').blur(); state === 'paused' ? play() : pause(); };

const muteLabel = () => $('mute').textContent = muted ? '🔇 Sound বন্ধ' : '🔊 Sound';
muteLabel();
$('mute').onclick = () => {
  $('mute').blur();
  muted = !muted; muteLabel();
  try { localStorage.setItem('snakeMuted', muted ? '1' : '0'); } catch (e) {}
  if (!muted) { unlock(); SFX.eat(); }
};
function big(on) {                      // page-এর ভেতরের বড় mode
  document.body.classList.toggle('big', on);
  $('full').textContent = on ? '✕ ছোট করুন' : '⛶ Full screen';
  resize(); scrollTo(0, 0);
}
$('full').onclick = () => {
  $('full').blur();
  const el = document.documentElement;
  if (document.fullscreenElement) return document.exitFullscreen();
  if (document.body.classList.contains('big')) return big(false);
  const phone = matchMedia('(hover:none) and (pointer:coarse)').matches;
  if (!phone && el.requestFullscreen) el.requestFullscreen().catch(() => big(true));
  else big(true);
};
document.addEventListener('fullscreenchange', resize);

let touch = null;
$('screen').addEventListener('pointerdown', e => touch = [e.clientX, e.clientY]);
$('screen').addEventListener('pointermove', e => {
  if (!touch) return;
  const dx = e.clientX - touch[0], dy = e.clientY - touch[1];
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
  turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  touch = null;                        // এক touch-এ একবারই ঘোরে
});
// শুধু tap করলে: পাশাপাশি চললে উপর/নিচ অর্ধেক, উপর-নিচে চললে বাম/ডান অর্ধেক
addEventListener('pointerup', e => {
  if (!touch) return;
  touch = null;
  const r = $('screen').getBoundingClientRect(), d = queue.length ? queue[queue.length-1] : dir;
  turn(d[0] ? (e.clientY < r.top + r.height / 2 ? 'up' : 'down')
            : (e.clientX < r.left + r.width / 2 ? 'left' : 'right'));
});
addEventListener('pointercancel', () => touch = null);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

reset();
resize();
requestAnimationFrame(animate);
if (!renderer) { show('3D চলছে না', 'এই browser-এ WebGL বন্ধ আছে', 'আবার চেষ্টা'); $('start').onclick = () => location.reload(); $('pause').disabled = true; }
