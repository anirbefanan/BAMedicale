// Timed ice-breaker quiz client. Holds no questions and no key: both arrive from the server at start().
const root = document.querySelector('[data-timed-quiz]');
const $ = (s, r = root) => r.querySelector(s);
const screens = [...root.querySelectorAll('[data-screen]')];
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const MIN_SERVER_ELAPSED_MS = 16000; // the server rejects finishes under 15 s, so a very fast player waits here instead
const LETTERS = ['A', 'B', 'C', 'D'];
const SHAPES = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 22 12 12 22 2 12z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>'
];
const TAGLINES = [
  'Warm-up round done. Every expert started here.',
  'A good start. The seminar slides will fill in the rest.',
  'Getting there. Your clinical instincts are warming up.',
  'Solid work. More than half the deck is yours.',
  'Sharp. One card away from a perfect deck.',
  'A perfect deck. Cetuximab holds no surprises for you today.'
];
const MESSAGES = {
  not_open: 'The quiz has not opened yet. Please come back when the webinar starts.',
  closed: 'This quiz seminar is closed.',
  already_completed: 'This email has already taken the quiz. Each email can play once.',
  invalid: 'That could not be verified. Please check your email and nickname and try again.',
  unavailable: 'The quiz service is not available right now. Please try again in a moment.',
  soon: 'The quiz opens soon. Please check back during the webinar.'
};

let endpoint = '', session = null, answers = [], current = 0, secondsPer = Number(root.dataset.secondsPerQuestion) || 20;
let timerFrame = 0, questionDeadline = 0, locked = false, finishing = false, startedAtPerf = 0, retryReady = false;

function show(name) {
  screens.forEach((el) => { el.hidden = el.dataset.screen !== name; });
  root.dataset.state = name;
  document.body.classList.toggle('qt-playing', name === 'play');
  document.activeElement?.blur(); // closes the phone keyboard
  window.scrollTo(0, 0);
  const focusTarget = $(`[data-screen="${name}"] [data-focus]`);
  if (focusTarget) focusTarget.focus({ preventScroll: true });
}
function notice(status) { $('[data-notice-text]').textContent = MESSAGES[status] || MESSAGES.unavailable; show('notice'); }

async function call(body) {
  const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), cache: 'no-store' });
  if (!response.ok) throw new Error('http');
  return response.json();
}

async function loadConfig() {
  try {
    const response = await fetch('/quiz/timed/config.json', { cache: 'no-store' });
    endpoint = (await response.json()).endpoint || '';
  } catch { endpoint = ''; }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)) { endpoint = ''; }
  if (!endpoint || /PLACEHOLDER/.test(endpoint)) { endpoint = ''; $('[data-join-form]').hidden = true; $('[data-join-status]').textContent = MESSAGES.soon; }
}

// Mouse or finger position tilts the deck and moves the light on the front card.
const deckEl = $('[data-deck]');
function tilt(x, y) {
  if (reduce()) return;
  const box = deckEl.getBoundingClientRect();
  if (!box.width) return;
  const px = Math.max(0, Math.min(1, (x - box.left) / box.width)), py = Math.max(0, Math.min(1, (y - box.top) / box.height));
  deckEl.style.setProperty('--qt-rx', `${(0.5 - py) * 5}deg`);
  deckEl.style.setProperty('--qt-ry', `${(px - 0.5) * 7}deg`);
  deckEl.style.setProperty('--qt-gx', `${px * 100}%`);
  deckEl.style.setProperty('--qt-gy', `${py * 100}%`);
}
const level = () => { deckEl.style.removeProperty('--qt-rx'); deckEl.style.removeProperty('--qt-ry'); };
root.addEventListener('pointermove', (e) => tilt(e.clientX, e.clientY), { passive: true });
root.addEventListener('pointerleave', level);
root.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') level(); });

// ---- join, countdown ------------------------------------------------------
$('[data-join-form]').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity() || form.dataset.busy) return;
  form.dataset.busy = '1';
  const button = $('button[type="submit"]', form);
  button.disabled = true;
  $('[data-join-status]').textContent = 'Checking…';
  try {
    const result = await call({ action: 'start', email: form.elements.email.value, nickname: form.elements.nickname.value });
    if (result.status === 'closed') { showClosed(); return; }
    if (result.status !== 'ok') { notice(result.status); button.disabled = false; return; }
    session = result;
    secondsPer = Number(result.secondsPerQuestion) || secondsPer;
    answers = Array(result.questions.length).fill(null);
    $('[data-test-banner]', document).hidden = !result.testMode;
    countdown();
  } catch {
    $('[data-join-status]').textContent = MESSAGES.unavailable;
    button.disabled = false;
  } finally { delete form.dataset.busy; }
});
$('[data-notice-back]').addEventListener('click', () => { $('[data-join-form] button[type="submit"]').disabled = false; $('[data-join-status]').textContent = ''; show('join'); });

