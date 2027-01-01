// When the game can be played, put its link here. The "Not out yet" part turns into a button by itself.
const OUT = { link: '', button: 'Play it', heading: 'The door\'s open', says: 'You can play it now.' };

{
const $ = id => document.getElementById(id), root = document.documentElement, on = (c, v) => root.classList.toggle(c, v);
if (OUT.link) { $('outhead').textContent = OUT.heading; $('outsay').textContent = OUT.says; $('out').textContent = OUT.button; $('out').href = OUT.link; $('play').textContent = OUT.button; $('play').href = OUT.link; $('play').hidden = false; }

// ---------- sound, made here, with no files. You on the left, her on the right through a wall ----------
const A = {
  c: null, muted: false,
  start() { if (this.c) { if (this.c.state === 'suspended') this.c.resume().catch(() => 0); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { const c = this.c = new C(), out = this.out = c.createGain(); out.gain.value = this.muted ? 0 : .8; out.connect(c.destination);
      const pan = (v, to) => { if (!c.createStereoPanner) return to; const p = c.createStereoPanner(); p.pan.value = v; p.connect(to); return p; };
      this.you = pan(-.3, out); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(pan(.6, out)); this.her = f;
      const b = this.hiss = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.c = null; } },
  tone(who, f, to, v, d, t = 0, type = 'sine') { if (!this.c) return; const c = this.c, at = c.currentTime + t, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(to, at + d); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .005); g.gain.exponentialRampToValueAtTime(.0004, at + d); o.connect(g); g.connect(this[who]); o.start(at); o.stop(at + d + .05); },
  noise(who, f, v, d, t = 0, slow = .003) { if (!this.c) return; const c = this.c, at = c.currentTime + t, s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.hiss; s.loop = true; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .8; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + slow); g.gain.setValueAtTime(v, at + Math.max(slow, d - .25)); g.gain.exponentialRampToValueAtTime(.0004, at + d); s.connect(q); q.connect(g); g.connect(this[who]); s.start(at, Math.random()); s.stop(at + d + .05); return () => { try { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, c.currentTime, .05); } catch { /* already over */ } }; },
  knock(who = 'you', t = 0) { const h = who === 'her', p = .96 + Math.random() * .1, v = h ? .75 : .6; this.tone(who, 176 * p, 118 * p, v, .13, t); this.tone(who, 318 * p, 250 * p, v * .6, .07, t); this.tone(who, 540 * p, 420 * p, v * .35, .04, t); this.noise(who, h ? 700 : 1700, v * .5, .03, t); },
  click(who) { this.noise(who, 2400, .5, .03); this.tone(who, 900, 300, .25, .03); this.noise(who, 1900, .3, .03, .045); },
  tune() { if (!this.c) return; const g = this.song = this.c.createGain(); g.connect(this.her); let t = 0; for (const [m, b] of [[76, 2], [79, 1], [74, 2], [79, 1], [72, 2], [76, 1], [67, 3]]) { const f = 440 * 2 ** ((m - 69) / 12); this.tone('song', f, f, .42, b * .5, t, 'triangle'); this.tone('song', f * 2, f * 2, .12, b * .3, t); t += b * .3; } return () => g.gain.setTargetAtTime(0, this.c.currentTime, .05); },
};

// ---------- the language. She only ever knows what you've agreed on ----------
const spell = g => { if (!g.length) return '1'; if (g.length === 1) return '2'; const lo = Math.min(...g), hi = Math.max(...g); if (hi / Math.max(lo, .03) > 1.65 && hi - lo > .07) { const mid = Math.sqrt(lo * hi); return g.map(x => x > mid ? 'L' : 'S').join(''); } return 'S'.repeat(g.length); };
const dots = k => '●' + [...k].map(c => c === 'L' ? '\u2002●' : '●').join('');
const inWords = k => k.length + 1 + ' knocks, ' + ([...k].every(c => c === 'S') ? 'evenly' : [...k].map(c => c === 'L' ? 'long gap' : 'short gap').join(', '));
const THINGS = {
  tap: { name: 'hot tap', ask: 'That\'s the hot tap, running. Is that what you meant?', yes: 'Then that\'s the word for the hot tap. You did say yes.', now: 'Hot tap. She\'s very good at this one.' },
  note: { name: 'piano', ask: 'That\'s her half of the piano. Is that what you meant?', yes: 'Piano it is. You\'ll be hearing that again.', now: 'Her half of the waltz. It sounds as if there\'s something missing.' },
  light: { name: 'lamp', ask: 'That\'s your lamp. Is that what you meant?', yes: 'That\'s a word now. You made it up, and she knows it.' },
};
let words = []; try { words = JSON.parse(localStorage.getItem('party-wall-page') || '[]').filter(w => Array.isArray(w) && /^[SL]{2,9}$/.test(w[0]) && THINGS[w[1]]).slice(0, 3); } catch { /* nothing kept here */ }
const save = () => { try { localStorage.setItem('party-wall-page', JSON.stringify(words)); } catch { /* she'll forget, this once */ } };

