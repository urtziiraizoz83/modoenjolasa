/* Modoak · Modos — jokoa / juego */
(function () {
  'use strict';
  const { LETTERS, TYPES, SCALES, newPlayerState, pick } = window.Modoak;

  /* ================= Testuak / Textos ================= */
  const T = {
    eu: {
      title: 'Modoak',
      srcTitle: 'Zer agertuko da txanda bakoitzean?', srcHint: 'Aukeratu gutxienez bat. Batera ere erabil daitezke.',
      srcImg: 'Eskala pentagraman', srcSnd: 'Eskalaren soinua', srcKbd: 'Eskala teklatuan',
      srcWarn: 'Jokatzeko, aukeratu gutxienez bat: pentagrama, soinua edo teklatua.',
      modesTitle: 'Zein modo asmatu behar dira?', modesHint: 'Aukeratu gutxienez bi.', modesWarn: 'Jokatzeko, aukeratu gutxienez bi modo.',
      speed: 'Entzuteko abiadura', speedOut: s => `${s} s nota bakoitzeko`, speedTest: 'Probatu',
      players: 'Jokalariak', addPlayer: '+ Jokalaria gehitu', playerN: n => `Jokalaria ${n}`, remove: 'Kendu',
      settings: 'Ezarpenak', gameTime: 'Jokoaren iraupena', answerTime: 'Erantzuteko denbora', maxAcc: 'Gehienezko alterazioak eskalan',
      pts0: 'Puntuak, 0 alterazio', pts7: 'Puntuak, 7 alterazio', accRow: 'Alterazioak', ptsRow: 'Puntuak',
      factor: f => `Faktorea: ×${f} alterazio bakoitzeko`, flat: p => `Pentagramarik gabe, eskala guztiek ${p} puntu balio dute.`,
      help: 'Laguntza', helpHint: 'Modo bakoitzaren tonuak, tonuerdiak eta nota gakoa erakusten ditu jokoan zehar.',
      start: 'Hasi', rules: 'Jokoaren arauak',
      rulesList: [
        'Txanda bakoitzean eskala bat agertzen da, tonikatik tonikara. Jokalariak ozen esaten du zein modotan dagoen.',
        'Irakasleak zuzentzen du: O tekla (Ongi) edo G tekla (Gaizki). E teklak eskala berriro entzunarazten du.',
        'Denbora aurrera joan ahala, puntu posibleak jaisten dira (%25eraino).',
        'Huts egiten bada edo denbora agortzen bada, ez da punturik lortzen: erantzuna erakusten da eta hurrengo jokalariaren txanda da.',
        'Jokoaren denbora amaitzean, uneko erronda bukatzen da eta emaitzak agertzen dira.',
        'Jokalari bakoitzak aukeratutako modoak era orekatuan jasotzen ditu, ausazko ordenan eta eskalarik errepikatu gabe.'],
      gameClock: 'Denbora', round: 'Erronda', lastRound: 'Azken erronda', pause: 'Gelditu', quit: 'Amaitu',
      fxOn: 'Efektuak: bai', fxOff: 'Efektuak: ez', question: 'Zein modo da?', listen: 'Entzun berriro',
      possible: 'Puntu posibleak', okBtn: 'Ongi', koBtn: 'Gaizki', ok: 'Ongi!', ko: 'Gaizki', timeout: 'Denbora agortu da',
      plus: p => `+${p} puntu`, altImg: 'Eskala pentagraman', altKbd: 'Eskala teklatuan',
      names: { jon: 'Joniarra', lid: 'Lidiarra', mix: 'Mixolidiarra', eol: 'Eoliarra', fri: 'Frigiarra', dor: 'Doriarra' },
      maj: 'Maiorrak', min: 'Minorrak', keyNote: 'Nota gakoa', steps: '1 = tonua · ½ = tonuerdia',
      paused: 'Jokoa geldituta', resume: 'Jarraitu', quitConfirm: 'Jokoa orain amaitu?', yes: 'Bai, amaitu', no: 'Ez',
      wins: n => `Irabazlea: ${n}`, tie: 'Berdinketa!', results: 'Emaitzak', again: 'Berriro jokatu', home: 'Hasierara',
      det: (h, t, m) => `${h}/${t} asmatuta · ${m} puntu posible`, note: r => `${r} erronda jokatuta`
    },
    es: {
      title: 'Modos',
      srcTitle: '¿Qué aparecerá en cada turno?', srcHint: 'Elige al menos una opción. Se pueden combinar.',
      srcImg: 'Escala en el pentagrama', srcSnd: 'Sonido de la escala', srcKbd: 'Escala en el teclado',
      srcWarn: 'Para jugar, elige al menos una opción: pentagrama, sonido o teclado.',
      modesTitle: '¿Qué modos hay que adivinar?', modesHint: 'Elige al menos dos.', modesWarn: 'Para jugar, elige al menos dos modos.',
      speed: 'Velocidad de escucha', speedOut: s => `${s} s por nota`, speedTest: 'Probar',
      players: 'Jugadores', addPlayer: '+ Añadir jugador', playerN: n => `Jugador ${n}`, remove: 'Quitar',
      settings: 'Ajustes', gameTime: 'Duración del juego', answerTime: 'Tiempo de respuesta', maxAcc: 'Alteraciones máximas por escala',
      pts0: 'Puntos con 0 alteraciones', pts7: 'Puntos con 7 alteraciones', accRow: 'Alteraciones', ptsRow: 'Puntos',
      factor: f => `Factor: ×${f} por alteración`, flat: p => `Sin pentagrama, todas las escalas valen ${p} puntos.`,
      help: 'Ayuda', helpHint: 'Muestra los tonos, los semitonos y la nota clave de cada modo durante el juego.',
      start: 'Empezar', rules: 'Reglas del juego',
      rulesList: [
        'En cada turno aparece una escala, de tónica a tónica. El jugador dice en voz alta en qué modo está.',
        'El profesor o la profesora corrige: tecla O (Ongi, bien) o tecla G (Gaizki, mal). La tecla E vuelve a tocar la escala.',
        'A medida que pasa el tiempo, los puntos posibles van bajando (hasta el 25 %).',
        'Si se falla o se agota el tiempo, no hay puntos: se muestra la respuesta y pasa el turno al siguiente jugador.',
        'Cuando se acaba el tiempo de juego, se termina la ronda en curso y aparecen los resultados.',
        'Cada jugador recibe los modos elegidos de forma equilibrada, en orden aleatorio y sin que se le repita ninguna escala.'],
      gameClock: 'Tiempo', round: 'Ronda', lastRound: 'Última ronda', pause: 'Pausa', quit: 'Terminar',
      fxOn: 'Efectos: sí', fxOff: 'Efectos: no', question: '¿Qué modo es?', listen: 'Escuchar otra vez',
      possible: 'Puntos posibles', okBtn: 'Bien (Ongi)', koBtn: 'Mal (Gaizki)', ok: '¡Bien!', ko: 'Mal', timeout: 'Se acabó el tiempo',
      plus: p => `+${p} puntos`, altImg: 'Escala en el pentagrama', altKbd: 'Escala en el teclado',
      names: { jon: 'Jónico', lid: 'Lidio', mix: 'Mixolidio', eol: 'Eólico', fri: 'Frigio', dor: 'Dórico' },
      maj: 'Mayores', min: 'Menores', keyNote: 'Nota clave', steps: '1 = tono · ½ = semitono',
      paused: 'Juego en pausa', resume: 'Reanudar', quitConfirm: '¿Terminar ahora la partida?', yes: 'Sí, terminar', no: 'No',
      wins: n => `Gana ${n}`, tie: '¡Empate!', results: 'Resultados', again: 'Jugar otra vez', home: 'Inicio',
      det: (h, t, m) => `${h}/${t} aciertos · ${m} puntos posibles`, note: r => `${r} ${r === 1 ? 'ronda jugada' : 'rondas jugadas'}`
    }
  };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem('modoak-' + k)); return v === null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('modoak-' + k, JSON.stringify(v)); } catch (e) {} };
  let lang = load('lang', 'eu') === 'es' ? 'es' : 'eu';
  const t = k => T[lang][k];
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ================= Laguntza / Ayuda ================= */
  // Zortzi maila; tarteak tonuen neurrira / Ocho grados; la separación es proporcional: tono = 2, semitono = 1
  function diagram(ty) {
    const U = 25, r = 11.5, xs = [17];
    ty.steps.forEach(s => xs.push(xs[xs.length - 1] + s * U));
    return `<svg class="dia" viewBox="0 0 334 56" role="img" aria-label="${ty.steps.map(s => s === 2 ? '1' : '1/2').join(', ')}">
      <path d="M${xs[0]} 16H${xs[7]}" stroke="#1d5488" stroke-width="2"/>
      ${xs.map((x, i) => { const k = ty.key === i + 1; return `<circle cx="${x}" cy="16" r="${k ? r + .5 : r - 1.5}" fill="${k ? '#1746c7' : '#fff'}" stroke="${k ? '#1746c7' : '#1d5488'}" stroke-width="2"/><text x="${x}" y="21" class="${k ? 'k' : ''}">${i === 7 ? 1 : i + 1}</text>`; }).join('')}
      ${ty.steps.map((s, i) => `<text x="${(xs[i] + xs[i + 1]) / 2}" y="49" class="${s === 1 ? 'half' : ''}">${s === 2 ? '1' : '½'}</text>`).join('')}
    </svg>`;
  }
  const typeCards = (help, modes) => ['maj', 'min'].filter(g => TYPES.some(ty => ty.group === g && modes.includes(ty.id))).map(g => `<div class="grp">${t(g)}</div>` + TYPES.filter(ty => ty.group === g && modes.includes(ty.id)).map(ty =>
    `<div class="type" data-type="${ty.id}"><div class="name">${t('names')[ty.id]}</div>${help ? diagram(ty) : ''}</div>`).join('')).join('');
  const legend = () => `<p class="legend"><span><i></i>${t('keyNote')}</span><span>${t('steps')}</span></p>`;

  /* ================= Teklatua / Teclado (La3 – Si5) ================= */
  const LO = 57, HI = 83, isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  function keyboard(midis) {
    const on = new Set(midis), ends = [midis[0], midis[midis.length - 1]], ww = 30, h = 120; let x = 0, w = '', b = '';
    for (let m = LO; m <= HI; m++) {
      const hit = on.has(m), hue = ends.includes(m) ? '#1746c7' : '#7ab0dc';   // tonika ilunago / tónica más oscura
      if (isBlack(m)) b += `<rect x="${x - 9.5}" y="1" width="19" height="74" rx="3" fill="${hit ? hue : '#12263a'}" stroke="#12263a" stroke-width="1.5"/>`;
      else { w += `<rect x="${x + 1}" y="1" width="${ww}" height="${h}" rx="4" fill="${hit ? hue : '#fff'}" stroke="#12263a" stroke-width="1.5"/>`; x += ww; }
    }
    return `<svg viewBox="0 0 ${x + 2} ${h + 2}" role="img" aria-label="${t('altKbd')}">${w}${b}</svg>`;
  }

  /* ================= Soinua / Sonido ================= */
  let ac = null, bus = null, wave = null, fx = load('fx', true) !== false;
  function ctx() {
    if (!ac) {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        wave = ac.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .5, .28, .16, .1, .06, .04, .02]));
        const c = ac.createDynamicsCompressor(); c.connect(ac.destination); ac.out = c;
      } catch (e) { ac = null; }
    }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function hush() {   // aurreko soinua itzali / apaga el sonido anterior
    if (!ctx()) return false;
    if (bus) { bus.gain.setTargetAtTime(0, ac.currentTime, 0.03); }
    bus = ac.createGain(); bus.connect(ac.out);
    return true;
  }
  function piano(midi, at, dur, vol) {
    const t0 = ac.currentTime + 0.03 + at, f = 440 * Math.pow(2, (midi - 69) / 12);
    const g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t0); lp.frequency.exponentialRampToValueAtTime(f * 2, t0 + dur * .7);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(vol * .4, t0 + .35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    lp.connect(g); g.connect(bus);
    [-2, 2].forEach(d => { const o = ac.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = d; o.connect(lp); o.start(t0); o.stop(t0 + dur + .05); });
  }
  function buzz(freq, at, dur) {
    const t0 = ac.currentTime + .03 + at, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = freq; lp.type = 'lowpass'; lp.frequency.value = 2400;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.12, t0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(lp); lp.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + dur + .05);
  }
  // Eskala igoera / Escala ascendente
  let NOTE = .5;   // segundo nota bakoitzeko / segundos por nota
  const run = (c, at) => c.notes.forEach((n, i) => piano(n.midi, at + i * NOTE, i === 7 ? 2 : 1, .2));
  const playScale = c => { if (hush()) run(c, 0); };
  const downStep = () => Math.min(.3, NOTE / 2);
  const playUpDown = c => {   // asmatzean: gora eta behera / al acertar: sube y baja
    if (!fx || !hush()) return;
    const m = c.notes.map(n => n.midi), s = m.concat(m.slice(0, 7).reverse());
    s.forEach((k, i) => piano(k, i * downStep(), i === 14 ? 1.5 : .7, .2));
  };
  const playWrong = c => {
    if (!hush()) return;
    if (fx) { buzz(130, 0, .35); buzz(123, .18, .5); }
    if (game.opt.snd) run(c, fx ? .8 : .1);
  };
  const tick = () => { if (!fx || !ctx()) return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 1320; g.gain.value = .03; o.connect(g); g.connect(ac.out); o.start(); o.stop(ac.currentTime + .05); };

  /* ================= Ezarpenak / Ajustes ================= */
  const COLORS = ['#1d5488', '#22705f', '#5b4a9c', '#a8364c', '#12263a', '#0f7285', '#7a5a1e', '#4b6076'];
  const MAXP = 8;
  let game = null, last = null;
  const boxes = { img: $('optImg'), snd: $('optSnd'), kbd: $('optKbd') };
  const clamp = (v, a, b, d) => { v = Math.round(+v); return v >= 1 ? Math.min(b, Math.max(a, v)) : d; };
  const modeInputs = () => [...document.querySelectorAll('#modes input')];
  function readCfg() {
    const p0 = clamp($('setP0').value, 1, 1000, 50);
    return {
      img: boxes.img.checked, snd: boxes.snd.checked, kbd: boxes.kbd.checked, modes: modeInputs().filter(i => i.checked).map(i => i.value), spd: +$('setSpeed').value, help: $('optHelp').checked,
      min: clamp($('setMinutes').value, 1, 90, 5), sec: clamp($('setSeconds').value, 5, 120, 20),
      max: +$('setMaxAcc').value, p0, p7: Math.max(p0, clamp($('setP7').value, 1, 5000, 100))
    };
  }
  const pointsFn = o => n => o.img ? Math.round(o.p0 * Math.pow(o.p7 / o.p0, n / 7)) : o.p7;

  function renderSetup() {
    const o = readCfg(), pts = pointsFn(o), any = o.img || o.snd || o.kbd, ns = [];
    for (let n = 0; n <= o.max; n++) ns.push(n);
    const flat = any && !o.img;
    $('pointsTable').hidden = flat;
    $('pointsTable').innerHTML = `<tr><th>${t('accRow')}</th>${ns.map(n => `<td>${n}</td>`).join('')}</tr><tr><th>${t('ptsRow')}</th>${ns.map(n => `<td><b>${pointsFn({ ...o, img: true })(n)}</b></td>`).join('')}</tr>`;
    $('factorLine').textContent = flat ? t('flat')(pts(0)) : t('factor')(Math.pow(o.p7 / o.p0, 1 / 7).toFixed(3).replace('.', ','));
    NOTE = o.spd; $('speedOut').textContent = t('speedOut')(o.spd.toFixed(2).replace('.', ',').replace(/0$/, ''));
    if (o.modes.length > 1) $('modeWarn').hidden = true;
    $('helpPreview').innerHTML = typeCards(true, o.modes) + legend();
    $('helpPreview').hidden = !o.help || !o.modes.length;
    if (any) $('srcWarn').hidden = true;
  }
  const initial = n => (n.match(/[\p{L}\p{N}]/u) || ['?'])[0].toUpperCase();
  const badge = p => `<span class="badge" style="background:${COLORS[p.idx]}">${esc(initial(p.name))}</span>`;
  const inputs = () => [...document.querySelectorAll('#playerList input')];
  const nameOf = (inp, i) => inp.value.trim() || t('playerN')(i + 1);
  function refreshPlayers() {
    const all = inputs();
    all.forEach((inp, i) => {
      const li = inp.closest('li'), b = li.querySelector('.badge'), rm = li.querySelector('.rm');
      inp.placeholder = t('playerN')(i + 1); inp.setAttribute('aria-label', t('playerN')(i + 1));
      b.textContent = initial(nameOf(inp, i)); b.style.background = COLORS[i];
      rm.disabled = all.length < 2; rm.setAttribute('aria-label', t('remove'));
    });
    $('addPlayer').hidden = all.length >= MAXP;
  }
  const saveNames = () => save('names', inputs().map(i => i.value.trim()));
  function addPlayer(name) {
    const li = document.createElement('li');
    li.innerHTML = '<span class="badge"></span><input type="text" maxlength="18" autocomplete="off"><button type="button" class="rm">✕</button>';
    const inp = li.querySelector('input'); inp.value = name || '';
    inp.addEventListener('input', () => { refreshPlayers(); saveNames(); });
    li.querySelector('.rm').addEventListener('click', () => { li.remove(); refreshPlayers(); saveNames(); });
    $('playerList').appendChild(li); refreshPlayers();
    return inp;
  }

  function applyLang() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('rulesList').innerHTML = t('rulesList').map(r => `<li>${esc(r)}</li>`).join('');
    $('srcWarn').textContent = t('srcWarn'); $('modeWarn').textContent = t('modesWarn');
    document.querySelectorAll('#modes [data-m]').forEach(e => { e.textContent = t('names')[e.dataset.m]; });
    document.querySelectorAll('#modes [data-g]').forEach(e => { e.textContent = t(e.dataset.g); }); $('scaleImg').alt = t('altImg');
    setFx(); renderSetup(); refreshPlayers();
        if (game) renderTypes();
    if (game && game.fb) showFeedback();
    if (last) renderResults();
  }
  function setFx() { $('soundBtn').textContent = t(fx ? 'fxOn' : 'fxOff'); $('soundBtn').setAttribute('aria-pressed', fx); }
  function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo(0, 0); }

  /* ================= Jarduera / Actividad (GoatCounter) ================= */
  function track(path, title) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true }); } catch (e) {}
  }

  /* ================= Jokoa / Juego ================= */
  const MIN_FRAC = .25;
  function start() {
    const o = readCfg();
    if (!o.img && !o.snd && !o.kbd) {
      show('setup'); $('srcWarn').hidden = false; $('srcBox').scrollIntoView({ block: 'center' }); boxes.img.focus({ preventScroll: true });
      return;
    }
    if (o.modes.length < 2) {
      show('setup'); $('modeWarn').hidden = false; $('modeBox').scrollIntoView({ block: 'center' }); modeInputs()[0].focus({ preventScroll: true });
      return;
    }
    $('setMinutes').value = o.min; $('setSeconds').value = o.sec; $('setP0').value = o.p0; $('setP7').value = o.p7;
    save('cfg', o); ctx(); last = null;
    game = {
      opt: o, points: pointsFn(o), limit: o.sec * 1000, remaining: o.min * 60000, round: 0, idx: 0, shared: {},
      players: inputs().map((inp, i) => ({ name: nameOf(inp, i), idx: i, score: 0, hits: 0, st: newPlayerState() })),
      phase: 'question', paused: false, fb: null, q: null, tickAt: 0, ts: performance.now()
    };
    const mode = [o.img && 'pentagrama', o.snd && 'soinua', o.kbd && 'teklatua', o.help && 'laguntza'].filter(Boolean).join('+');
    track(`partida-hasi/${lang}/${game.players.length}-jokalari/${mode}`, 'Partida hasi / Partida iniciada');
    $('scaleImg').hidden = !o.img; $('kbd').hidden = !o.kbd; $('listenBtn').hidden = !o.snd;
    document.querySelector('.side').hidden = !o.snd && !o.kbd;
    $('media').classList.toggle('solo', !o.img);
    renderTypes();
    $('lastRound').hidden = true;
    show('game'); nextRound(); requestAnimationFrame(loop);
  }
  function nextRound() { game.round++; game.idx = 0; $('roundNo').textContent = game.round; nextTurn(); }
  function nextTurn() {
    if (game.idx >= game.players.length) return game.remaining <= 0 ? end() : nextRound();
    const p = game.players[game.idx++], c = pick(p.st, game.shared, game.opt.max, game.points, game.opt.modes);
    game.q = { p, c, elapsed: 0 }; game.fb = null; game.phase = 'question'; game.tickAt = 0;
    $('turnName').textContent = p.name; $('turnBadge').textContent = initial(p.name); $('turnBadge').style.background = COLORS[p.idx];
    if (game.opt.img) $('scaleImg').src = `img/modoak/${c.id}.webp`;
    if (game.opt.kbd) $('kbd').innerHTML = keyboard(c.notes.map(n => n.midi));
    if (game.opt.snd) playScale(c);
    document.querySelectorAll('#types .type').forEach(e => e.classList.remove('hit', 'dimmed'));
    $('feedback').hidden = true; $('judge').hidden = false;
    renderBoard(); updateTimer();
  }
  const nowPoints = () => Math.round(game.points(game.q.c.n) * (MIN_FRAC + (1 - MIN_FRAC) * Math.max(0, 1 - game.q.elapsed / game.limit)));

  function loop(now) {
    if (!game) return;
    const dt = Math.max(0, Math.min(1000, now - game.ts)); game.ts = now;
    if (!game.paused) {
      if (game.phase === 'question') {
        game.q.elapsed += dt;
        if (game.remaining > 0) { game.remaining = Math.max(0, game.remaining - dt); if (!game.remaining) $('lastRound').hidden = false; }
        updateTimer();
        if (game.q.elapsed >= game.limit) resolve('timeout');
      } else { game.fb.t += dt; if (game.fb.t >= game.fb.dur) nextTurn(); }
    }
    if (game) requestAnimationFrame(loop);
  }
  function updateTimer() {
    const s = Math.ceil(game.remaining / 1000), left = Math.max(0, game.limit - game.q.elapsed), sec = Math.ceil(left / 1000);
    $('gameClock').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    $('timerFill').style.transform = `scaleX(${left / game.limit})`; $('timerFill').classList.toggle('low', left / game.limit < .25);
    $('timerSecs').textContent = sec; $('possiblePts').textContent = nowPoints();
    if (sec <= 3 && sec > 0 && game.tickAt !== sec) { game.tickAt = sec; tick(); }
  }
  function resolve(kind) {   // 'ok' | 'ko' | 'timeout'
    if (!game || game.phase !== 'question' || game.paused) return;
    const { p, c } = game.q, pts = kind === 'ok' ? nowPoints() : 0;
    game.phase = 'feedback';
    if (kind === 'ok') { p.score += pts; p.hits++; playUpDown(c); } else playWrong(c);
    game.fb = { kind, pts, t: 0, dur: kind === 'ok' ? (fx ? 14000 * downStep() + 1300 : 2500) : game.opt.snd ? 7000 * NOTE + 2500 : 3000 };
    markTypes(); showFeedback(); renderBoard();
  }
  function showFeedback() {
    const { kind, pts } = game.fb, c = game.q.c;
    $('feedback').classList.toggle('bad', kind !== 'ok');
    $('fbTitle').textContent = t(kind);
    $('fbName').innerHTML = LETTERS[c.letter] + (c.acc ? `<span class="acc">${c.acc > 0 ? '♯' : '♭'}</span>` : '') + ' ' + esc(t('names')[c.type].toLowerCase());
    $('fbLine').textContent = kind === 'ok' ? t('plus')(pts) : '';
    $('judge').hidden = true; $('feedback').hidden = false;
  }
  function renderTypes() {
    $('types').innerHTML = typeCards(game.opt.help, game.opt.modes);
    if (game.fb) markTypes();
  }
  function markTypes() {
    document.querySelectorAll('#types .type').forEach(e => { const h = e.dataset.type === game.q.c.type; e.classList.toggle('hit', h); e.classList.toggle('dimmed', !h); });
  }
  function renderBoard() {
    $('scoreBoard').innerHTML = game.players.map(p => `<li class="${p === game.q.p ? 'active' : ''}">${badge(p)}<span class="nm">${esc(p.name)}</span><b>${p.score}</b></li>`).join('');
  }
  function pause(v) { if (!game) return; game.paused = v; $('pauseOverlay').hidden = !v; if (v) $('resumeBtn').focus(); }
  function end() {
    track(`partida-amaitu/${game.remaining > 0 ? 'eskuz' : 'denbora'}/${game.round}-erronda`, 'Partida amaitu / Partida terminada');
    last = { rounds: game.round, players: game.players.map(p => ({ name: p.name, idx: p.idx, score: p.score, hits: p.hits, turns: p.st.turns, max: p.st.maxPts })) };
    game = null; $('pauseOverlay').hidden = $('quitOverlay').hidden = true;
    renderResults(); show('results');
  }
  function renderResults() {
    const r = last.players.slice().sort((a, b) => b.score - a.score || a.idx - b.idx), top = r[0].score;
    const firsts = r.filter(p => p.score === top);
    $('winner').textContent = r.length < 2 || !top ? t('results') : firsts.length > 1 ? t('tie') : t('wins')(r[0].name);
    $('ranking').innerHTML = r.map(p => `<li class="${top && p.score === top ? 'first' : ''}"><span class="fill" style="width:${top ? 100 * p.score / top : 0}%"></span>${badge(p)}<span class="nm">${esc(p.name)}</span><span class="pt">${p.score}</span><span class="det">${t('det')(p.hits, p.turns, p.max)}</span></li>`).join('');
    $('resultsNote').textContent = t('note')(last.rounds);
  }

  /* ================= Gertaerak / Eventos ================= */
  $('startBtn').addEventListener('click', start);
  $('againBtn').addEventListener('click', start);
  $('homeBtn').addEventListener('click', () => { last = null; show('setup'); });
  $('okBtn').addEventListener('click', () => resolve('ok'));
  $('koBtn').addEventListener('click', () => resolve('ko'));
  const replay = () => { if (game && game.opt.snd && !game.paused && game.phase === 'question') playScale(game.q.c); };
  $('listenBtn').addEventListener('click', replay);
  document.addEventListener('keydown', e => {
    if (!game || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'o') resolve('ok'); else if (k === 'g') resolve('ko'); else if (k === 'e') replay();
  });
  $('soundBtn').addEventListener('click', () => { fx = !fx; save('fx', fx); setFx(); });
  $('pauseBtn').addEventListener('click', () => pause(true));
  $('resumeBtn').addEventListener('click', () => pause(false));
  $('quitBtn').addEventListener('click', () => { game.paused = true; $('quitOverlay').hidden = false; $('quitNo').focus(); });
  $('quitNo').addEventListener('click', () => { $('quitOverlay').hidden = true; game.paused = false; });
  $('quitYes').addEventListener('click', end);
  document.addEventListener('visibilitychange', () => { if (document.hidden && game && !game.paused) pause(true); });
  $('addPlayer').addEventListener('click', () => { addPlayer('').focus(); saveNames(); });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save('lang', lang); track(`hizkuntza/${lang}`, 'Hizkuntza aldatu / Cambio de idioma'); applyLang(); }));
  $('modes').innerHTML = ['maj', 'min'].map(g => `<span class="grp" data-g="${g}"></span>` + TYPES.filter(ty => ty.group === g).map(ty => `<label class="mode"><input type="checkbox" id="mode-${ty.id}" value="${ty.id}"><span data-m="${ty.id}"></span></label>`).join('')).join('');
  $('speedTest').addEventListener('click', () => playScale(SCALES.find(c => c.id === 'c-jon')));
  document.querySelectorAll('#setup input:not([type=text]),#setup select').forEach(i => i.addEventListener('input', () => { renderSetup(); save('cfg', readCfg()); }));

  /* ================= Hasiera / Inicio ================= */
  const c0 = load('cfg', null) || { img: true, snd: true, kbd: true, help: false, min: 5, sec: 20, max: 7, p0: 50, p7: 100 };
  boxes.img.checked = !!c0.img; boxes.snd.checked = !!c0.snd; boxes.kbd.checked = !!c0.kbd; $('optHelp').checked = !!c0.help;
  modeInputs().forEach(i => { i.checked = !Array.isArray(c0.modes) || c0.modes.includes(i.value); }); $('setSpeed').value = c0.spd || .5;
  $('setMinutes').value = c0.min; $('setSeconds').value = c0.sec; $('setMaxAcc').value = c0.max; $('setP0').value = c0.p0; $('setP7').value = c0.p7;
  const names = load('names', null);
  (Array.isArray(names) && names.length ? names.slice(0, MAXP) : ['', '']).forEach(addPlayer);
  applyLang();
  addEventListener('load', () => SCALES.forEach(c => { new Image().src = `img/modoak/${c.id}.webp`; }));
})();