function countdown() {
  show('ready');
  const digit = $('[data-ready-digit]');
  const begin = performance.now();
  let last = -1;
  const step = (now) => {
    const n = 3 - Math.floor((now - begin) / 1000);
    if (n <= 0) { startQuestions(); return; }
    if (n !== last) { last = n; digit.textContent = String(n); digit.classList.remove('is-pop'); void digit.offsetWidth; digit.classList.add('is-pop'); }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---- cards ----------------------------------------------------------------
function buildDeck() {
  const deck = $('[data-deck]');
  deck.replaceChildren();
  session.questions.forEach((q, i) => {
    const card = document.createElement('article');
    card.className = 'qt-card';
    card.dataset.index = String(i);
    const text = document.createElement('p');
    text.className = 'qt-question';
    
    text.textContent = q.question;
    const list = document.createElement('div');
    list.className = 'qt-answers';
    
    q.choices.forEach((choice, j) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `qt-answer qt-answer--${LETTERS[j].toLowerCase()}`;
      button.dataset.choice = String(j);
      button.innerHTML = `<span class="qt-shape">${SHAPES[j]}</span>`;
      const label = document.createElement('span');
      label.className = 'qt-answer__text';
      label.textContent = choice;
      button.append(label);
      button.addEventListener('click', () => lock(j));
      list.append(button);
    });
    card.append(text, list);
    deck.append(card);
  });
  placeCards();
}
function placeCards() {
  root.querySelectorAll('.qt-card').forEach((card) => {
    const pos = Number(card.dataset.index) - current;
    card.dataset.pos = pos < 0 ? 'gone' : String(Math.min(pos, 3));
    card.inert = pos !== 0;
    card.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
  });
  $('[data-counter]').textContent = `${Math.min(current + 1, session.questions.length)}/${session.questions.length}`;
}
// Tighten spacing first, then shrink the font to 14 px, before any scrolling is allowed.
function fitCard() {
  const card = root.querySelector('.qt-card[data-pos="0"]');
  if (!card) return;
  card.classList.remove('qt-tight');
  for (const [size, tight] of [[18, false], [17, false], [16, false], [15, true], [14.5, true], [14, true]]) {
    card.style.setProperty('--qt-fs', size + 'px');
    card.classList.toggle('qt-tight', tight);
    if (card.scrollHeight <= card.clientHeight + 1) return;
  }
}

function startQuestions() {
  show('play');
  startedAtPerf = performance.now();
  current = 0;
  buildDeck();
  openQuestion();
}
function openQuestion() {
  locked = false;
  placeCards();
  fitCard();
  questionDeadline = performance.now() + secondsPer * 1000;
  cancelAnimationFrame(timerFrame);
  const tick = () => {
    const remaining = Math.max(0, questionDeadline - performance.now());
    paintStopwatch(remaining);
    if (remaining <= 0) { lock(null); return; }
    timerFrame = requestAnimationFrame(tick);
  };
  timerFrame = requestAnimationFrame(tick);
}
const RING = 2 * Math.PI * 44;
function paintStopwatch(remainingMs) {
  const sw = $('[data-stopwatch]');
  $('[data-stopwatch-digits]').textContent = (Math.ceil(remainingMs / 100) / 10).toFixed(1);
  const ring = $('[data-stopwatch-ring]');
  ring.style.strokeDasharray = String(RING);
  ring.style.strokeDashoffset = String(RING * (1 - remainingMs / (secondsPer * 1000)));
  sw.dataset.urgent = remainingMs <= 5000 ? 'true' : 'false';
}
function lock(choice) {
  if (locked) return;
  locked = true;
  cancelAnimationFrame(timerFrame);
  answers[current] = choice;
  if (choice !== null && navigator.vibrate) navigator.vibrate(12);
  const card = root.querySelector('.qt-card[data-pos="0"]');
  const done = () => {
    card.dataset.pos = 'gone';
    current += 1;
    if (current >= session.questions.length) { placeCards(); finish(); } else openQuestion();
  };
  card.classList.add('is-locked');
  if (choice !== null) card.querySelector(`[data-choice="${choice}"]`)?.classList.add('is-picked');
  const side = choice === null ? 0 : choice % 2 ? 1 : -1;
  const fly = reduce()
    ? card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'linear' })
    : card.animate([
      { transform: 'translate3d(0,0,0)', opacity: 1 },
      { transform: `translate3d(${side * 18}%, -6%, 90px) rotateY(${side * 18}deg) rotate(${side * 4}deg)`, opacity: 1, offset: .35 },
      { transform: `translate3d(${side * 135}%, ${side ? -16 : -55}%, 40px) rotateY(${side * 65}deg) rotateX(${side ? 0 : 40}deg) rotate(${side * 18}deg)`, opacity: 0 }
    ], { duration: 440, easing: 'cubic-bezier(.45,.05,.55,.95)' });;
  fly.onfinish = done;
  fly.oncancel = done;
}

