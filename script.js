// ===== แก้ข้อความของเราตรงนี้ =====
const CONFIG = {
  photo: "photo.jpg",
  caption: "คนโปรดของเค้า ♡",
  letter: [                       // แต่ละก้อนคือ 1 ย่อหน้า
    ["<b>ถึงพี่พลอย,</b>", "ครบ 1 เดือนแล้วนะ 💕"],
    ["หนึ่งเดือนอาจฟังดูไม่นาน", "แต่เป็นเดือนที่เค้ายิ้มบ่อยมาก", "เพราะมีเธออยู่ในทุก ๆ วัน"],
    ["ขอบคุณที่รับคอยฟัง อยู่ด้วยกันเสมอ", "เดือนต่อ ๆ ไปก็ขอเป็นคนข้าง ๆ เธอ", "แบบนี้ต่อไปเรื่อย ๆ นะ"],
    ["ร้ากเธอนะ", "จากไนซ์ ♡"]
  ]
};

const $ = id => document.getElementById(id);
const calm = false;   // เปลี่ยนเป็น true ถ้าอยากปิดอนิเมชั่น

// ย่อ/ขยายเวที 16:9 ให้พอดีจอ
// จอแนวตั้ง (มือถือ) ใช้เวที 750x1334 และจัดวางใหม่ด้วย class "portrait"
function fit() {
  const tall = innerHeight > innerWidth;
  document.body.classList.toggle('portrait', tall);
  $('stage').style.scale = tall ? Math.min(innerWidth / 750, innerHeight / 1334) : Math.min(innerWidth / 1600, innerHeight / 900);
}

// พื้นหลัง: กลีบกุหลาบร่วง และหัวใจลอยขึ้น
const ctx = $('sky').getContext('2d');
let bits = [];
function resize() {
  fit();
  $('sky').width = innerWidth; $('sky').height = innerHeight;
  bits = Array.from({ length: innerWidth < 700 ? 24 : 48 }, (_, i) => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    size: 8 + Math.random() * 11, speed: .35 + Math.random() * .6,
    phase: Math.random() * 6, petal: i % 3 > 0,
    color: ['#d6456699', '#f08aa099', '#b92b4588'][i % 3]
  }));
}
function draw(t) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const b of bits) {
    if (!calm) b.y += b.petal ? b.speed : -b.speed * .7;
    if (b.y > innerHeight + 30) b.y = -30;
    if (b.y < -30) b.y = innerHeight + 30;
    const s = b.size;
    ctx.save();
    ctx.translate(b.x + Math.sin(t / 1300 + b.phase) * 34, b.y);
    ctx.fillStyle = b.color;
    if (b.petal) {                       // กลีบกุหลาบ หมุนและพลิกไปมา
      ctx.rotate(t / 1500 + b.phase);
      ctx.scale(1, .4 + .6 * Math.abs(Math.sin(t / 700 + b.phase)));
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.3, s * .2, -s * .8, -s, 0, -s * .55);
      ctx.bezierCurveTo(s * .8, -s, s * 1.3, s * .2, 0, s);
      ctx.fill();
    } else {
      ctx.font = s * 1.6 + 'px serif';
      ctx.fillText('♥\uFE0E', 0, 0);
    }
    ctx.restore();
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', resize); resize(); requestAnimationFrame(draw);

// ใส่ข้อความ
$('caption').textContent = CONFIG.caption;
$('letter').innerHTML = CONFIG.letter
  .map(p => '<p>' + p.map(line => `<span>${line}</span>`).join('') + '</p>').join('');

const img = new Image();
img.alt = 'รูปของเรา';
img.onload = () => $('photo').replaceChildren(img);
img.src = CONFIG.photo;

// เครื่องเล่น YouTube ใช้ได้เมื่อเปิดผ่าน Live Server
function loadPlayer() {
  const local = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  $('player').innerHTML = local
    ? '<iframe src="https://www.youtube.com/embed/jKYvCcx3lxo?autoplay=1&playsinline=1" title="วันครบรอบ - ฐา ขนิษ" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="alt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=jKYvCcx3lxo">เปิดใน YouTube</a>'
    : '<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=jKYvCcx3lxo">▶ ฟังบน YouTube</a>';
}

