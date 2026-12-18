/* The breathing guide on the breathing exercise pages (_includes/breathing-tool.html).
   Ported from the app's BreathingSession (gymnie-app NousomaCalm/Breathing.swift): whole breaths until the chosen
   length is covered, the last never cut short; the circle grows as you breathe in, stays full on a hold and closes to
   a dot as you breathe out. Nothing is stored. The only thing sent is Umami's anonymous "started" and "finished"
   counts (production only), with the exercise and the length. */
(function () {
  'use strict';

  var root = document.querySelector('[data-breathe]');
  if (!root || !window.requestAnimationFrame) return;

  var LABEL = { in: 'Breathe in', top: 'Top up', hold: 'Hold', out: 'Breathe out' };
  var TONE = { in: 392, top: 494, hold: 330, out: 262 };   // G4, B4, E4, C4: soft sine chimes
  var EMPTY = 0.04;                                       // breathed out, the circle is a dot

  function el(name) { return root.querySelector('[data-' + name + ']'); }
  var setup = el('setup'), run = el('run'), done = el('done');
  var core = el('core'), phaseEl = el('phase'), countEl = el('count'), hintEl = el('hint-line');
  var progressEl = el('progress'), live = el('live'), summary = el('summary'), lengthsBox = el('length-list');
  var pauseBtn = el('pause'), soundBox = el('sound'), doneTitle = el('done-title'), doneText = el('done-text');
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  // ---- The exercise and the length --------------------------------------------------------------------------

  function current() {
    var input = root.querySelector('input[name="breathe-pattern"]:checked');
    var phases = input.getAttribute('data-phases').split(',').map(function (p) {
      var kv = p.split(':');
      return { kind: kv[0], len: Number(kv[1]) };
    });
    var lengths = input.getAttribute('data-lengths').split(':');
    return {
      id: input.value,
      name: input.getAttribute('data-name'),
      hint: input.getAttribute('data-hint'),
      phases: phases,
      unit: lengths[0],                                     // "min" or "breaths"
      values: lengths[1].split('|').map(Number),
      def: Number(input.getAttribute('data-default')),
      cycle: phases.reduce(function (s, p) { return s + p.len; }, 0)
    };
  }

  function lengthLabel(unit, v) { return unit === 'min' ? v + ' min' : v + ' breaths'; }

  function breathsFor(p, v) { return p.unit === 'min' ? Math.max(1, Math.ceil(v * 60 / p.cycle)) : v; }

  function clock(seconds) {
    var s = Math.max(0, Math.ceil(seconds));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function spoken(seconds) {
    var s = Math.round(seconds), m = Math.floor(s / 60), r = s % 60, parts = [];
    if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));
    if (r) parts.push(r + (r === 1 ? ' second' : ' seconds'));
    return parts.join(' ') || '0 seconds';
  }

  /** Draws the length buttons for the exercise, keeping the picked length when it's offered. */
  function drawLengths() {
    var p = current();
    var old = root.querySelector('input[name="breathe-length"]:checked');
    var keep = old && old.getAttribute('data-unit') === p.unit && p.values.indexOf(Number(old.value)) >= 0
      ? Number(old.value) : p.def;
    lengthsBox.textContent = '';
    p.values.forEach(function (v) {
      var label = document.createElement('label');
      label.className = 'breathe-length';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'breathe-length';
      input.value = String(v);
      input.setAttribute('data-unit', p.unit);
      input.checked = v === keep;
      var span = document.createElement('span');
      span.textContent = lengthLabel(p.unit, v);
      label.appendChild(input);
      label.appendChild(span);
      lengthsBox.appendChild(label);
    });
    drawSummary();
  }

  function pickedLength() {
    var input = root.querySelector('input[name="breathe-length"]:checked');
    return input ? Number(input.value) : current().def;
  }

  function drawSummary() {
    var p = current(), n = breathsFor(p, pickedLength());
    summary.textContent = n + ' breaths, about ' + clock(n * p.cycle) + '.';
  }

  // ---- A session: its breaths as timed segments ---------------------------------------------------------------

  function build(p, n) {
    var segs = [], t = 0;
    for (var b = 1; b <= n; b++) {
      var level = EMPTY;
      for (var i = 0; i < p.phases.length; i++) {
        var ph = p.phases[i], next = p.phases[i + 1];
        var to = ph.kind === 'in' ? (next && next.kind === 'top' ? 0.85 : 1)
          : ph.kind === 'top' ? 1
          : ph.kind === 'out' ? EMPTY
          : level;
        segs.push({ kind: ph.kind, start: t, len: ph.len, breath: b, from: level, to: to });
        level = to;
        t += ph.len;
      }
    }
    return { pattern: p, segs: segs, breaths: n, duration: t, length: pickedLength() };
  }

  // ---- Running -----------------------------------------------------------------------------------------------

  var session = null, startAt = 0, pausedAt = null, frameId = 0, index = 0, shownSecond = -1, audio = null, wakeLock = null;

  function ease(x) { return 0.5 - 0.5 * Math.cos(Math.PI * x); }

  function draw(scale) {
    if (reduceMotion.matches) {
      core.style.transform = 'scale(0.8)';
      core.style.opacity = String(0.3 + 0.7 * scale);
    } else {
      core.style.transform = 'scale(' + scale.toFixed(4) + ')';
      core.style.opacity = '1';
    }
  }

  function frame(now) {
    var t = (now - startAt) / 1000;
    if (t >= session.duration) { finish(); return; }
    var changed = false;
    while (index < session.segs.length - 1 && t >= session.segs[index].start + session.segs[index].len) {
      index++;
      changed = true;
    }
    var seg = session.segs[index];
    draw(seg.from + (seg.to - seg.from) * ease((t - seg.start) / seg.len));
    if (changed) enter(seg);
    var second = Math.floor(t);
    if (second !== shownSecond || changed) {
      shownSecond = second;
      countEl.textContent = String(Math.max(1, Math.ceil(seg.start + seg.len - t)));
      progressEl.textContent = 'Breath ' + seg.breath + ' of ' + session.breaths + ' · ' + clock(session.duration - t) + ' left';
    }
    frameId = requestAnimationFrame(frame);
  }

  /** A phase begins: its word, a soft chime, and a short buzz as you breathe in where phones support it. */
  function enter(seg) {
    phaseEl.textContent = LABEL[seg.kind];
    live.textContent = LABEL[seg.kind];
    chime(seg.kind);
    if (seg.kind === 'in' && navigator.vibrate) { try { navigator.vibrate(25); } catch (e) { /* not allowed */ } }
  }

  function chime(kind) {
    if (!soundBox.checked || !audio) return;
    var now = audio.currentTime, osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = TONE[kind];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  /** Browsers only allow sound after a tap: made (or woken) inside the Start button's click. */
  function wakeAudio() {
    if (!soundBox.checked) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      audio = audio || new Ctx();
      if (audio.state === 'suspended') audio.resume();
    } catch (e) { audio = null; }
  }

  function keepAwake() {
    if (!('wakeLock' in navigator) || wakeLock) return;
    navigator.wakeLock.request('screen').then(function (lock) {
      wakeLock = lock;
      lock.addEventListener('release', function () { wakeLock = null; });
    }).catch(function () { /* not allowed: the screen may dim */ });
  }

  function letSleep() {
    if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
  }

  function show(panel) {
    setup.hidden = panel !== setup;
    run.hidden = panel !== run;
    done.hidden = panel !== done;
  }

  function track(event) {
    if (window.umami && typeof window.umami.track === 'function' && session) {
      window.umami.track(event, { exercise: session.pattern.id, length: lengthLabel(session.pattern.unit, session.length) });
    }
  }

  function start() {
    wakeAudio();
    var p = current();
    session = build(p, breathsFor(p, pickedLength()));
    index = 0;
    shownSecond = -1;
    pausedAt = null;
    pauseBtn.textContent = 'Pause';
    hintEl.textContent = session.pattern.hint;
    show(run);
    run.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    keepAwake();
    track('Breathing started');
    startAt = performance.now();
    enter(session.segs[0]);
    frameId = requestAnimationFrame(frame);
  }

  function pause() {
    if (pausedAt !== null || !session) return;
    cancelAnimationFrame(frameId);
    pausedAt = performance.now();
    pauseBtn.textContent = 'Resume';
    phaseEl.textContent = 'Paused';
    live.textContent = 'Paused';
    letSleep();
  }

  function resume() {
    if (pausedAt === null) return;
    wakeAudio();
    startAt += performance.now() - pausedAt;
    pausedAt = null;
    pauseBtn.textContent = 'Pause';
    enter(session.segs[index]);
    keepAwake();
    frameId = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(frameId);
    pausedAt = null;
    session = null;
    letSleep();
    show(setup);
    el('start').focus();
  }

  function finish() {
    cancelAnimationFrame(frameId);
    draw(EMPTY);
    letSleep();
    chime('out');
    track('Breathing finished');
    doneTitle.textContent = 'Well done';
    doneText.textContent = session.breaths + ' breaths of ' + session.pattern.name.toLowerCase()
      + ', ' + spoken(session.duration) + '. Notice how you feel before you pick up the next thing.';
    show(done);
    doneTitle.focus();
  }

  // ---- Wiring ------------------------------------------------------------------------------------------------

  root.addEventListener('change', function (e) {
    if (e.target.name === 'breathe-pattern') drawLengths();
    else if (e.target.name === 'breathe-length') drawSummary();
  });
  el('start').addEventListener('click', start);
  pauseBtn.addEventListener('click', function () { if (pausedAt === null) pause(); else resume(); });
  el('stop').addEventListener('click', stop);
  el('again').addEventListener('click', start);
  el('change').addEventListener('click', function () {
    show(setup);
    setup.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    el('start').focus();
  });
  // Switching tabs or locking the phone pauses it, so you come back to where you were.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && session && !run.hidden) pause();
  });

  root.hidden = false;
  drawLengths();
  draw(EMPTY);
})();