// ---- finish ---------------------------------------------------------------
async function finish() {
  if (finishing) return;
  finishing = true;
  show('wait');
  $('[data-wait-text]').textContent = 'Calculating your result…';
  $('[data-retry]').hidden = true;
  const wait = MIN_SERVER_ELAPSED_MS - (performance.now() - startedAtPerf);
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  await submit();
}
async function submit() {
  $('[data-retry]').hidden = true;
  $('[data-wait-text]').textContent = 'Calculating your result…';
  try {
    let result = await call({ action: 'finish', token: session.token, answers });
    if (result.status === 'too_fast') { await new Promise((resolve) => setTimeout(resolve, 2500)); result = await call({ action: 'finish', token: session.token, answers }); }
    if (result.status !== 'ok') { finishing = false; notice(result.status === 'invalid' ? 'invalid' : 'unavailable'); return; }
    showResult(result);
  } catch {
    $('[data-wait-text]').textContent = 'The connection dropped. Your answers are saved on this screen.';
    $('[data-retry]').hidden = false;
    $('[data-retry]').disabled = false;
    finishing = false;
  }
}
$('[data-retry]').addEventListener('click', () => {
  if (finishing) return; // double-submit guard
  finishing = true;
  $('[data-retry]').disabled = true;
  submit();
});

function showResult(result) {
  const total = session.questions.length;
  show('result');
  $('[data-score]').textContent = `${result.scorePct}%`;
  $('[data-rank]').textContent = `Rank ${result.rank}/${result.joinersAtFinish}`;
  $('[data-tagline]').textContent = TAGLINES[result.correct === total ? 5 : Math.min(4, Math.floor((result.correct * 5) / total))];
  $('[data-correct]').textContent = `${result.correct}/${total} correct`;
  if ((result.correct === total || result.rank <= 3) && !reduce()) confetti();
}
function confetti() {
  const canvas = $('[data-confetti]', document);
  const ctx = canvas.getContext('2d');
  const ratio = window.devicePixelRatio || 1;
  canvas.width = innerWidth * ratio; canvas.height = innerHeight * ratio;
  canvas.hidden = false;
  const colors = ['#961f35', '#12708a', '#d19a1c', '#2f7d4f', '#701c30'];
  const bits = Array.from({ length: 120 }, () => ({ x: Math.random() * canvas.width, y: -Math.random() * canvas.height * .4, w: (5 + Math.random() * 6) * ratio, h: (8 + Math.random() * 8) * ratio, vx: (Math.random() - .5) * 3 * ratio, vy: (2 + Math.random() * 3.5) * ratio, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[Math.floor(Math.random() * colors.length)] }));
  const start = performance.now();
  const frame = (now) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach((b) => { b.x += b.vx; b.y += b.vy; b.r += b.vr; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore(); });
    if (now - start < 3200) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.hidden = true; }
  };
  requestAnimationFrame(frame);
}

function showClosed() {
  notice('closed');
  $('[data-notice-back]').hidden = true;
  const popup = $('[data-closed-popup]', document);
  if (!popup.open) popup.showModal();
}

loadConfig().then(async () => {
  show('join');
  if (!endpoint) return;
  try { if ((await call({ action: 'status' })).phase === 'closed') showClosed(); } catch { /* start() still enforces the window */ }
});
