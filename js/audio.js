// Som: trilha tribal (instrumentos.js + musicas.js), efeitos sintetizados e vozes dos bichos gravadas (sons_dados.js).
"use strict";
const Som = (() => {
  let ctx = null, gM, gS, ruido, atual = null, timer = 0, passo = 0, prox = 0, silencio = false;
  function chiado(quando, dur, vol, tipo, f0, f1, q, dest) {
    const s = ctx.createBufferSource(); s.buffer = ruido; s.loop = true; const fi = ctx.createBiquadFilter(), g = ctx.createGain();
    fi.type = tipo; fi.Q.value = q || 1; fi.frequency.setValueAtTime(f0, quando); fi.frequency.exponentialRampToValueAtTime(Math.max(30, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); s.connect(fi); fi.connect(g); g.connect(dest || gS); s.start(quando, Math.random()); s.stop(quando + dur + .02);
  }
  function tom(quando, dur, vol, f0, f1, tipo, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(f0, quando); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); o.connect(g); g.connect(dest || gS); o.start(quando); o.stop(quando + dur + .02);
  }
  // ---------------------------------------------------------------- música: amostras de instrumentos.js tocadas pela partitura de musicas.js
  const bufs = {}; let mu = null, mesa = null, fila = [], previsto = [], abre = [], oper = null, ocupado = "", desde = 0;
  const guarda1 = (id, b, l) => { const a = ctx.createBuffer(1, b.length, Instr.SR); a.getChannelData(0).set(b); bufs[id] = { a, l }; };
  const chaves = m => m.usa.map(([i, k]) => [Instr.chave(i, k), i, k]);
  function operario() { // quem calcula as amostras: uma linha separada, para o jogo não engasgar no celular. Onde o navegador não deixa, volta para cá
    if (oper !== null) return oper; try { const u = URL.createObjectURL(new Blob(["const I=(" + fazInstr + ")();onmessage=e=>{const a=I.pega(e.data[0],e.data[1]);I.larga(a.id);postMessage([a.id,a.b,a.laco],[a.b.buffer])}"], { type: "text/javascript" })); oper = new Worker(u); oper.onmessage = e => { guarda1(...e.data); ocupado = ""; pede(); }; oper.onerror = () => { oper = false; ocupado = ""; }; } catch (e) { oper = false; } return oper;
  }
  function pede() { // primeiro o que a música de agora precisa, na ordem em que vai tocar; depois o que vem a seguir
    if (!ctx) return; if (ocupado) { if (Date.now() - desde < 6000) return; if (oper) oper.terminate(); oper = false; ocupado = ""; }
    const t = Date.now(); for (;;) { while (fila.length && bufs[fila[0][0]]) fila.shift(); while (previsto.length && bufs[previsto[0][0]]) previsto.shift(); const q = fila[0] || previsto[0]; if (!q) return; if (operario()) { ocupado = q[0]; desde = t; oper.postMessage([q[1], q[2]]); return; } const a = Instr.pega(q[1], q[2]); guarda1(q[0], a.b, a.laco); Instr.larga(q[0]); if (Date.now() - t > 12) return; }
  }
  function novaMesa(m) { // volume da música, lados e eco: cada música tem a sua, e a anterior some aos poucos
    const g = ctx.createGain(), d = ctx.createDelay(2), f = ctx.createGain(), w = ctx.createGain(), so = ctx.createBiquadFilter(); g.gain.value = m.ganho; d.delayTime.value = Math.min(1.9, m.eco[0] * m.dt); f.gain.value = m.eco[1]; w.gain.value = m.eco[2]; so.type = "lowpass"; so.frequency.value = 3200; const eg = ctx.createBiquadFilter(), ea = ctx.createBiquadFilter(); eg.type = "lowshelf"; eg.frequency.value = 150; eg.gain.value = -4; ea.type = "highshelf"; ea.frequency.value = 1500; ea.gain.value = 6; g.connect(eg); eg.connect(ea); ea.connect(gM); g.connect(so); // menos grave e mais brilho: aparece também no alto-falante do celular
     so.connect(d); d.connect(f); f.connect(d); d.connect(w); w.connect(gM); return { g, w, lados: {} };
  }
  function calar(m) { if (!m) return; const t = ctx.currentTime; for (const n of [m.g, m.w]) { n.gain.cancelScheduledValues(t); n.gain.setTargetAtTime(0, t, .07); } setTimeout(() => { m.g.disconnect(); m.w.disconnect(); }, 900); }
  function comecar(n) { // troca a música: começa assim que os dois primeiros compassos estão prontos, e o resto vai chegando enquanto toca
    mu = Trilha.monta(n); if (!ctx) return; calar(mesa); mesa = null; if (!mu) return; fila = chaves(mu); const usa = new Set([...fila, ...previsto].map(q => q[0])); if (Object.keys(bufs).length > 220) for (const id in bufs) if (!usa.has(id)) delete bufs[id];
    abre = []; for (let p = 0; p < 32 && p < mu.tam; p++) for (const [i, m] of mu.passos[p] || []) abre.push(Instr.chave(i, m)); passo = 0; prox = 0; mesa = novaMesa(mu); pede();
  }
  function bater([i, m, d, v, pan], q) {
    const am = bufs[Instr.chave(i, m)]; if (!am) return; const s = ctx.createBufferSource(), g = ctx.createGain(), a = Instr.info(i, m); s.buffer = am.a; s.playbackRate.value = a.vel; g.gain.value = v * a.v; let l = mesa.lados[pan]; if (!l) { if (ctx.createStereoPanner) { l = ctx.createStereoPanner(); l.pan.value = pan; l.connect(mesa.g); } else l = mesa.g; mesa.lados[pan] = l; } s.connect(g); g.connect(l); s.start(q);
    if (a.segura) { const f = q + d * mu.dt * .96; if (am.l) { s.loop = true; s.loopStart = am.l[0] / Instr.SR; s.loopEnd = am.l[1] / Instr.SR; } g.gain.setValueAtTime(v * a.v, f); g.gain.setTargetAtTime(0, f, .035); s.stop(f + .25); }
  }
  function agenda() {
    if (!ctx) return; pede(); if (!mu || !mesa) return; if (abre.length) { if (abre.some(id => !bufs[id])) return; abre = []; }
    if (prox < ctx.currentTime - .5) prox = ctx.currentTime + .06;
    while (prox < ctx.currentTime + .18) { if (passo >= mu.tam) { if (mu.uma) { mu = null; return; } passo = mu.volta; } const l = mu.passos[passo]; if (l) for (const e of l) bater(e, prox); prox += mu.dt; passo++; }
  }
  const urro = (q, v, f0, f1, dur) => { // rugido: ruído grave + serra modulada
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = "sawtooth"; o2.type = "square"; o2.frequency.value = 27; g2.gain.value = f0 * .35; o2.connect(g2); g2.connect(o.frequency);
    o.frequency.setValueAtTime(f0 * .8, q); o.frequency.linearRampToValueAtTime(f0, q + dur * .25); o.frequency.exponentialRampToValueAtTime(f1, q + dur); f.type = "lowpass"; f.frequency.setValueAtTime(f0 * 9, q); f.frequency.exponentialRampToValueAtTime(f1 * 5, q + dur); f.Q.value = 5;
    g.gain.setValueAtTime(.0001, q); g.gain.linearRampToValueAtTime(v, q + dur * .15); g.gain.exponentialRampToValueAtTime(.001, q + dur); o.connect(f); f.connect(g); g.connect(gS); o.start(q); o2.start(q); o.stop(q + dur + .05); o2.stop(q + dur + .05);
    chiado(q, dur, v * .8, "bandpass", f0 * 6, f1 * 5, 1.2);
  };
  const FX = {
    menu: q => tom(q, .06, .25, 660, 660, "square"), ok: q => { tom(q, .07, .25, 660, 660, "square"); tom(q + .07, .14, .25, 990, 990, "square"); }, nao: q => tom(q, .18, .28, 180, 120, "square"),
    pulo: q => tom(q, .13, .2, 210, 420, "triangle"), pouso: q => chiado(q, .07, .25, "lowpass", 700, 200, 1), dardo: q => { chiado(q, .09, .4, "highpass", 2500, 900, 1); tom(q, .06, .2, 1300, 500, "square"); },
    acerto: q => { tom(q, .09, .3, 520, 180, "square"); chiado(q, .06, .3, "bandpass", 1800, 700, 1); }, choque: q => { for (let i = 0; i < 6; i++) tom(q + i * .025, .022, .22, 1600 + Math.random() * 1400, 300, "sawtooth"); chiado(q, .16, .25, "highpass", 5000, 3000, 1); }, carga: q => tom(q, .09, .1, 300, 1200, "sawtooth"),
    lanca: q => chiado(q, .14, .25, "bandpass", 500, 1500, 2), gas: q => chiado(q, .8, .3, "bandpass", 2600, 900, .8), luz: q => { chiado(q, .5, .55, "highpass", 1200, 6000, .7); tom(q, .4, .3, 2400, 300, "square"); }, rede: q => { chiado(q, .16, .35, "bandpass", 900, 2600, 1.4); tom(q, .1, .25, 180, 420, "triangle"); },
    item: q => { tom(q, .06, .22, 880, 880, "square"); tom(q + .06, .12, .22, 1320, 1320, "square"); }, vida: q => { [523, 659, 784, 1047].forEach((f, i) => tom(q + i * .08, .12, .25, f, f, "square")); }, kit: q => { [440, 554, 659].forEach((f, i) => tom(q + i * .07, .12, .22, f, f, "triangle")); },
    dor: q => { tom(q, .2, .4, 320, 120, "sawtooth"); chiado(q, .1, .3, "bandpass", 900, 400, 1); }, morre: q => { tom(q, .8, .35, 420, 50, "sawtooth"); }, alavanca: q => { tom(q, .05, .4, 160, 90, "square"); tom(q + .09, .05, .4, 240, 200, "square"); }, porta: q => { chiado(q, .7, .35, "lowpass", 500, 160, 3); tom(q + .65, .15, .5, 90, 45, "sine"); },
    splash: q => { chiado(q, .5, .45, "bandpass", 1400, 400, .7); }, pedra: q => { chiado(q, .35, .5, "lowpass", 600, 90, 2); tom(q, .25, .5, 90, 40, "sine"); }, passo: q => { tom(q, .25, .75, 70, 30, "sine"); chiado(q, .15, .3, "lowpass", 260, 80, 1); }, trovao: q => { chiado(q, 1.6, .55, "lowpass", 420, 60, 1); },
    compy: q => { tom(q, .05, .16, 1900, 2700, "square"); tom(q + .07, .06, .16, 2300, 1700, "square"); }, raptor: q => { urro(q, .3, 520, 210, .45); }, raptor2: q => { tom(q, .3, .16, 900, 1500, "sawtooth"); chiado(q, .3, .2, "bandpass", 2600, 3600, 2); }, trex: q => { urro(q, .62, 185, 62, 1.5); }, hibrido: q => { urro(q, .5, 330, 80, 1.2); tom(q, .8, .12, 1100, 420, "sawtooth"); },
    ptera: q => tom(q, .35, .2, 1500, 800, "sawtooth"), paqui: q => urro(q, .25, 260, 140, .35), trike: q => urro(q, .35, 150, 80, .7), glow: q => { tom(q, .9, .22, 240, 330, "triangle"); tom(q + .1, .9, .12, 480, 660, "sine"); }, inseto: q => { for (let i = 0; i < 5; i++) tom(q + i * .03, .025, .08, 210, 190, "sawtooth"); }, terizino: q => urro(q, .35, 420, 130, .7),
    mamute: q => { tom(q, .5, .35, 300, 520, "sawtooth"); tom(q + .45, .6, .3, 520, 260, "sawtooth"); }, mamute2: q => urro(q, .5, 90, 60, .6),
    guarda: q => { tom(q, .12, .25, 240, 330, "square"); }, morde: q => { chiado(q, .06, .5, "bandpass", 1200, 400, 1); tom(q + .05, .05, .35, 200, 90, "square"); }, chute: q => { tom(q, .12, .5, 170, 60, "sine"); chiado(q, .08, .35, "bandpass", 800, 300, 1); }, comer: q => { chiado(q, .07, .4, "bandpass", 900, 500, 2); chiado(q + .1, .07, .4, "bandpass", 700, 400, 2); }, motor: q => { tom(q, .18, .1, 85, 95, "sawtooth"); }, posto: q => { tom(q, .09, .2, 1000, 1000, "square"); tom(q + .12, .09, .2, 1000, 1000, "square"); tom(q + .24, .2, .2, 1500, 1500, "square"); }, dorme: q => { tom(q, .5, .16, 400, 160, "sine"); }, caixa: q => chiado(q, .1, .22, "lowpass", 500, 300, 2), quebra: q => { chiado(q, .3, .5, "bandpass", 1600, 300, .8); }
  };
  // vozes gravadas: [volume, variação de tom, abaixa a música]. Se a gravação não carregar, toca a versão sintetizada
  const VOZ = { trex: [1, .05, 1], deino: [1, .05, 1], hibrido: [.95, .05, 1], raptor: [.75, .07], raptor2: [.6, .08], compy: [.4, .12], ptera: [.55, .08], paqui: [.8, .08], trike: [.9, .05], glow: [.65, .06], terizino: [.8, .06], dunkle: [.95, .06], dorme: [.55, .1], mamute: [1, .04, 1], mamute2: [.85, .06, 0], // trombeta do mamute: ganso bem lento com o alce por baixo
    // bichos das fases novas: as mesmas gravações, mais graves ou mais agudas conforme o tamanho [.., de quem é a gravação, velocidade]
    troodon: [.6, .08, 0, "raptor", 1.38], troodon2: [.5, .08, 0, "raptor2", 1.32], cerato: [1, .05, 1, "trike", .7], amarga: [.75, .05, 0, "glow", .68], nodo: [.75, .06, 0, "paqui", .78], braq: [.9, .05, 0, "glow", .42], mosa: [1, .05, 1, "deino", .62], archelon: [.6, .05, 0, "glow", .55], dodo: [.55, .1, 0, "compy", .6], micro: [.4, .12, 0, "compy", .78], estego: [.8, .06, 0, "trike", .82], estiraco: [.95, .06, 1, "trike", 1.06], para: [.4, .1, 0, "glow", 1.05],
    // Island Breakout: o mutante é o alce e o jacaré bem lentos; os raptores mutantes são mais graves que o Velociraptor
    mutante: [1, .03, 1, "hibrido", .56], mutante2: [.9, .05, 0, "deino", .52], duas: [.85, .08, 0, "raptor", .8], carno: [.95, .06, 0, "raptor", .66], suzy: [.5, .1, 0, "compy", .7],
    trice: [.95, .06, 1, "trike", .92], diablo: [.9, .06, 0, "trike", 1.1], carnot: [.95, .06, 1, "trex", 1.3], trexv: [1, .04, 1, "trex", .9], trexa: [.95, .05, 1, "trex", 1.12], lagarto: [.95, .09, 1, "raptor2", .52], espino: [1, .05, 1, "deino", .74], sucho: [1, .05, 1, "deino", .88], titano: [.8, .05, 0, "glow", .36], bajada: [.7, .05, 0, "glow", .5], braqui: [.85, .05, 0, "glow", .42], corito: [.75, .06, 0, "glow", .82], coriton: [.7, .06, 0, "glow", .88], anquilo: [.85, .06, 0, "paqui", .66], alado: [.9, .07, 0, "ptera", .62], quetz: [1, .05, 1, "ptera", .48], pterinho: [.4, .1, 0, "ptera", 1.25], enguia: [.5, .1, 0, "raptor2", .6], dimetro: [.6, .08, 0, "raptor2", .72],
    // Jurassic Finds, fase 2: Dilofossauro é o gavião lento, o Alossauro é o jacaré um pouco mais agudo, o Parassaurolofo é a mobelha grave
    dilofo: [.85, .07, 0, "raptor", .7], alo: [1, .04, 1, "trex", 1.12], alo2: [.8, .06, 0, "deino", 1.1], parassa: [.9, .05, 0, "glow", .62] };
  FX.trice = FX.diablo = FX.trike; FX.carnot = FX.trexv = FX.trexa = FX.espino = FX.sucho = FX.trex; FX.lagarto = FX.alado = FX.raptor2; FX.titano = FX.bajada = FX.braqui = FX.corito = FX.coriton = FX.glow; FX.anquilo = FX.paqui; FX.quetz = FX.pterinho = FX.ptera; FX.enguia = FX.dimetro = FX.raptor2;
  FX.maquina = q => { tom(q, 1.1, .3, 46, 40, "sawtooth"); chiado(q, 1.1, .3, "lowpass", 240, 120, 2); for (let i = 0; i < 4; i++) { tom(q + i * .24, .1, .2, 130, 60, "square"); chiado(q + i * .24, .12, .2, "bandpass", 900, 400, 2); } }
  FX.finds = q => { [784, 988, 1175, 1568].forEach((f, i) => tom(q + i * .06, .1, .2, f, f, "square")); }; FX.assobio = q => { tom(q, .75, .2, 2200, 320, "sine"); };
  FX.piano = q => { chiado(q, .5, .6, "lowpass", 900, 90, 1); [55, 58, 82, 87, 110, 117, 165, 175, 233, 311, 370].forEach((f, i) => { tom(q + i * .006, 1.5, .13, f, f, "triangle"); tom(q + i * .006, .5, .05, f * 2.01, f * 2, "sawtooth"); }); for (let i = 0; i < 9; i++) tom(q + .12 + i * .05 + Math.random() * .03, .3, .1, 500 + Math.random() * 1600, 480 + Math.random() * 900, "triangle"); };
  FX.tubarao = q => { urro(q, .5, 120, 44, .9); chiado(q, .7, .5, "bandpass", 900, 260, .8); }; FX.tubarao2 = q => { chiado(q, .5, .4, "bandpass", 500, 2200, .9); };
  FX.osso = q => { [310, 470, 620].forEach((f, i) => tom(q + i * .012, .12, .3, f, f * .86, "triangle")); chiado(q, .1, .5, "bandpass", 1100, 420, 2); };
  FX.ambar = q => { [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tom(q + i * .035, .5, .14, f, f, "sine")); chiado(q, .2, .4, "highpass", 3000, 6000, .8); tom(q, .25, .4, 140, 60, "sine"); };
  const mia = (q, v, f0, f1, f2, dur) => { // miado: serra passando por um filtro de boca que abre e fecha
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(f0, q); o.frequency.linearRampToValueAtTime(f1, q + dur * .35); o.frequency.exponentialRampToValueAtTime(f2, q + dur); f.type = "bandpass"; f.Q.value = 3.2; f.frequency.setValueAtTime(700, q); f.frequency.linearRampToValueAtTime(2100, q + dur * .4); f.frequency.linearRampToValueAtTime(800, q + dur); g.gain.setValueAtTime(.0001, q); g.gain.linearRampToValueAtTime(v, q + dur * .18); g.gain.setValueAtTime(v, q + dur * .6); g.gain.exponentialRampToValueAtTime(.001, q + dur); o.connect(f); f.connect(g); g.connect(gS); o.start(q); o.stop(q + dur + .03);
  };
  FX.gato = q => mia(q, .9, 620, 980, 540, .42); FX.gato2 = q => mia(q, .6, 430, 560, 330, .6); FX.tapa = q => { chiado(q, .06, .5, "bandpass", 2400, 900, 1); tom(q, .05, .25, 420, 200, "square"); };
  FX.entrega = q => { chiado(q, .28, .6, "highpass", 1400, 4200, .8); [659, 784, 988, 1319].forEach((f, i) => tom(q + .1 + i * .05, .09, .2, f, f, "square")); }; FX.mini = q => { tom(q, .05, .16, 1500, 2300, "square"); };
  FX.mutante = FX.hibrido; FX.mutante2 = FX.trex; FX.duas = FX.carno = FX.raptor; FX.suzy = FX.compy;
  FX.vidro = q => { for (let i = 0; i < 5; i++) { const t = q + i * .018 + Math.random() * .02; tom(t, .09, .16, 2600 + Math.random() * 2600, 1900, "sine"); } chiado(q, .09, .3, "highpass", 4200, 7000, .8); }; FX.estoura = q => { chiado(q, .22, .7, "highpass", 2400, 6000, .7); for (let i = 0; i < 9; i++) tom(q + .03 + i * .035 + Math.random() * .03, .12, .1, 2200 + Math.random() * 3200, 1500, "sine"); chiado(q + .05, 1.1, .55, "lowpass", 1500, 260, .8); tom(q, .3, .55, 110, 38, "sine"); };
  FX.dilofo = FX.raptor; FX.alo = FX.alo2 = FX.trex; FX.parassa = FX.glow;
  // Jurassic Finds, fases 3 a 10: gravações reais em outra velocidade, sempre misturando de quem é a voz
  Object.assign(VOZ, { espirap: [.85, .07, 0, "raptor", .84], carnoc: [.9, .06, 0, "raptor", .62], paquir: [.95, .06, 1, "trike", .96], mira: [.85, .05, 0, "glow", .56], galim: [.6, .1, 0, "paqui", 1.3], tapej: [.45, .1, 0, "ptera", 1.12], tupan: [1, .05, 1, "ptera", .58], trexc: [1, .04, 1, "trex", .96], trexc2: [.8, .06, 0, "deino", .98],
    lambeo: [.85, .05, 0, "glow", .7], deinoq: [.9, .05, 1, "terizino", .74], elasma: [.75, .05, 0, "glow", .46], irrit: [.95, .06, 1, "deino", 1.2], muta: [1, .06, 1, "hibrido", .72], muta2: [.9, .08, 0, "raptor2", .46], pterab: [.6, .08, 0, "ptera", .84], bauru: [.9, .06, 0, "deino", 1.45], dimetroj: [.7, .08, 0, "raptor2", .62], posto: [1, .05, 1, "deino", .82], posto2: [.8, .06, 0, "raptor2", .4],
    penta: [.95, .05, 1, "trike", .84], kentro: [.8, .07, 0, "paqui", .84], camara: [.8, .05, 0, "glow", .48], ovir: [.6, .12, 0, "paqui", 1.62],
    krono: [1, .05, 1, "deino", .56], krono2: [.9, .05, 0, "dunkle", .7], mawso: [.5, .06, 0, "glow", .38], carnotr: [.95, .06, 1, "trex", 1.42], paquib: [.8, .08, 0, "paqui", 1.08], oxa: [1, .05, 1, "deino", .7], oxa2: [.85, .06, 0, "trex", .84], trexf: [1, .04, 1, "trex", .86], trexf2: [.9, .05, 0, "hibrido", .9], ceratn: [1, .05, 1, "deino", 1.06], ceratn2: [.9, .06, 0, "raptor", .52] });
  for (const n in VOZ) if (!FX[n]) FX[n] = FX[VOZ[n][3]] || FX.trex;
  FX.inflavel = q => { tom(q, .3, .3, 700, 240, "triangle"); tom(q + .06, .26, .16, 1100, 420, "square"); }; FX.trote = q => { tom(q, .07, .4, 130, 60, "sine"); chiado(q, .06, .2, "lowpass", 700, 260, 1); };
  FX.estrondo = q => { tom(q, .9, .9, 120, 28, "sine"); tom(q, .5, .3, 240, 50, "sawtooth"); chiado(q, .5, .4, "lowpass", 1200, 90, 1); };
  FX.areia = q => { chiado(q, .55, .5, "bandpass", 900, 260, .7); chiado(q + .08, .4, .3, "highpass", 2600, 1500, .7); }; FX.cospe = q => { chiado(q, .16, .5, "bandpass", 700, 1900, 1.4); tom(q, .14, .3, 260, 90, "sawtooth"); }; FX.gosma = q => { tom(q, .14, .4, 180, 70, "sine"); chiado(q, .2, .4, "lowpass", 900, 220, 2); };
  FX.onda = q => { chiado(q, 1.8, .5, "lowpass", 260, 1300, .7); chiado(q + .9, 1.3, .4, "bandpass", 1500, 500, .6); }; FX.sirenep = q => { for (let i = 0; i < 2; i++) { tom(q + i * .32, .16, .13, 720, 960, "square"); tom(q + i * .32 + .16, .16, .13, 960, 720, "square"); } };
  FX.garcab = q => { for (let i = 0; i < 2; i++) { tom(q + i * .16, .12, .16, 520, 340, "sawtooth"); chiado(q + i * .16, .12, .16, "bandpass", 1500, 900, 2); } }; FX.macaco = q => { for (let i = 0; i < 5; i++) tom(q + i * .09, .06, .12, 900 + i * 60, 1300 + i * 80, "triangle"); }; FX.tucano = q => { for (let i = 0; i < 3; i++) tom(q + i * .16, .1, .14, 760, 520, "square"); }; FX.periquito = q => { for (let i = 0; i < 6; i++) tom(q + i * .05, .035, .09, 2300 + (i % 2) * 500, 2900, "triangle"); }; FX.capivara = q => { tom(q, .16, .12, 1500, 2300, "sine"); tom(q + .18, .2, .1, 1700, 2500, "sine"); };
  FX.carimbo = q => { tom(q, .22, .9, 110, 38, "sine"); chiado(q, .12, .5, "lowpass", 1500, 260, 1); tom(q + .01, .05, .3, 420, 160, "square"); }; FX.campainha = q => { [1318, 1046].forEach((f, i) => { tom(q + i * .3, .5, .24, f, f, "sine"); tom(q + i * .3, .3, .08, f * 2.76, f * 2.76, "sine"); }); }; FX.buzina = q => { for (const d of [0, .2]) { tom(q + d, .14, .22, 440, 440, "square"); tom(q + d, .14, .18, 554, 554, "square"); } }; FX.papel = q => chiado(q, .16, .3, "highpass", 3000, 5200, .8); FX.esteira = q => { tom(q, .12, .07, 70, 64, "sawtooth"); chiado(q, .1, .06, "bandpass", 1100, 900, 3); };
  FX.risada = q => { for (let i = 0; i < 4; i++) tom(q + i * .13, .09, .2, 300 - i * 14, 220 - i * 12, "sawtooth"); }; FX.corrente = q => { for (let i = 0; i < 6; i++) { tom(q + i * .035, .05, .16, 1900 - i * 120 + Math.random() * 300, 1200, "square"); chiado(q + i * .035, .04, .16, "bandpass", 4200, 3000, 3); } }; FX.jaula = q => { tom(q, .5, .4, 210, 160, "square"); chiado(q, .4, .4, "bandpass", 2400, 900, 2); for (let i = 0; i < 3; i++) tom(q + .1 + i * .08, .16, .14, 820 - i * 90, 700, "triangle"); }; FX.turbina = q => { chiado(q, 2.2, .4, "bandpass", 500, 2600, .7); tom(q, 2.2, .14, 140, 420, "sawtooth"); }; FX.gelo = q => { for (let i = 0; i < 7; i++) tom(q + i * .02, .1, .13, 2600 + Math.random() * 1800, 1600, "triangle"); chiado(q, .25, .5, "highpass", 3200, 2200, .8); };
  FX.corda = q => { for (let i = 0; i < 5; i++) { tom(q + i * .045, .02, .16, 1500 - i * 90, 900, "square"); chiado(q + i * .045, .02, .14, "bandpass", 3200, 2600, 3); } }; // catraca de brinquedo de corda
  FX.mola = q => { for (let i = 0; i < 4; i++) tom(q + i * .05, .07, .26 - i * .05, 260 + i * 150, 620 + i * 190, "triangle"); tom(q, .22, .2, 180, 760, "square"); };
  FX.caixinha = q => { [880, 1047, 1319, 1175, 1047, 988, 880, 659].forEach((f, i) => { tom(q + i * .24, .7, .22, f, f, "sine"); tom(q + i * .24, .3, .07, f * 3.01, f * 3, "sine"); }); }; // a frase do jogo na caixinha: lá dó mi ré
  FX.trenzinho = q => { for (const [t, d] of [[0, .16], [.22, .34]]) for (const f of [740, 932]) tom(q + t, d, .09, f, f * .985, "square"); };
  FX.passinho = q => { chiado(q, .05, .12, "lowpass", 900, 300, 1); };
  FX.deino = FX.mosa = FX.trex; FX.dunkle = FX.splash; FX.troodon = FX.raptor; FX.troodon2 = FX.raptor2; FX.cerato = FX.trike; FX.amarga = FX.braq = FX.archelon = FX.glow; FX.nodo = FX.paqui; FX.dodo = FX.micro = FX.compy; FX.estego = FX.estiraco = FX.trike; FX.para = FX.glow;
  FX.rola = q => { chiado(q, .16, .16, "lowpass", 320, 220, 2); tom(q, .14, .07, 130, 150, "triangle"); }; FX.trilho = q => { chiado(q, .22, .1, "bandpass", 1400, 1200, 3); tom(q, .2, .05, 220, 224, "triangle"); }; FX.bolha = q => { for (let i = 0; i < 4; i++) tom(q + i * .045, .05, .12, 380 + Math.random() * 300, 900, "sine"); }; FX.nada = q => { chiado(q, .28, .28, "lowpass", 900, 260, 1.4); };
   const vozes = {}, tocam = {}, volM = () => silencio ? 0 : OPC.musica / 10 * .5;
  function prepara() { const S = window.SONS || {}; for (const n in S) S[n].forEach(b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ctx.decodeAudioData(u.buffer, a => { (vozes[n] = vozes[n] || []).push(a); }, () => {}); }); }
  function voz(n, t) {
    const v = VOZ[n], l = v && vozes[v[3] || n]; if (!l || !v) return false; const canal = n.startsWith("fala_") ? "fala" : n, a = tocam[canal]; let i = Math.floor(Math.random() * l.length); if (a) { if (l.length > 1 && i === a.i) i = (i + 1) % l.length; a.g.gain.setTargetAtTime(0, t, .03); a.s.stop(t + .2); } // o mesmo bicho não fala por cima de si
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = l[i]; s.playbackRate.value = (v[4] || 1) * (1 + (Math.random() * 2 - 1) * v[1]); g.gain.value = v[0]; s.connect(g); g.connect(gS); s.start(t); const eu = tocam[canal] = { s, g, i }; s.onended = () => { if (tocam[canal] === eu) tocam[canal] = null; };
    if (v[2]) { gM.gain.cancelScheduledValues(t); gM.gain.setTargetAtTime(volM() * .4, t, .05); gM.gain.setTargetAtTime(volM(), t + 1, .45); } return true;
  }
  for (const n in window.SONS || {}) if (n.startsWith("fala_")) { VOZ[n] = [1.15, 0, 1]; FX[n] = () => {}; } // falas da turma (falas_dados.js)
  const ultimo = {};
  return {
    iniciar() {
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination); gM = ctx.createGain(); gS = ctx.createGain(); gM.connect(comp); gS.connect(comp);
      ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.volume(); prepara(); timer = setInterval(agenda, 40); if (atual) comecar(atual);
    },
    volume() { if (!ctx) return; gM.gain.cancelScheduledValues(ctx.currentTime); gM.gain.value = volM(); gS.gain.value = OPC.som / 10 * .75; },
    musica(n) { if (atual === n) return; if (!Trilha.dados[n]) { console.warn("sem música:", n); return; } atual = n; comecar(n); },
    prever(l) { previsto = l.flatMap(n => Trilha.dados[n] ? chaves(Trilha.monta(n)) : []); }, // já deixa pronto o que a próxima fase vai tocar
    jingle(n) { atual = null; comecar("v_" + n); },
    fx(n, espera) { if (!ctx || !FX[n] || OPC.som === 0) return; const t = ctx.currentTime; if (ultimo[n] && t - ultimo[n] < (espera || .05)) return; ultimo[n] = t; try { if (!voz(n, t)) FX[n](t); } catch (e) {} },
    pausar(v) { silencio = v; this.volume(); if (ctx) (v && document.hidden) ? ctx.suspend() : ctx.resume(); },
    tocando: () => atual, estado: () => ({ musica: mu && mu.nome, passo, prontas: Object.keys(bufs).length, fila: fila.length, previsto: previsto.length, separado: !!oper, audio: ctx && ctx.state }), lista: () => ({ musicas: Trilha.lista, fx: Object.keys(FX), vozes: Object.keys(vozes).map(n => n + vozes[n].length) })
  };
})();