// มือถือไม่ยอมให้เพลงเล่นเอง จึงบอกให้แตะปุ่มเล่น
function playHint() {
  if (matchMedia('(pointer: coarse)').matches && $('player').querySelector('iframe'))
    $('player').insertAdjacentHTML('afterbegin', '<p class="playhint">แตะ ▶ เพื่อฟังเพลงของเรา</p>');
}

function show(n) {
  document.querySelectorAll('.scene').forEach(s => s.classList.toggle('on', s.id === 's' + n));
  if (n === 3 && !$('player').children.length) { loadPlayer(); playHint(); }
  if (n < 3) $('player').innerHTML = '';   // หยุดเพลงเมื่อออกจากหน้า
}

function writeLetter() {
  const lines = document.querySelectorAll('#letter span');
  lines.forEach((el, i) => setTimeout(() => el.classList.add('show'), 2000 + i * 950));
  setTimeout(() => $('next').classList.add('show'), 2600 + lines.length * 950);
}

function burst(x, y, count) {
  if (calm) return;
  for (let i = 0; i < count; i++) {
    const h = document.createElement('i');
    h.className = 'fx';
    h.textContent = i % 3 ? '♥\uFE0E' : '✦';
    h.style.cssText = `left:${x}px;top:${y}px;font-size:${14 + Math.random() * 30}px`;
    document.body.append(h);
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 280;
    h.animate([
      { transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 120}px) rotate(${Math.random() * 300 - 150}deg)`, opacity: 0 }
    ], { duration: 1200 + Math.random() * 1000, easing: 'cubic-bezier(.15,.8,.3,1)' }).onfinish = () => h.remove();
  }
}
addEventListener('click', e => burst(e.clientX, e.clientY, e.target.closest('#next, #yes') ? 60 : 7));

let opened = false;
$('env').onclick = () => {
  if (opened) return;
  opened = true;
  openLetter();
};
$('next').onclick = () => show(3);
$('back').onclick = () => show(2);

// ===== เปิดซองและคลี่จดหมาย (ต่อเนื่องเป็นช็อตเดียว) =====
const SLOW = 1.5;   // ความช้าของการเปิดจดหมาย: 1 = ปกติ, 2 = ช้าลงครึ่งหนึ่ง
const wait = ms => new Promise(done => setTimeout(done, ms * SLOW));
const smooth = 'cubic-bezier(.65,0,.25,1)';
const play = (el, frames, options) => el.animate(frames, { fill: 'forwards', easing: smooth, ...options,
  duration: options.duration * SLOW, delay: (options.delay || 0) * SLOW }).finished;

function breakSeal() {
  // ตราครั่งหลุดออกจากซองอย่างนุ่มนวล แล้วจางหายไป
  const seal = document.createElement('span');
  seal.className = 'half';
  $('env').append(seal);
  play(seal, [
    { transform: 'none', opacity: 1 },
    { transform: 'translateY(-10px) scale(1.12)', opacity: 1, offset: .35 },
    { transform: 'translateY(46px) scale(.9) rotate(14deg)', opacity: 0 }
  ], { duration: 800, easing: 'ease-in-out' });
}

async function openLetter() {
  if (calm) { show(2); writeLetter(); return; }
  const env = $('env'), inside = env.querySelector('.letter-peek');
  $('s1').classList.add('opening');

  // 1) ตราครั่งแตก แล้วฝาซองเปิด
  breakSeal();
  env.classList.add('open');
  await wait(1150);

  // 2) จดหมายเลื่อนขึ้นจากในซอง
  await play(inside, [{ transform: 'translateY(175px)' }, { transform: 'translateY(-200px)', offset: .88 }, { transform: 'translateY(-190px)' }], { duration: 2000 });

  // 3) สลับเป็นแผ่นจดหมายตัวจริงที่ตำแหน่งเดิมพอดี
  const fold = document.createElement('div');
  fold.className = 'fold';
  const face = '<i></i><i class="back"></i>';
  fold.innerHTML = `<div class="packet"><div class="panel mid">${face}</div><div class="panel down">${face}</div><div class="panel up">${face}</div></div>`;
  const packet = fold.firstChild;
  const up = fold.querySelector('.up'), down = fold.querySelector('.down');
  const closedUp = 'translateZ(4px) rotateX(-179.9deg)', closedDown = 'translateZ(2px) rotateX(179.9deg)';
  up.style.transform = closedUp;
  down.style.transform = closedDown;
  // ในซอง: กึ่งกลางอยู่ที่ y = 280 + 40 + 56.5 - 190 = 186.5 ส่วนกระดาษเต็มกึ่งกลางอยู่ที่ 450
  $('stage').append(fold);
  const dy = env.offsetTop + 40 + 56.5 - 190 - (fold.offsetTop + fold.offsetHeight / 2);
  const start = `translateY(${dy}px) scale(${600 / fold.offsetWidth}, ${113 / (fold.offsetHeight * .334)})`;
  packet.style.transform = start;
  // หน้ากระดาษตอนคลี่: ก็อปหน้าจดหมายจริงมาแบบไม่มีตัวอักษร แล้วแบ่งเป็น 3 ท่อน
  const sheet = document.querySelector('#s2 .paper').cloneNode(true);
  sheet.querySelector('#next').remove();
  sheet.querySelector('#letter').textContent = '';
  fold.querySelectorAll('.panel i:not(.back)').forEach(face => face.append(sheet.cloneNode(true)));
  inside.style.visibility = 'hidden';

  // 4) ซองร่วงลงไป จดหมายลอยเข้ามาใกล้
  play(env, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(520px) rotate(6deg)', opacity: 0 }], { duration: 1000, easing: 'cubic-bezier(.5,0,.8,.4)' });
  await play(packet, [
    { transform: start },
    { transform: 'translateY(-40px) scale(1.03) rotate(-1.5deg)', offset: .8 },
    { transform: 'none' }
  ], { duration: 1300, delay: 200 });

  // 5) คลี่ทบบน แล้วทบล่าง พร้อมแสงเงาและเด้งเล็กน้อยเหมือนกระดาษ
  const unfold = (panel, from, over, delay) => {
    // แสงเงาใส่ที่หน้ากระดาษ (ถ้าใส่ filter ที่ตัวแผ่นจะเสียความเป็น 3 มิติ)
    panel.querySelectorAll('i').forEach(face => play(face,
      [{ filter: 'brightness(1)' }, { filter: 'brightness(.9)', offset: .45 }, { filter: 'brightness(1)' }], { duration: 1300, delay }));
    return play(panel, [
      { transform: from },
      { transform: `translateZ(0) rotateX(${over}deg)`, offset: .84 },
      { transform: 'translateZ(0) rotateX(0deg)' }
    ], { duration: 1300, delay });
  };
  // เอาเงาของแผ่นกลางออกก่อนแผ่นล่างคลี่ ไม่ให้เป็นแถบดำพาดบนกระดาษ
  play(fold.querySelector('.mid'), [{ boxShadow: '0 30px 60px #22305e38' }, { boxShadow: '0 30px 60px #22305e00' }], { duration: 500, delay: 500 });
  await Promise.all([unfold(up, closedUp, 7, 0), unfold(down, closedDown, -7, 800)]);

  // 6) จดหมายจริงปรากฏแทนที่โดยไม่กระพริบ
  $('s2').classList.add('instant');
  show(2);
  burst(innerWidth / 2, innerHeight / 2, 30);
  await play(fold, [{ opacity: 1 }, { opacity: 0 }], { duration: 600 });
  fold.remove();
  $('s2').classList.remove('instant');
  writeLetter();
}

// ===== วัตถุขยับได้ =====
function addThing(cls, icon) {
  const el = document.createElement('div');
  el.className = 'thing ' + cls;
  el.textContent = icon;
  document.body.append(el);
  return el;
}

// 1) ลูกโป่งลอยขึ้นลง (ขยับด้วย CSS ในไฟล์ style.css)
addThing('balloon b1', '🎈');
addThing('balloon b2', '🎈');

// 2) เครื่องบินบินข้ามจอ แล้วทิ้งหัวใจไว้ข้างหลัง
const plane = addThing('plane', '✈️');
let lastHeart = 0;
function fly(t) {
  const x = (t / 6) % (innerWidth + 300) - 150;       // เลข 6 = ความช้า ยิ่งมากยิ่งช้า
  const y = innerHeight * .14 + Math.sin(t / 500) * 40; // 40 = ความสูงของคลื่น
  plane.style.translate = `${x}px ${y}px`;
  if (!calm && t - lastHeart > 220) {
    lastHeart = t;
    const h = addThing('trail', '♥\uFE0E');
    h.style.translate = `${x}px ${y + 14}px`;
    setTimeout(() => h.remove(), 1500);
  }
  if (!calm) requestAnimationFrame(fly);
}
requestAnimationFrame(fly);

// 3) ตุ๊กตาหมี ใช้เมาส์ลากไปวางตรงไหนก็ได้
const bear = addThing('bear', '🧸');
bear.onpointerdown = e => bear.setPointerCapture(e.pointerId);
bear.onpointermove = e => {
  if (!bear.hasPointerCapture(e.pointerId)) return;
  bear.style.left = e.clientX - bear.offsetWidth / 2 + 'px';
  bear.style.top = e.clientY - bear.offsetHeight / 2 + 'px';
};

// สายไฟประดับ
const lights = document.createElement('div');
lights.className = 'lights';
lights.innerHTML = '<i></i>'.repeat(26);
document.body.append(lights);

// ===== ตัวนับเวลาที่คบกัน =====
const START = new Date(2026, 10, 24);   // 24/11/2026 (เดือนเริ่มนับจาก 0 ดังนั้น 10 = พฤศจิกายน)
function tick() {
  const sec = Math.max(0, Math.floor((Date.now() - START) / 1000));
  $('days').textContent = Math.floor(sec / 86400);
  $('hours').textContent = Math.floor(sec / 3600) % 24;
  $('mins').textContent = Math.floor(sec / 60) % 60;
  $('secs').textContent = sec % 60;
}
tick();
setInterval(tick, 1000);

// ===== หน้าคำถาม: ปุ่ม "ไม่" วิ่งหนี ส่วนปุ่ม "ต่อ" โตขึ้น =====
$('more').onclick = () => show(4);
$('back4').onclick = () => show(3);
let escapes = 0;
const MAX = 8;          // หนีครบกี่รอบ ปุ่ม "ไม่" จะหายไป
function runAway(e) {
  e.preventDefault();
  if (escapes >= MAX) return;
  escapes++;
  $('yes').style.scale = 1 + escapes * .07;     // ปุ่ม "ต่อ" โตขึ้นทีละนิด รอบที่ 8 โตสุด
  if (escapes === MAX) {
    $('no').style.display = 'none';
    $('yes').style.left = $('stage').offsetWidth / 2 - 125 + 'px';   // ย้ายมาอยู่กลางจอ
    return;
  }
  const spots = document.body.classList.contains('portrait')
    ? [[460, 1130], [40, 1130], [250, 1190], [470, 1060], [30, 1200], [300, 1100], [460, 1200]]
    : [[1200, 650], [60, 760], [1300, 520], [60, 540], [1250, 770], [90, 650], [1300, 620]];
  const [x, y] = spots[(escapes - 1) % spots.length];
  $('no').style.left = x + 'px';
  $('no').style.top = y + 'px';
}
$('no').onpointerenter = runAway;
$('no').onpointerdown = runAway;
$('no').onclick = runAway;
$('yes').onclick = () => {
  $('s4').classList.add('done');
  $('ask').innerHTML = 'เย้! ♥<br>เจอกันเดือนที่ 2 นะ รักที่สุดเลย';
  for (let i = 1; i <= 6; i++) {
    setTimeout(() => burst(Math.random() * innerWidth, Math.random() * innerHeight * .8, 45), i * 350);
  }
};

// ===== หน้าใส่รหัส =====
const PASSCODE = '241126';   // เปลี่ยนรหัสตรงนี้ (ตัวเลข 6 หลัก)
let typed = '', locked = true;
function press(k) {
  if (!locked || typed.length >= PASSCODE.length && k !== 'del') return;
  typed = k === 'del' ? typed.slice(0, -1) : typed + k;
  document.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('fill', i < typed.length));
  if (typed.length < PASSCODE.length) return;
  if (typed === PASSCODE) {
    locked = false;
    burst(innerWidth / 2, innerHeight / 2, 50);
    setTimeout(mailArrives, 700);
  } else {
    $('lock').classList.add('wrong');
    $('msg').textContent = 'ยังไม่ใช่น้า ลองใหม่อีกที 🥺';
    setTimeout(() => {
      $('lock').classList.remove('wrong');
      typed = '';
      document.querySelectorAll('.dots i').forEach(d => d.classList.remove('fill'));
    }, 600);
  }
}
document.querySelectorAll('.keys button').forEach(b => b.onclick = () => press(b.dataset.k));
// พิมพ์จากคีย์บอร์ดได้ด้วย (ใช้ได้แม้เปิดแป้นภาษาไทย)
addEventListener('keydown', e => {
  const digit = e.code.match(/^(?:Digit|Numpad)(\d)$/);
  if (digit) press(digit[1]);
  else if (e.key === 'Backspace') press('del');
});

// ===== ฉากจดหมายเข้า =====
function ding() {                       // เสียงแจ้งเตือน สร้างเองไม่ต้องใช้ไฟล์
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    [[880, 0], [1319, .16]].forEach(([freq, at]) => {
      const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime + at;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(.001, t);
      gain.gain.exponentialRampToValueAtTime(.25, t + .02);
      gain.gain.exponentialRampToValueAtTime(.001, t + .7);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + .75);
    });
  } catch (err) { /* เบราว์เซอร์ไม่ให้เล่นเสียง ก็ข้ามไป */ }
}
function mailArrives() {
  show('mail');
  setTimeout(ding, 2100);
}
let mailOpened = false;
async function openMail() {
  if (mailOpened) return;
  mailOpened = true;
  const mail = document.querySelector('.mail'), env = $('env');
  const now = getComputedStyle(mail);
  const from = { translate: now.translate, rotate: now.rotate };
  mail.classList.add('go');

  // ข้อความแจ้งเตือนค่อย ๆ จางออก
  for (const el of document.querySelectorAll('#smail .notice, #smail .tap, #smail .badge')) {
    el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: 450, fill: 'forwards' });
  }
  // ซองเล็กขยายไปทับตำแหน่งซองจริงพอดี
  await play(mail, [
    { ...from, transform: 'none', filter: 'drop-shadow(0 26px 24px #9c2f4a55)' },
    { translate: '0 0', rotate: '0deg', transform: 'translateY(54.5px) scale(1.7877)', filter: 'drop-shadow(0 19px 14.5px #22305e30)' }
  ], { duration: 1100 });

  // สลับเป็นซองจริงในเฟรมเดียว แล้วค่อยให้หัวใจกับข้อความปรากฏ
  env.classList.add('arrived');
  opened = true;                      // ไม่ต้องแตะซ้ำ เปิดซองต่อเลย
  for (const el of document.querySelectorAll('#s1 .title, #s1 .hint')) el.style.display = 'none';
  $('smail').classList.add('instant');
  $('s1').classList.add('instant');
  show(1);
  openLetter();                       // ขยายเสร็จเปิดซองเลย ไม่ค้าง
  await wait(250);
  $('s1').classList.remove('instant');
}
document.querySelector('.notice').onclick = openMail;
document.querySelector('.mail').onclick = openMail;