// ---------- the house ----------
let lamp = true, herLamp = true, asking = null, timers = [], stopIt = null, overTimer = 0, flipTimer = 0, awayTimer = 0, told = false;
const later = (ms, f) => timers.push(setTimeout(f, ms)), hush = () => { timers.forEach(clearTimeout); timers = []; };
const say = t => { $('say').textContent = t; peek(); };
const setLamp = v => { if (v !== lamp) A.click('her'); lamp = v; on('dark', !v); };
const stop = () => { clearTimeout(overTimer); if (stopIt) stopIt(); stopIt = null; on('running', false); on('playing', false); };
function act(thing) {
  stop(); if (thing === 'light') return setLamp(!lamp);
  on(thing === 'tap' ? 'running' : 'playing', true); stopIt = thing === 'tap' ? A.noise('her', 1100, .5, 3.4, 0, .3) : A.tune(); overTimer = setTimeout(stop, 3600);
}
const ask = v => { asking = v; if (!v && $('ask').contains(document.activeElement)) $('wall').focus({ preventScroll: true }); $('ask').hidden = !v; };
/** nobody answered, or something else came up: she puts back whatever she was trying */
function drop() { if (asking && asking.left[0] === 'light') setLamp(!lamp); ask(null); stop(); }
function guess(k, left) {
  if (!left.length) { ask(null); on('kind', false); say('She\'s out of ideas. Knock again and she\'ll have another go.'); return; }
  ask(null); later(900, () => { act(left[0]); ask({ k, left }); say(THINGS[left[0]].ask + (told ? '' : ' One knock for no, two for yes.')); told = true; });
}
function answer(yes) {
  const { k, left } = asking, thing = left[0]; hush();
  if (!yes) { if (thing === 'light') setLamp(!lamp); stop(); say('Not that, then. She\'s thinking.'); return guess(k, left.slice(1)); }
  ask(null); words = words.filter(w => w[0] !== k && w[1] !== thing); words.push([k, thing]); save(); book(); on('kind', true); A.knock('her', .25); A.knock('her', .45); say(THINGS[thing].yes + (thing !== 'tap' || words.some(w => w[1] === 'light') ? '' : ' The lamp will need another one.'));
}
/** what you've just knocked, after she's sure you've finished */
function heard(k) {
  hush();
  if (k === '1') return asking ? answer(false) : say('One knock is no. Nobody had asked you anything.');
  if (k === '2') return asking ? answer(true) : say('Two knocks is yes. Yes to what, she\'d like to know. A word is three or more.');
  if (k.length > 9) return say('That\'s not a word, that\'s a drum solo. Three or four will do.');
  const w = words.find(w => w[0] === k);
  if (asking) { if (asking.k === k) return answer(false); drop(); }
  if (w) { act(w[1]); return say(w[1] !== 'light' ? THINGS[w[1]].now : lamp ? 'Light. She\'s quick, now you\'ve asked properly.' : 'Same word turns it off. You both agreed to that.'); }
  say('She\'s heard you. She has no idea what you want.');
  const spare = ['tap', 'note', 'light'].filter(t => !words.some(w => w[1] === t)); guess(k, spare.length ? spare : ['light', 'tap', 'note']);
}

// ---------- knocking ----------
let gaps = [], last = 0, done = 0, fading = 0;
function knock() {
  A.start(); A.knock(); hush(); const now = performance.now() / 1000; clearTimeout(done); clearTimeout(fading);
  if (!last) { gaps = []; $('dots').replaceChildren(); } else gaps.push(now - last); last = now;
  const d = document.createElement('i'); if (gaps.length) d.style.setProperty('--g', Math.min(44, 3 + gaps[gaps.length - 1] * 42) + 'px'); if (gaps.length < 14) $('dots').append(d);
  const w = $('wall'); w.classList.remove('hit'); void w.offsetWidth; w.classList.add('hit'); peek();
  // she waits for a slow knocker: one knock could be the start of anything
  const slow = Math.max(...gaps, 0), wait = gaps.length ? Math.min(1.6, Math.max(.85, slow * (slow > Math.min(...gaps) * 1.7 ? 1.6 : 2.4))) : 1.25;
  done = setTimeout(() => { const k = spell(gaps.slice(0, 20)); last = 0; fading = setTimeout(() => $('dots').replaceChildren(), 4000); heard(k); }, wait * 1000);
}
/** the buttons knock for you, in case your hands are full */
function knockFor(k) { A.start(); hush(); clearTimeout(done); last = 0; $('dots').replaceChildren(); let t = 0; const gs = k === '1' ? [] : k === '2' ? [.19] : [...k].map(c => c === 'L' ? .46 : .18); [0, ...gs].forEach(g => { t += g; A.knock('you', t); }); done = setTimeout(() => heard(k), t * 1000 + 350); }
function book() { $('book').hidden = !words.length; $('words').replaceChildren(...words.map(([k, t]) => { const b = document.createElement('button'), i = document.createElement('i'); b.type = 'button'; b.setAttribute('aria-label', `Knock the word for ${THINGS[t].name}: ${inWords(k)}`); i.className = 'k'; i.textContent = dots(k); if (k.length > 4) i.style.fontSize = 6.4 / (k.length + [...k].filter(c => c === 'L').length * .7 + 1) + 'em'; i.setAttribute('aria-hidden', 'true'); b.append(THINGS[t].name, i); b.onclick = () => knockFor(k); return b; })); }

let mouse = false;                                              // a mouse knocks as it goes down. A finger might be scrolling, so that one waits for the tap
const isWall = e => { if (e.target.closest('.bricks, .knock')) return true; const s = e.target.closest('.row>.you, .row>.her'); if (!s || e.target !== s || innerWidth > 700) return false; const r = s.getBoundingClientRect(); return s.classList.contains('you') ? e.clientX > r.right - 32 : e.clientX < r.left + 32; };
document.addEventListener('pointerdown', e => { mouse = e.pointerType === 'mouse' && e.button === 0 && isWall(e); if (mouse) knock(); });
document.addEventListener('click', e => { if (!isWall(e)) return; if (mouse && e.detail) { mouse = false; return; } knock(); });
$('wall').addEventListener('keydown', e => { if (e.repeat) e.preventDefault(); });

$('switch').onclick = () => {
  A.start(); hush(); clearTimeout(flipTimer); A.click('you'); herLamp = !herLamp; on('herdark', !herLamp); on('flip', !herLamp); if (asking) drop();
  if (!lamp) return say('That\'s still her lamp. For yours you\'ll have to knock. Three or more, any rhythm.');
  say('That\'s her lamp. Your switch does hers.');
  flipTimer = setTimeout(() => { if (!lamp || asking) return; setLamp(false); on('kind', false); say(words.some(w => w[1] === 'light') ? 'And hers does yours. You know the word for that.' : 'And hers does yours. Knock on the wall: three or more, any rhythm.'); }, 2400);
};
$('forget').onclick = () => { hush(); clearTimeout(done); clearTimeout(flipTimer); last = 0; $('dots').replaceChildren(); drop(); words = []; save(); book(); told = false; on('kind', false); say('She\'s never heard of any of it.'); $('wall').focus({ preventScroll: true }); };
$('no').onclick = () => knockFor('1'); $('yes').onclick = () => knockFor('2');
$('mute').onclick = () => { A.muted = !A.muted; $('mute').textContent = A.muted ? 'Sound: off' : 'Sound: on'; A.start(); if (A.out) A.out.gain.value = A.muted ? 0 : .8; };

// further down the page, the line along the bottom only comes up when something's going on
const bar = $('bar'); function away() { if (bar.classList.contains('away') && asking) drop(); bar.classList.remove('show'); } function peek() { bar.classList.add('show'); clearTimeout(awayTimer); awayTimer = setTimeout(away, asking ? 15000 : 6000); }
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) bar.classList.remove('show'); bar.classList.toggle('away', !e.isIntersecting); }); io.observe(document.querySelector('.hero')); }

// ---------- the films ----------
const FILMS = { 'lights-out': ['Lights out', 'Filmed in the game. You turn hers off. She turns yours off. It goes on like this.'], trailer: ['The trailer', 'The same house, for a whole minute. It doesn\'t get any quieter.'] };
document.querySelectorAll('[data-film]').forEach(b => b.onclick = () => { const n = b.dataset.film, v = $('film'); document.querySelectorAll('[data-film]').forEach(o => o.setAttribute('aria-pressed', o === b)); $('h-film').textContent = FILMS[n][0]; $('filmsay').textContent = FILMS[n][1]; v.poster = `img/${n}.webp`; v.src = `img/${n}.mp4`; v.play().catch(() => 0); });

$('film').addEventListener('play', away);

book(); if (words.some(w => w[1] === 'light')) $('say').textContent = 'She still knows your word for the lamp. Try the switch.';
}
