// Trilha tribal: uma música para cada fase, no estilo dos cartuchos de 16 bits. Tudo escrito em texto, sem arquivo de áudio.
// Camada: "instrumento volume lado notas". Percussão: uma letra por passo (X forte, x médio, o fraco, . nada; kits têm letras próprias).
// Melodia: nota*duração (em passos), "-" é silêncio, + junta notas. O que é mais curto que a parte se repete; "=" toca uma vez só.
"use strict";
const Trilha = (() => {
  const KIT = {
    dj: { B: ["djB", 1], b: ["djB", .55], O: ["djO", 1], o: ["djO", .5], S: ["djS", 1], s: ["djS", .45] }, tk: { T: ["taiko", 1], t: ["taiko", .5], R: ["aro", 1], r: ["aro", .45] },
    cg: { L: ["cgL", 1], l: ["cgL", .5], H: ["cgH", 1], h: ["cgH", .5], M: ["cgM", 1], m: ["cgM", .5] }, lg: { A: ["log2", 1], a: ["log2", .5], B: ["log1", 1], b: ["log1", .5] },
    ag: { A: ["agA", 1], a: ["agA", .5], B: ["agB", 1], b: ["agB", .5] }, cu: { A: ["cuiA", 1], B: ["cuiB", 1] }
  }, UM = { X: 1, x: .7, o: .4 };
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, NOMES = ["c", "c#", "d", "d#", "e", "f", "f#", "g", "g#", "a", "a#", "b"];
  const nota = s => { const m = /^([a-g])([#b]?)(-?\d)$/.exec(s); if (!m) throw new Error("nota ruim: " + s); return SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
  const nome = m => NOMES[m % 12] + (Math.floor(m / 12) - 1);
  const acorde = s => { const m = /^([A-G])([#b]?)(m|dim|sus)?$/.exec(s); if (!m) throw new Error("acorde ruim: " + s); const r = SEMI[m[1].toLowerCase()] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0), t = m[3] === "m" || m[3] === "dim" ? 3 : m[3] === "sus" ? 5 : 4, c = m[3] === "dim" ? 6 : 7; return { r, t, c, g: { 1: 0, n: 1, 2: 2, 3: t, 4: 5, 5: c, 6: t === 3 ? 8 : 9, 7: 10, 8: 12, 9: 14, 0: 12 + t, v: -5, w: -2 } }; };
  // arpejo ou baixo: um acorde por compasso, dedilhado pelo desenho (número = grau, "." segura, "-" para)
  const ar = (ac, des, oit) => ac.split(" ").map((s, i) => { const A = acorde(s), D = des.split(" ")[i % des.split(" ").length], r = []; let raiz = 12 * (oit + 1) + A.r; if (A.r > 7) raiz -= 12; for (let k = 0; k < D.length;) { let d = 1; while (k + d < D.length && D[k + d] === ".") d++; r.push((D[k] === "-" || D[k] === "." ? "-" : nome(raiz + A.g[D[k]])) + "*" + d); k += d; } return r.join(" "); }).join(" ");
  const acd = (ac, oit, dur) => ac.split(" ").map(s => { const A = acorde(s); let r = 12 * (oit + 1) + A.r; if (A.r > 7) r -= 12; return [r, r + A.t, r + A.c].map(nome).join("+") + "*" + dur; }).join(" ");
  const x = (s, n) => Array(n).fill(s).join(" ");

  // Músicas que vieram do motor (ficam só as que ainda não ganharam versão nova)
  const M = {
    // ------------------------------------------------ abertura: noite na ilha, tambores longe, coro baixo e a frase do tema

    // ------------------------------------------------ mapa: a pontinha andando pela ilha; leve, com a frase do tema na flauta

    // ------------------------------------------------ 1 laboratório: alarme abafado, coração batendo e tambor grave
    lab: { bpm: 90, div: 4, comp: 16, eco: [3, .46, .38], forma: "IABACB",
      I: [4, "gongo .6 0 =X", "peito .85 0 X.......X.......", "dij .95 0 d2*32 eb2*16 d2*16", "sino .38 .5 a5*2 -*2 eb5*2 -*26", "lg .6 -.4 ................ ......b.......b.", "aro .35 -.5 ................ ............x.x."],
      A: [8, "tk .85 0 T.........T..t.. T.....t...T.....", "peito .5 0 X.......X.......", "lg .65 -.4 A..b....A.b.....", "guizo .35 .5 ....x.......x.x.", "grave .85 0 " + ar("Dm Dm Eb Dm Gm Dm Eb A", "1..1....1.1.....", 2), "marimba .6 -.35 " + ar("Dm Dm Eb Dm Gm Dm Eb A", "1...5...n...5...", 3), "sino .3 .5 a5*2 -*2 eb5*2 -*26",
        "flauta .95 .15 -*16 d5*6 eb5*2 d5*4 a4*4 bb4*12 a4*4 a4*16 g4*6 bb4*2 d5*8 a4*12 -*4 bb4*6 g4*2 eb5*8 c#5*16"],
      B: [8, "surdo .85 0 X..x......X.....", "aro .4 .5 ..x...xx....x...", "maraca .35 .4 x...x.o.x...x.o.", "baixo .8 0 " + ar("Dm Eb Dm Cm Dm Eb F A", "1.......1..5....", 2), "kalimba .75 .35 " + ar("Dm Eb Dm Cm Dm Eb F A", "8.5.3.5.1.5.3.5.", 4), "lg .5 -.5 ....A..b....A.b.", "coro 1 0 d3+a3*16 eb3+bb3*16 d3+a3*16 c3+g3*16 d3+a3*16 eb3+bb3*16 f3+c4*16 e3+a3*16"],
      C: [4, "tk 1 0 T..tT.t.T..tT.tt", "lg .8 -.3 A.bA.b..A.bA.bbb", "hu .8 0 ................ ........X.......", "dij .9 0 d2*4 d2*4 eb2*8", "sino .4 .5 a5*2 -*2 eb5*2 -*10", "guizo .5 .4 X.x.X.x.X.x.X.xx"] },

    // ------------------------------------------------ silêncio antes do tanque estourar: coração cada vez mais perto
    suspense: { bpm: 104, div: 4, comp: 16, eco: [4, .55, .45], forma: "AB",
      A: [2, "peito 1 0 X.......X.......", "dij 1 0 c2*16 db2*16", "sino .5 .4 -*8 g5*4 -*8 ab5*4 -*8", "chuva .5 .3 =X"],
      B: [4, "peito 1 0 X...X...X...X...", "tk .8 0 T.......T....... T.......T...t.t. T...T...T...T.t. T.T.T.T.TtTtTTTT", "dij 1 0 c2*8 db2*8", "coro .9 0 c3+g3*16 db3+ab3*16 d3+a3*16 eb3+bb3*16", "aro .5 .5 x...x...x...x... x...x...x...x... x.x.x.x.x.x.x.x. xxxxxxxxxxxxxxxx"] },

    // ------------------------------------------------ fuga: o mutante vem atrás. Tambor correndo, gritos e a frase do tema na trompa
    fuga: { bpm: 164, div: 4, comp: 16, eco: [3, .18, .13], forma: "IABACB",
      I: [4, "tk 1 0 T.tTt.tTT.tTt.TT", "he 1 0 ............X...", "grave 1 0 " + ar("Em Em Em F", "11.11.11.11.1.n.", 2), "maraca .5 .5 XoxoXoxoXoxoXoxo", "gongo .7 0 =X"],
      A: [8, "tk 1 0 T.tTt.tTT.tTt.TT", "dj .85 -.3 BsOsBsOsBsOsBOOs", "maraca .5 .5 XoxoXoxoXoxoXoxo", "palma .5 .3 ....X.......X...", "grave 1 0 " + ar("Em Em F Em G Em F B", "11.11.11.11.1.8.", 2), "trompa 1 .1 e4*6 f4*2 e4*4 b3*4 e4*4 g4*4 b4*8 c5*6 a4*2 f4*4 c4*4 e4*12 -*4 d4*6 g4*2 b4*4 d5*4 b4*6 g4*2 e4*8 f4*4 a4*4 c5*8 b4*4 a4*4 f#4*4 d#4*4", "coro .5 -.1 " + acd("Em Em F Em G Em F B", 3, 16)],
      B: [8, "tk 1 0 T...T...T..tT.tt", "dj .9 -.3 BsOOsOBsBsOOsOOS", "ag .45 .5 A.A.B.A.A.B.A.BB", "hu .9 0 X.......X.......", "baixo .95 0 " + ar("Am Am Em Em F F B B", "1.81.81.1.81.5.7", 2), "marimba .6 .35 " + ar("Am Am Em Em F F B B", "1585358515853585", 4), "coro 1 0 a3*4 c4*4 e4*8 d4*4 c4*4 a3*8 b3*4 e4*4 g4*8 f4*4 e4*4 b3*8 c4*4 f4*4 a4*8 g4*4 f4*4 c4*8 b3*8 d#4*8 f#4*8 a4*8"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "he 1 0 ....X.......X... ....X...X...X.X.", "ho .8 0 X............... ................", "dij 1 0 e2*8 f2*8", "sino .5 .5 b5*2 f5*2", "maraca .6 .5 XxXxXxXxXxXxXxXx"] },

    // ------------------------------------------------ chefe: compasso manco de 7, como bicho de duas cabeças

    // ------------------------------------------------ 2 mercadinho: um rádio velho toca torto, e a mata lá fora responde com tambor
    mercado: { bpm: 108, div: 4, comp: 16, eco: [2, .3, .2], forma: "IABACB",
      I: [4, "chuva .4 .4 =X", "aco .7 .35 e5*3 g5*3 e5*2 c5*4 g4*4 a4*3 c5*3 e5*2 eb5*8", "clave .4 .4 X..X..X...X.X..."],
      A: [8, "clave .45 .4 X..X..X...X.X...", "reco .35 .5 X.xoX.xoX.xoX.xo", "cg .6 -.3 l..hh.h.l..hh.hh", "baixo .8 0 " + ar("C Am F G C Am Ab G", "1..5..8.1..5..3.", 2), "corda .5 -.4 " + ar("C Am F G C Am Ab G", "-.35-.35-.35-.35", 3),
        "aco .9 .2 e5*3 g5*3 e5*2 c5*4 g4*4 a4*3 c5*3 e5*2 d5*8 f5*3 a5*3 f5*2 c5*4 a4*4 b4*3 d5*3 f5*2 g5*8 e5*3 g5*3 e5*2 c5*4 g4*4 a4*3 c5*3 e5*2 eb5*8 ab4*3 c5*3 eb5*2 ab5*8 g5*6 f#5*2 f5*8"],
      B: [8, "tk .95 0 T...t..T..T.t... T...t..T..T.tttt", "dj .7 -.3 b.sO..s.b.sO.sOs", "guizo .4 .5 X..x..X..x..X.x.", "dij .7 0 c2*32", "marimba .65 .35 " + ar("Cm Cm Db Cm Fm Cm Ab G", "1..5..n.1..5..3.", 3), "grave .8 0 " + ar("Cm Cm Db Cm Fm Cm Ab G", "1.......1...5...", 2), "concha .9 0 c4*6 db4*2 c4*8 g3*12 -*4 ab3*6 f3*2 ab3*8 g3*16 f3*6 ab3*2 c4*8 eb4*8 c4*8 c4*6 ab3*2 eb4*8 d4*8 b3*8"],
      C: [4, "tk 1 0 T..T..T.T..T.TTT", "hu .9 0 ................ ....X.......X...", "aco .5 .5 e5*2 -*6 eb5*2 -*22", "lg .8 -.3 A.bA.b..A.bA.bbb", "maraca .5 .5 X.xoX.xoX.xoXxxx"] },

    // ------------------------------------------------ 3 vale de capim alto: os gigantes passam devagar; coro baixo, flauta e a terra respirando
    capim: { bpm: 74, div: 4, comp: 16, eco: [3, .48, .4], forma: "IABCD",
      I: [4, "mar .5 .3 =X", "surdo .5 0 X.........o.....", "guizo .3 .5 X.......x.......", "coro .8 0 d3+a3*32 e3+b3*16 d3+a3*16", "kalimba .6 .3 -*24 a4*2 d5*2 e5*8 -*20 b4*2 e5*2 f#5*4"],
      A: [8, "surdo .7 0 X.........o.x... X.........o.....", "maraca .3 .5 o...x...o...x.o.", "lg .35 -.4 ......a....b.... ......a...b..b..", "kalimba .6 .35 " + ar("D E G D Bm E G A", "1...5.8...0...5.", 4), "baixo .7 0 " + ar("D E G D Bm E G A", "1.........5.....", 2), "coro .6 0 d3+a3*16 e3+b3*16 g3+d4*16 d3+a3*16 b2+f#3*16 e3+b3*16 g3+d4*16 a2+e3*16",
        "flauta .9 .1 a4*6 d5*2 e5*8 f#5*4 e5*2 d5*2 b4*8 d5*6 e5*2 g5*8 f#5*10 e5*2 -*4 f#5*6 e5*2 d5*4 b4*4 e5*4 g#5*4 b5*8 a5*4 g5*4 d5*4 e5*4 e5*12 -*4"],
      B: [8, "surdo .8 0 X.....x...x..... X.....x...x...o.", "dj .45 -.3 b.....s.o...s... b.....s.o..ss.o.", "maraca .35 .5 x.o.x.o.x.o.x.oo", "lg .45 .4 A..b....a..b....", "baixo .75 0 " + ar("Bm A G D Em Bm C A", "1.....1.5...8...", 2), "marimba .5 .35 " + ar("Bm A G D Em Bm C A", "1...5...8...5...", 3),
        "coroA 1 0 f#4*8 b4*8 c#5*6 b4*2 a4*8 b4*4 d5*8 b4*4 a4*12 f#4*4 g4*8 b4*8 d5*6 c#5*2 b4*8 c5*8 e5*8 c#5*14 -*2", "flauta .6 -.25 -*24 e5*2 f#5*2 a5*4 g5*12 -*12 d5*2 e5*2 f#5*4 -*24 d5*2 e5*2 f#5*4 g5*8 e5*8 a5*8 e5*6 -*2"],
      C: [6, "mar .5 -.3 =X" + ".".repeat(47) + "X", "surdo .55 0 X.............o.", "guizo .3 .5 X.......x.......", "lg .3 -.5 ..........a..b..", "coro .85 0 d3+a3*32 e3+b3*16 c3+g3*16 d3+a3*32", "kalimba .5 .35 " + ar("D D E C D D", "1.....5.....9...", 4), "concha .8 -.25 -*16 a3*6 d4*10 b3*6 e4*10 g3*6 c4*10 a3*14 -*18", "flauta .6 .4 -*64 f#5*6 e5*2 a5*12 -*12"],
      D: [8, "tk .65 0 T.....t...t..... T.....t...t..t.t", "guizo .35 .5 X...x...X...x.x.", "baixo .8 0 " + ar("D E G D Bm E G A", "1.....1.5...8...", 2), "kalimba .6 .35 " + ar("D E G D Bm E G A", "1.5.8.0.8.5.8.5.", 4), "coro .5 .1 " + acd("D E G D Bm E G A", 3, 16), "coroA .8 -.1 f#4*8 a4*8 g#4*8 b4*8 b4*8 d5*8 a4*16 b4*8 d5*8 b4*8 e5*8 d5*8 b4*8 c#5*8 e4*8",
        "flauta 1 .15 a4*6 d5*2 e5*4 f#5*4 g#5*6 f#5*2 e5*4 b4*4 d5*6 e5*2 g5*4 b5*4 a5*12 f#5*4 f#5*6 e5*2 d5*4 f#5*4 g#5*4 b5*8 g#5*4 a5*6 g5*2 d5*8 e5*6 c#5*2 a4*6 -*2"] },

    // ------------------------------------------------ 4 floresta derrubada: a máquina bate ferro sem parar, o baixo teima e a mata canta por cima
    floresta: { bpm: 100, div: 4, comp: 16, eco: [3, .32, .24], forma: "IABDC",
      I: [4, "gongo .8 0 =X", "reco .45 -.5 X...X...X...X...", "sino .9 .4 a2*6 a2*6 d#3*4", "pisao .9 0 X.......X.......", "aro .35 .5 ................ ................ ..x...x...x...x. ..x.x.x.x.x.xxxx", "grave .9 0 -*32 " + ar("Am Bb", "1.1.1.n.1.1.5.n.", 2)],
      A: [8, "tk 1 0 T...t..TT...t.t. T...t..TT..tt.tT", "pisao .7 -.1 ....X.......X...", "reco .35 .5 X..xX..xX..xX.xx", "sino .85 .4 " + ar("Am Am Bb Am Dm Am Bb E", "1.....1.....5...", 3), "grave 1 0 " + ar("Am Am Bb Am Dm Am Bb E", "1.1.1.n.1.1.5.n.", 2), "coro .5 -.15 " + acd("Am Am Bb Am Dm Am Bb E", 3, 16),
        "trompa 1 .1 a3*3 a3*3 c4*2 e4*8 d#4*4 e4*4 c4*4 a3*4 bb3*3 bb3*3 d4*2 f4*8 e4*10 -*6 d4*3 d4*3 f4*2 a4*8 g4*4 e4*4 c4*4 a3*4 bb3*4 d4*4 f4*4 bb4*4 b4*8 g#4*8"],
      B: [8, "tk .95 0 T..t..T..t..T.t.", "dj .65 .3 B.sO.sB.sO.sB.Os", "lg .6 -.4 A..b..A..b..A.b.", "maraca .4 .5 XooXooXooXooXoXo", "sino .6 .5 " + ar("Dm Bb F C Dm Bb E E", "1...........5...", 3), "baixo .95 0 " + ar("Dm Bb F C Dm Bb E E", "1..1..1..1..5.8.", 2), "coroA 1 0 a4*6 f4*2 d4*8 f4*4 d5*8 c5*4 c5*6 a4*2 f4*8 e4*6 g4*6 c5*4 d5*6 c5*2 a4*8 bb4*4 a4*4 f4*4 d4*4 e4*8 g#4*8 b4*14 -*2", "coro .45 .1 " + acd("Dm Bb F C Dm Bb E E", 3, 16)],
      D: [8, "gongo .7 0 =X", "tk 1 0 T.t.T.tTT.t.T.tT", "dj .8 -.3 B.sOB.sOB.sOBOSs", "reco .4 .5 X..xX..xX..xX.xx", "sino .8 .4 " + ar("Cm Cm Db Cm Fm Cm Db E", "1.....1.....5...", 3), "he .75 0 ................ ............X...", "grave 1 0 " + ar("Cm Cm Db Cm Fm Cm Db E", "1.1.1.n.1.1.5.n.", 2), "coro .85 -.15 c4*3 c4*3 eb4*2 g4*8 gb4*4 g4*4 eb4*4 c4*4 db4*3 db4*3 f4*2 ab4*8 g4*10 -*6 f4*3 f4*3 ab4*2 c5*8 bb4*4 g4*4 eb4*4 c4*4 db4*4 f4*4 ab4*8 b4*8 g#4*8",
        "trompa 1 .1 c4*3 c4*3 eb4*2 g4*8 gb4*4 g4*4 eb4*4 c4*4 db4*3 db4*3 f4*2 ab4*8 g4*10 -*6 f4*3 f4*3 ab4*2 c5*8 bb4*4 g4*4 eb4*4 c4*4 db4*4 f4*4 ab4*4 db5*4 e5*8 b4*8"],
      C: [6, "gongo .9 0 =X", "tk 1 0 " + ".".repeat(32) + "T.tT..tTT.tT.ttt".repeat(4), "pisao .9 .2 X...X...X...X...", "sino 1 .5 a2*4 d#3*4 a2*2 a2*2 d#3*4", "reco .5 -.5 X.x.X.x.X.x.XxXx", "aro .5 .5 x..x..x..x..x.x.", "hu .85 0 ................ ........X...X...", "dij .95 0 a1*16 bb1*16"] },

    // ------------------------------------------------ 5 vale alagado: o tambor são os passos do tiranossauro. Longe, perto, em cima, e passa
    alagado: { bpm: 60, div: 4, comp: 16, eco: [2, .5, .42], forma: "IABCD",
      I: [2, "tk .4 0 T.......T.......", "mar .5 .3 =X", "bolha .85 .4 .....X..............X...........", "dij .5 0 f2*32", "pad .45 0 f3+c4*32"],
      A: [6, "tk .9 0 T.......T....... T............... T.......T....... T.......T....... T............... ........t.......", "pisao .8 0 X.......X....... X............... X.......X....... X.......X....... X............... ........x.......", "bolha .8 .5 ...........X.................X..", "lg .35 -.5 ..............b. ......a.........", "kalimba .5 .4 -*2 c5*6 -*2 ab4*6 -*2 b4*14 -*2 db5*6 -*2 ab4*6 -*2 c5*6 -*2 ab4*6 -*2 db5*14 -*8 g4*8",
        "pad .5 -.1 " + acd("Fm Fdim Db Fm Bbm C", 3, 16), "concha .88 -.1 -*4 f3*4 c4*8 b3*6 c4*2 ab3*8 -*4 f3*4 db4*8 c4*6 b3*2 ab3*8 -*4 bb3*4 db4*4 bb3*4 c4*4 g3*4 e3*8"],
      B: [6, "tk 1 0 T.......T......t", "pisao .9 0 X.......X.......", "peito .7 0 ....X.......X...", "aro .3 .5 ..x...x...x...x.", "kalimba .45 .4 -*2 c5*6 -*2 ab4*6 -*2 db5*6 -*2 bb4*6 -*2 c5*6 -*2 ab4*6 -*2 db5*6 -*2 bb4*6 -*2 f5*6 -*2 db5*6 -*2 e5*6 -*2 c5*6", "grave .7 0 " + ar("Fm Gb Fm Gb Bbm C", "1.1.1.1.1.1.1.n.", 2), "coro .8 0 f3+c4*16 gb3+db4*16 f3+c4*16 gb3+db4*16 bb2+f3*16 c3+g3*16",
        "flauta .75 .25 c5*12 db5*4 bb4*12 -*4 c5*4 f5*8 eb5*4 db5*12 bb4*4 f5*4 db5*4 bb4*4 ab4*4 g4*8 e5*8"],
      C: [6, "tk 1 0 T...T...T...T... T...T...T...T... T...T...T...T... T...T...T...T... T...T...T...T... T...T...T.T.TTTT", "pisao .9 0 X...X...X...X...", "dj .8 -.3 B.s.O.s.B.s.O.ss", "guizo .45 .5 X.x.X.x.X.x.X.xx", "ho .8 0 ................ X...............", "grave 1 0 " + ar("Fm Fm Gb Gb Db C", "1.111.1.n.111.1.", 2), "coro .75 -.1 c4+f4*16 c4+f4*16 db4+gb4*16 db4+gb4*16 db4+f4*16 c4+e4*16", "trompa 1 .1 f3*4 c4*10 b3*2 c4*6 db4*2 ab3*8 gb3*4 db4*10 c4*2 db4*6 eb4*2 bb3*8 ab3*4 db4*4 f4*8 e4*8 g4*8"],
      D: [4, "gongo .9 0 =X", "mar .5 .3 =X", "tk .55 0 ................ T............... ........T....... ........t.......", "bolha .85 .4 .........X..........X...........", "pad .55 0 f3+c4*16 f3+b3*16 gb3+db4*16 c3+g3*16", "kalimba .45 .4 -*18 ab4*14 -*10 bb4*8 -*10 g4*4", "flauta .85 .2 -*8 c5*8 b4*6 c5*2 ab4*8 -*4 db5*4 bb4*8 g4*8 e4*4 -*4"] },

    // ------------------------------------------------ 6 aviário gigante: compasso de 10 (3+3+2+2) que não pousa nunca, flauta com eco e cachoeira
    aviario: { bpm: 96, div: 4, comp: 20, eco: [6, .5, .46], forma: "IABCD",
      I: [2, "mar .5 -.4 =X", "chuva .35 .4 =X...................X", "kalimba .6 .3 " + ar("Bm E", "1.5.9.1.5.8.5.9.8.5.", 4), "guizo .3 .5 X.....x.....x...x..."],
      A: [8, "mar .4 -.4 X" + ".".repeat(79), "kalimba .6 .3 " + ar("Bm E Bm A G E F#m Bm", "1.5.9.1.5.8.5.9.8.5.", 4), "baixo .6 0 " + ar("Bm E Bm A G E F#m Bm", "1.....5.....1...5...", 2), "surdo .5 0 X...........x.......", "guizo .35 .5 X.....x.....x...x...", "lg .4 -.4 ......a.....A...b...", "pad .4 0 " + acd("Bm E Bm A G E F#m Bm", 3, 20),
        "flauta .88 -.05 f#5*6 b5*6 a5*4 f#5*4 g#5*12 e5*4 f#5*4 d5*6 f#5*6 e5*4 d5*4 c#5*12 -*8 b4*6 d5*6 g5*4 f#5*4 e5*12 g#5*4 b5*4 a5*6 g#5*2 a5*2 f#5*2 c#5*8 b4*12 -*8"],
      B: [8, "lg .6 -.4 A..b..A..b..A.b.A.bb", "surdo .7 0 X.....x.....X...x...", "maraca .35 .5 x.ox.ox.ox.ox.o.x.oo", "marimba .55 .35 " + ar("G A Bm F#m G A C F#", "1.5.8.3.5.8.1.5.3.5.", 3), "baixo .75 0 " + ar("G A Bm F#m G A C F#", "1.....1.....5...8...", 2), "coroA 1 0 d5*6 b4*6 g4*8 c#5*6 a4*6 e4*8 d5*6 c#5*6 b4*8 a4*12 c#5*8 b4*6 d5*6 b4*8 e5*6 c#5*6 a4*8 g4*6 c5*6 e5*8 c#5*12 a#4*8",
        "flauta .55 .2 -*72 c#5*2 e5*2 f#5*4 -*72 a#4*2 c#5*2 f#5*4"],
      C: [6, "chuva .35 .4 X...................", "mar .5 -.4 X" + ".".repeat(39), "surdo .45 0 X...........o.......", "lg .3 -.5 ..............b...a.", "pad .65 0 g3+b3+f#4*40 c3+g3+e4*40 f#3+c#4+e4*40", "coro .5 0 g3*40 c3+g3*40 f#3+c#4*40", "kalimba .55 .45 -*12 d5*4 b4*4 -*16 f#5*4 -*12 e5*4 g4*4 -*16 e5*4 -*12 a4*4 c#5*4 -*16 f#4*4", "flauta .9 .1 f#5*2 b5*10 -*8 -*6 a5*2 f#5*8 -*4 e5*2 g5*10 -*8 -*6 b4*2 e5*8 -*4 c#5*6 e5*6 a5*8 g#5*12 -*8"],
      D: [8, "tk .7 0 T.....t.....T...t.t.", "cg .5 .3 l..h.hl..h.hl.h.l.hh", "guizo .4 .5 X..x..X..x..X.x.X.x.", "baixo .8 0 " + ar("Bm E Bm A G E F#m Bm", "1.....1.....5...8...", 2), "kalimba .6 .35 " + ar("Bm E Bm A G E F#m Bm", "1.5.9.1.5.8.5.9.8.5.", 4), "coro .85 -.1 f#4*20 e4*12 g#4*8 f#4*12 d4*8 e4*20 d4*12 g4*8 g#4*20 a4*12 f#4*8 f#4*20",
        "flauta 1 .1 f#5*6 b5*6 a5*4 f#5*4 g#5*12 e5*4 f#5*4 d5*6 f#5*6 b5*4 f#5*4 e5*6 a5*2 g#5*2 e5*2 c#5*8 b4*6 d5*6 g5*4 a5*4 b5*12 g#5*4 e5*4 c#5*6 f#5*2 g#5*2 a5*2 f#5*8 b4*14 -*6"] },

    // ------------------------------------------------ 7 garagem: quase silêncio, pingo e lata; a emboscada estoura num galope de tambor em 12
    garagem: { bpm: 150, div: 3, comp: 12, eco: [4, .4, .32], forma: "IQABSCD",
      I: [8, "pad .5 0 c#3+g#3*96", "aro .9 -.6 ............ .....x...... ............ ............ ..x.x....... ............ .........x.. ............", "sino .35 .6 -*30 a5*3 -*39 d5*3 -*21", "bolha .9 .3 ............ ............ ...X........ ............ ............ .......X.... ............ ............", "tamb .8 .5 ............ ............ ............ ........x.o. ............ ............ ............ ..x.........", "lg .8 -.3 ............ ............ ............ ............ ............ ...........b ............ .....b...b..", "surdo .5 0 =X" + ".".repeat(47) + "X"],
      Q: [6, "gongo .6 0 =X", "peito .9 0 X.....X.....", "guizo .45 .5 ............ ....xxxx.... ............ ..xxxxxx.... ............ xxxxxxxxxxxx", "corda .8 -.3 c#3*3 d3*3 c#3*6 -*12 c#3*3 d3*3 e3*6 -*12 c#3*3 d3*3 c#3*3 g3*3 f#3*6 -*6", "coro .6 0 c#3+g#3*24 d3+a3*24 c#3+g3*24", "dij .7 0 c#2*72", "tk .75 0 ............ ............ ............ ............ T.....T..... T..T..tTtTTT"],
      A: [8, "ag .3 .5 A.A.AA.A.A.A", "tk 1 0 T.tT.tT.tTtt", "dj .85 -.3 B.sOssB.sOOs", "maraca .45 .5 XoxXoxXoxXox", "he .8 0 ............ .........X..", "grave 1 0 " + ar("C#m C#m D C#m F#m C#m D G#", "1.11.11.n1.8", 2), "berimbau 1 .1 c#3*2 c#3 e3*2 c#3 d3*2 c#3 g#3*3 c#3*2 c#3 e3*2 c#3 g3*2 f#3 e3*3 d3*2 d3 f#3*2 d3 e3*2 d3 a3*3 c#3*2 c#3 e3*2 d3 c#3*6 f#3*2 f#3 a3*2 f#3 g3*2 f#3 c#4*3 c#3*2 c#3 e3*2 c#3 d3*2 c#3 g#3*3 d3*2 f#3 a3*2 f#3 d4*2 a3 f#3*3 g#3*2 c4 d#4*2 c4 g#3*6"],
      B: [8, "ag .3 .5 A.A.AA.A.A.A", "surdo 1 0 X..x..X.X..x", "cg .8 -.3 L.hH.hL.hHhh", "palma .55 .3 ...X.....X..", "maraca .4 .5 XoxXoxXoxXox", "grave .95 0 " + ar("A B C#m C#m A B D G#", "1.1.5.8.5.3.", 2), "trompa 1 .1 c#4*3 e4*3 a4*6 b4*3 a4*3 f#4*6 g#4*9 e4*3 c#4*12 c#4*3 e4*3 a4*6 d#5*3 b4*3 f#4*6 d5*6 a4*6 g#4*6 c5*6", "coro .5 -.1 " + acd("A B C#m C#m A B D G#", 3, 12)],
      S: [6, "peito .7 0 X...........", "aro .8 -.6 .....x...... ............ ..x.x.......", "tamb .7 .6 ............ ........x.o. ............", "lg .5 .3 ............ ............ ............ .....b...b.. ............ .b..b..b.b.b", "guizo .35 .5 ............ ............ ...xxxx..... ............ ..xxxxx..... ............", "sino .3 .5 -*18 d5*6 -*30 g5*6 -*12", "coro .55 0 c#3+g#3*36 d3+a3*36", "coroA .5 .3 -*12 g#4*9 a4*3 g#4*12 -*12 d5*9 c#5*3 a4*12"],
      C: [8, "tk 1 0 T.....t..T.t T.....t..TTT", "dj .7 -.3 b..s..b.sO.s", "guizo .5 .5 X..x..X..x..", "gongo .7 0 =X", "grave 1 0 " + ar("C#m C#m C#m F#m D C#m D G#", "1..1..1..n.1", 2), "coro .7 -.1 g#3+c#4*24 g#3+c#4*12 a3+c#4*12 a3+d4*12 g#3+c#4*12 a3+d4*12 g#3+c4*12", "trompa 1 .1 c#4*6 d4*3 c#4*3 g#3*12 c#4*6 e4*3 g4*3 f#4*12 d4*6 f#4*3 a4*3 g#4*6 e4*6 d4*6 a4*6 g#4*6 c5*6"],
      D: [8, "ag .3 .5 A.A.AA.A.A.A", "tk 1 0 T.tTtTT.tTtT", "dj .85 -.3 BssOssBsOOsO", "maraca .45 .5 XoxXoxXoxXox", "he .85 0 ............ ......X..X..", "grave 1 0 " + ar("C#m C#m D C#m F#m C#m D G#", "1.11.11.n1.8", 2), "berimbau .75 .2 c#3*2 c#3 e3*2 c#3 d3*2 c#3 g#3*3 c#3*2 c#3 e3*2 c#3 g3*2 f#3 e3*3 d3*2 d3 f#3*2 d3 e3*2 d3 a3*3 c#3*2 c#3 e3*2 d3 c#3*6 f#3*2 f#3 a3*2 f#3 g3*2 f#3 c#4*3 c#3*2 c#3 e3*2 c#3 d3*2 c#3 g#3*3 d3*2 f#3 a3*2 f#3 d4*2 a3 f#3*3 g#3*2 c4 d#4*2 c4 g#3*6", "coroA 1 -.05 g#4*12 e4*6 g4*6 a4*12 g#4*12 c#5*9 a4*3 g#4*12 f#4*6 a4*6 c5*6 d#5*6"] },

    // ------------------------------------------------ 8 rio: bote amarelo na correnteza; mão na pele do tambor, marimba de água e flauta aventureira
    rio: { bpm: 144, div: 4, comp: 16, eco: [3, .22, .18], forma: "IABCAD",
      I: [4, "mar .6 0 =X", "cg 1 -.3 L.hhH.hhL.hMH.hh", "maraca .4 .5 ................ XoxoXoxoXoxoXoxo", "tamb .4 .5 ................ ................ X.xxX.xxX.xxX.xx X.xxX.xxXxxxXxxx", "baixo .8 0 -*32 d2*3 d2*3 d2*2 a2*3 g2*3 f2*2 d2*3 d2*3 d2*2 c2*3 c#2*3 d2*2", "ho .8 0 =" + ".".repeat(56) + "X"],
      A: [8, "surdo .9 0 X.......x.X.X...", "cg 1.15 -.35 L.hhH.hhL.hMH.hh", "dj .95 .3 b.sOs.sOb.sOsOsO", "tamb .35 .5 X.xxX.xxX.xxX.xx", "baixo .9 0 " + ar("Dm F C G Dm F G A", "1..11.5.1..11.8.", 2), "marimba .4 .4 " + ar("Dm F C G Dm F G A", "1.58.51.8.53.585", 3), "marimba 1 -.1 a4*3 d5*3 f5*4 e5*2 d5*4 c5*6 a4*2 c5*4 a4*2 c5*2 g4*3 c5*3 e5*4 d5*2 c5*4 d5*6 b4*2 d5*4 -*4 a4*3 d5*3 f5*4 g5*2 a5*4 a5*4 g5*2 f5*2 c5*4 a4*2 c5*2 b4*3 d5*3 g5*4 f5*2 d5*4 e5*4 a4*4 c#5*4 e5*4", "flauta .62 0 a4*3 d5*3 f5*4 e5*2 d5*4 c5*6 a4*2 c5*8 g4*3 c5*3 e5*4 d5*2 c5*4 d5*12 -*4 a4*3 d5*3 f5*4 g5*2 a5*4 a5*4 g5*2 f5*2 c5*8 b4*3 d5*3 g5*4 f5*2 d5*4 e5*8 c#5*8"],
      B: [8, "tk .95 0 T...t..T..t.T... T...t..T..t.T.tt", "cg 1.1 -.35 L..hH.hhL.hhHMhh", "maraca .45 .5 XoxoXoxoXoxoXoxo", "palma .5 .3 ....X.......X...", "baixo .9 0 " + ar("Bb C Dm Dm Bb C F A", "1...1.1.5...8.5.", 2), "coro .5 -.1 " + acd("Bb C Dm Dm Bb C F A", 3, 16), "trompa .95 .1 d4*4 f4*4 bb4*8 c5*6 bb4*2 g4*8 a4*4 f4*4 d4*4 f4*4 a4*14 -*2 bb4*4 d5*8 c5*4 c5*4 g4*4 e4*8 f4*4 a4*4 c5*8 c#5*8 e5*8"],
      C: [8, "surdo 1 0 " + ".".repeat(32) + "X..x..X.X..x..XX".repeat(6), "dj 1.2 -.4 B.sOsOOS.OsOB.Ss ................", "cg 1.25 .4 ................ L.hH.hHMH.hHL.HH", "maraca .5 .5 XoxoXoxoXoxoXoxo", "hu .85 0 ................ ............X...", "berimbau .85 .1 d3*3 d3*3 eb3*2 d3*3 f3*3 d3*2", "dij .85 0 -*32 d2*32 eb2*16 d2*32 eb2*16", "gongo .5 0 X" + ".".repeat(63)],
      D: [8, "surdo .9 0 X.....x.X.......", "cg .7 -.35 L..h..H.L..h.hH.", "maraca .4 .5 X.xoX.xoX.xoX.xo", "marimba .55 .4 " + ar("G Dm F C G Dm Bb A", "1.5.8.5.0.8.5.3.", 3), "baixo .85 0 " + ar("G Dm F C G Dm Bb A", "1.....1.5.......", 2), "coroA 1 0 b4*6 d5*10 a4*6 f4*2 d4*8 c5*6 a4*10 g4*6 e4*2 c4*8 b4*6 d5*6 b4*4 d5*6 a4*10 bb4*8 d5*8 c#5*8 e4*8", "flauta .5 .15 -*8 g5*4 b5*4 a5*8 f5*8 -*8 f5*4 a5*4 g5*8 e5*8 -*8 g5*4 b5*4 a5*8 f5*8 f5*4 d5*4 bb4*4 d5*4 e5*8 c#5*8"] },

    // ------------------------------------------------ 9 templo: coro antigo e duas marimbas trançadas; cada parte sobe um tom, como a escada
    templo: { bpm: 88, div: 4, comp: 16, eco: [3, .42, .34], forma: "IABCD",
      I: [4, "gongo .9 0 =X" + ".".repeat(31) + "X", "tk .5 0 T...............", "coro .9 0 c3+g3*32 db3+ab3*16 c3+g3*16", "marimba .5 -.4 -*32 ab4*8 db4*8 g4*8 c4*8"],
      A: [8, "gongo .6 0 X" + ".".repeat(31), "tk .6 0 T.......t.....t.", "marimba .6 -.5 " + ar("Cm Ab Fm Gm Cm Db Fm G", "1...8...1...8...", 3), "marimba .5 .5 " + ar("Cm Ab Fm Gm Cm Db Fm G", "..5...3...5...3.", 4), "baixo .7 0 " + ar("Cm Ab Fm Gm Cm Db Fm G", "1.......5.......", 2), "pad .45 0 " + acd("Cm Ab Fm Gm Cm Db Fm G", 3, 16),
        "coro 1 0 c4*6 d4*2 eb4*8 eb4*6 d4*2 c4*8 f4*6 g4*2 ab4*8 g4*12 -*4 g4*6 ab4*2 g4*4 eb4*4 f4*8 db4*8 c4*4 f4*4 ab4*4 c5*4 g4*8 b3*8"],
      B: [8, "surdo .8 0 X.....x.X.......", "dj .5 -.2 b...o...b.o.s...", "guizo .4 .5 X...x...X...x.x.", "marimba .6 -.5 " + ar("Dm Bb Gm A Dm Eb Gm A", "1..8..5.1..8..5.", 3), "marimba .5 .5 " + ar("Dm Bb Gm A Dm Eb Gm A", "..5..3.5..5..3.8", 4), "baixo .8 0 " + ar("Dm Bb Gm A Dm Eb Gm A", "1.....1.5.......", 2), "coroA 1 0 d4*6 e4*2 f4*8 bb4*6 a4*2 f4*8 g4*6 a4*2 bb4*8 a4*12 -*4 a4*6 bb4*2 a4*4 f4*4 bb4*8 g4*8 g4*4 bb4*4 d5*8 c#5*8 a4*8",
        "flauta .7 .25 -*24 bb4*2 d5*2 f5*4 -*8 d5*4 g5*4 a5*8 e5*8 -*24 g5*4 eb5*4 d5*8 g5*8 e5*8 a5*8"],
      C: [8, "gongo .7 0 X" + ".".repeat(31), "tk 1 0 T..tT...T..tT.tt", "guizo .5 .5 X.x.X.x.X.x.X.xx", "marimba .6 -.5 " + ar("Em F Em Am Em C F B", "1.8.5.8.3.8.5.8.", 3), "marimba .5 .5 " + ar("Em F Em Am Em C F B", ".5.3.5.8.5.3.5.8", 4), "baixo .9 0 " + ar("Em F Em Am Em C F B", "1.....1.5...8...", 2), "coroA .8 -.1 b4*16 a4*16 g4*8 b4*8 c5*16 g4*16 g4*16 a4*16 f#4*16",
        "trompa .95 .1 e4*6 f4*2 e4*8 c5*8 a4*8 b4*6 a4*2 g4*8 a4*8 e4*8 e4*6 f4*2 e4*4 b4*4 c5*8 e5*8 f4*4 a4*4 c5*8 b4*8 d#4*8"],
      D: [4, "gongo .9 0 =X", "tk .6 0 T.......t.......", "coro .85 0 e3+b3*16 c3+g3*16 db3+ab3*16 g3+d4*16", "marimba .6 -.5 b4*4 g4*4 e4*4 b3*4 c5*4 g4*4 e4*4 c4*4 ab4*4 f4*4 db4*4 ab3*4 g4*4 d4*4 b3*4 g3*4", "flauta .65 .3 -*8 b4*8 -*8 g5*8 -*8 f5*8 d5*12 -*4"] },

    // ------------------------------------------------ 10 pântano: neblina, sapo e bolha; o baixo rasteja de meio em meio tom
    pantano: { bpm: 54, div: 4, comp: 16, eco: [3, .5, .42], forma: "IABCD",
      I: [2, "maraca .25 .6 o.x.o.o.x.o.o.x.", "reco .75 -.5 ......X.X.............X.X.......", "bolha .9 .4 ...........X...............X....", "dij .85 0 f#2*16 g2*8 f#2*8", "cu .5 .5 ................ .........B......", "surdo .6 0 X..............."],
      A: [4, "surdo .75 0 X.......x..o....", "maraca .25 .6 o.x.o.o.x.o.o.x.", "reco .7 -.5 ..........X.X... ................", "bolha .85 .4 ......X......... ..............X.", "lg .45 .3 ....b.....a.....", "guizo .3 .5 ........x.......", "baixo 1.3 0 f#2*6 g2*2 f#2*4 e2*2 f2*2 f#2*6 g2*2 a2*4 c3*4 f#2*6 g2*2 f#2*4 c#2*4 d2*4 c#2*8 e2*2 f2*2", "flauta .72 .1 -*4 c#4*4 d4*2 c#4*6 a4*6 g4*2 f#4*8 -*4 e4*4 g4*2 f#4*6 d4*4 c#4*12"],
      B: [4, "tk .65 0 T.......t..t.... T.......t...t.t.", "maraca .3 .6 o.x.o.o.x.o.o.xo", "lg .5 .3 ....b.....a..b..", "cu .5 .5 .............A.. ..............B.", "kalimba .45 .45 -*6 c#5*10 -*10 d5*6 -*6 a4*10 -*10 g#4*6", "baixo 1.2 0 f#2*6 g2*2 f#2*4 e2*2 f2*2 g2*8 d2*4 f2*4 f#2*4 c#2*4 e2*8 d2*4 a1*4 c#2*4 f2*4", "coro .8 0 f#3+c#4*16 g3+d4*16 f#3+c#4*8 e3+b3*8 d3+a3*8 c#3+g#3*8", "concha .95 -.15 -*8 c#4*6 d4*2 b3*10 g3*6 a3*6 g3*2 f#3*8 f#3*6 a3*2 g#3*8"],
      C: [4, "tk .95 0 T.....t.T..t..tt", "dj .55 .3 ..s..s..b.s..sss", "guizo .45 .5 X...x...X...x.xx", "hu .6 0 ................ ............X...", "dij .95 0 f#2*32 g2*16 c2*16", "grave .85 0 " + ar("F#m F#m G C", "1.1.1.1.1.1.n.1.", 2), "corda 1.3 -.25 -*4 f#3*2 a3*2 c4*8 -*4 f#3*2 a3*2 d#4*8 -*4 g3*2 b3*2 d4*8 -*4 g3*2 c4*2 e4*8", "flauta .55 .2 c5*8 a4*8 d#5*12 -*4 d5*8 b4*8 g4*8 c5*8"],
      D: [4, "surdo .6 0 X..........o....", "reco .75 -.5 ......X.X.......................", "bolha .9 .4 ...........X...............X....", "cu .45 .5 ................ ......A..B......", "maraca .22 .6 o.x.o.o.x.o.o.x.", "pad .7 0 f#3+a3+c#4*16 e3+g3+c#4*16 e3+b3*16 f3+b3+c#4*16", "sino .35 .5 -*10 c#5*6 -*10 g5*6 -*10 b4*6 -*16", "flauta .62 .2 -*4 c#5*4 d5*2 c#5*6 g4*14 -*2 -*4 b4*4 c5*2 b4*6 g#4*4 f4*8 -*4", "baixo .8 0 f#2*16 -*16 e2*16 c#2*8 e2*4 f2*4"] },

    // ------------------------------------------------ 11 debaixo d'água: tudo longe e lento, sinos de vidro, baleia no búzio e um coração marcando
    mar: { bpm: 66, div: 4, comp: 24, eco: [6, .52, .5], forma: "IABCD",
      I: [2, "mar .8 -.5 =X" + ".".repeat(23) + "X", "peito .6 0 X...........X...........", "bolha .8 .4 .................X.................X............", "pad .7 0 db3+ab3+eb4*48", "sino .4 .4 -*12 ab4*12 -*6 eb5*18"],
      A: [4, "mar .6 -.5 X" + ".".repeat(47), "peito .7 0 X...........X...........", "surdo .45 0 ......o...........o.....", "bolha .75 .5 ...............X................................", "pad .65 0 " + acd("Db Eb Fm Ab", 3, 24), "baixo .7 0 " + ar("Db Eb Fm Ab", "1...........5...........", 2), "kalimba .5 .4 " + ar("Db Eb Fm Ab", "1.....5.....9.....8.....", 4), "sino 1 -.2 ab4*6 c5*6 eb5*12 f5*6 eb5*6 bb4*12 c5*6 ab4*6 g4*12 eb5*18 -*6"],
      B: [4, "mar .6 .5 X" + ".".repeat(47), "peito .7 0 X...........X...........", "surdo .5 0 ......o.....x.....o.....", "lg .3 -.5 ........a...........b...", "baixo .8 0 " + ar("Gb Db Ebm Ab", "1.....1.....5.....1.....", 2), "kalimba .45 .4 " + ar("Gb Db Ebm Ab", "..1...5...8...3...9...5.", 4), "coroA .55 .1 bb4*24 ab4*24 gb4*12 bb4*12 c5*24", "coro .45 -.1 gb3+db4*24 f3+db4*24 gb3+eb4*24 ab3+eb4*24", "concha 1 -.2 -*6 bb3*6 db4*12 ab3*12 f3*12 -*6 gb3*6 bb3*6 db4*6 c4*12 ab3*12"],
      C: [4, "gongo .8 0 =X" + ".".repeat(47) + "X", "tk .7 0 T...........t.....t.....", "peito .9 0 X.....X.....X.....X.....", "dij .8 0 bb1*24 a1*24 bb1*24 c2*24", "grave .75 0 " + ar("Bbm A Bbm C", "1...1...1...1...1...n...", 2), "coro .85 0 bb2+f3*24 a2+e3*24 bb2+gb3*24 c3+g3*24", "sino .45 .4 -*6 e5*6 -*12 -*6 eb5*6 -*12 -*6 e5*6 -*12 -*6 c5*6 -*12", "concha .8 -.3 db4*18 bb3*6 a3*12 c4*12 bb3*6 db4*12 bb3*6 g3*12 e3*12"],
      D: [4, "mar .6 -.4 X" + ".".repeat(47), "peito .7 0 X...........X...........", "surdo .6 0 X.....o...x.X.....o.....", "guizo .3 .5 X.....x.....X.....x...x.", "baixo .8 0 " + ar("Db Eb Fm Ab", "1.....1.....5.....8.....", 2), "kalimba .5 .4 " + ar("Db Eb Fm Ab", "1...5...8...9...8...5...", 4), "coroA .85 .05 f4*12 ab4*12 g4*12 bb4*12 ab4*12 c5*12 c5*18 -*6", "coro .5 -.1 db3+ab3*24 eb3+bb3*24 f3+c4*24 ab3+eb4*24", "sino .95 -.2 ab4*6 c5*6 eb5*12 f5*6 g5*6 bb4*12 ab5*6 eb5*6 c5*12 eb5*18 -*6"] },

    // ------------------------------------------------ 12 cemitério: a mais sombria. Bordão, osso batendo e uma cantiga de ninar com notas faltando
    cemiterio: { bpm: 72, div: 4, comp: 12, eco: [3, .5, .44], forma: "IABCD",
      I: [4, "gongo .9 0 =X", "dij .9 0 b1*24 c2*24", "lg .45 .4 ..........b. ............ ....a..b.... ............", "reco .6 -.5 ............ ......X..... ............ ............", "coro .7 0 b2+f#3*24 c3+g3*24"],
      A: [8, "dij .75 0 b1*72 c2*12 f#2*12", "peito .55 0 X...........", "lg .7 -.4 A.....b....a ......a..b..", "clave .4 .5 ........X... ............", "aro .5 .5 ....x....... ..x.....x...", "reco .55 -.5 ............ ............ ............ ......X.....", "coro .4 0 b2+f#3*72 c3+g3*12 a#2+f#3*12", "kalimba 1 .1 f#4*4 b4*2 d5*4 -*2 c#5*4 b4*2 -*6 d5*4 b4*2 g4*4 -*2 a#4*4 -*8 f#4*4 b4*2 d5*4 -*2 e5*4 d5*2 b4*4 -*2 c5*4 -*2 g4*6 f#4*4 -*8"],
      B: [8, "tk .55 0 T.......t...", "lg .4 -.4 A.....b....a ......a..b..", "aro .3 .5 ....x....... ..x.....x...", "baixo .8 0 " + ar("Bm G Em F# Bm C Em F#", "1.......5...", 2), "coro .75 0 " + acd("Bm G Em F# Bm C Em F#", 3, 12), "kalimba .4 .4 " + ar("Bm G Em F# Bm C Em F#", "....5.....8.", 4), "flauta .8 .1 f#5*6 d5*2 b4*4 d5*6 b4*2 g4*4 e5*6 g5*2 f#5*4 c#5*6 a#4*6 b4*4 d5*4 f#5*4 e5*6 c5*2 g4*4 b4*6 a4*2 g4*4 f#4*12"],
      C: [8, "tk .85 0 T.....t..T..", "lg .85 -.4 A..b.bA..b..", "clave .35 .5 X..X..X.X...", "reco .55 -.5 X.....X..x..", "aro .45 .5 ..x..x..x.xx", "hu .6 0 ............ ............ ............ ......X..X..", "grave .9 0 " + ar("Bm Bm C C Bm Bm C F#", "1..1..1.n...", 2), "marimba .8 .3 " + ar("Bdim Bdim C C Bdim Bdim C F#", "1.35..8.35..", 3), "coro .75 0 b2+f3*24 c3+g3*24 b2+f3*24 c3+g3*12 a#2+f#3*12"],
      D: [8, "gongo .8 0 X" + ".".repeat(47), "tk .9 0 T.......T.tt T.......t...", "lg .5 -.4 A.....b....a ......a..b..", "baixo .9 0 " + ar("Bm G Em F# Bm C F# Bm", "1.....1.5...", 2), "trompa .6 .15 b3*12 g3*12 e3*12 f#3*12 b3*12 c4*12 a#3*12 b3*12", "pad .6 0 " + acd("Bm G Em F# Bm C F# Bm", 3, 12), "coroA 1 0 f#4*4 b4*2 d5*6 d5*4 b4*2 g4*6 e4*4 g4*2 b4*6 a#4*8 -*4 f#4*4 b4*2 d5*6 c5*4 g4*2 e4*6 f#4*6 c#4*6 b3*8 -*4"] },

    // ------------------------------------------------ 12 chefe lagarto: compasso torto de 11, bicho fino que fala pela cuíca
    lagarto: { bpm: 126, div: 4, comp: 11, eco: [3, .3, .24], forma: "IABACDB",
      I: [4, "gongo .8 0 =X", "cu .8 .2 A.....B.... ...........", "tamb .35 .5 x..x..x..x.", "grave .95 0 " + ar("Ebm Ebm Ebm E", "1..1..n..1.", 2), "guizo .4 .5 ........... ........... X..x..X..x. XxxXxxXxxXx"],
      A: [8, "tk .95 0 T..t..T..tt", "dj .7 -.3 B.sO.sB.sOs", "clave .28 .5 X..X..X..X.", "maraca .4 .5 XooXooXooXo", "cu .8 -.2 ........... ......A..B.", "grave 1 0 " + ar("Ebm Ebm E Ebm Abm Ebm E Bb", "1..1..n..8.", 2), "marimba .95 .25 eb4*2 gb4 eb4*2 a4 bb4*3 gb4*2 eb4*2 e4 eb4*2 db4 bb3*5 e4*2 g4 e4*2 bb4 b4*3 g4*2 eb4*2 gb4 f4*2 e4 eb4*5 ab4*2 b4 ab4*2 d5 eb5*3 b4*2 gb4*2 eb4 gb4*2 a4 bb4*5 e4*2 g4 b4*2 g4 e5*3 b4*2 bb4*2 a4 ab4*2 f4 d4*5"],
      B: [8, "surdo .9 0 X..x..X..x.", "lg .7 -.4 A.bA.bA.bAb", "maraca .4 .5 XooXooXooXo", "berimbau .7 .3 " + ar("B B Bb Bb E E F Bb", "1..1..n..1.", 3), "baixo .9 0 " + ar("B B Bb Bb E E F Bb", "1..1..5..8.", 2), "coro .6 -.1 " + acd("B B Bb Bb E E F Bb", 3, 11), "flauta .8 .1 f#5*6 f5*5 d#5*11 f5*6 d5*5 bb4*11 e5*6 g#5*5 b4*11 a4*6 c5*5 d5*6 f5*5"],
      C: [6, "cu .9 0 A..B..A.... ....A..B..A", "tk .9 0 ........... T..T..T..tt", "lg .9 -.4 A.bb.bA.bbb", "clave .35 .5 X..X..X..X.", "he .75 .1 ........... ........... .........X.", "peito .8 0 X.....X....", "dij .95 0 eb2*22 e2*11"],
      D: [8, "tk 1 0 T.tT.tT.tTT", "dj .8 -.3 BssOssBsOOS", "guizo .5 .5 X.xX.xX.xXx", "cu .8 -.2 ........... ......A..B.", "grave 1 0 " + ar("Ebm Ebm E Ebm Abm Ebm E Bb", "1.11.1n.18.", 2), "coro .7 -.15 bb3+eb4*22 b3+e4*11 bb3+eb4*11 b3+eb4*11 bb3+eb4*11 b3+e4*11 bb3+d4*11", "trompa .95 .1 eb4*3 gb4*3 bb4*3 a4*2 gb4*6 eb4*5 e4*3 g4*3 b4*3 bb4*2 gb4*6 f4*5 ab4*3 b4*3 eb5*3 d5*2 bb4*6 gb4*5 e4*3 g4*3 b4*5 bb4*6 d4*5"] },

    // ------------------------------------------------ 13 base à noite: tempestade, todos os tambores juntos e a frase do tema de peito aberto
    base: { bpm: 140, div: 4, comp: 16, eco: [3, .22, .16], forma: "IABCAD",
      I: [4, "chuva .6 .4 =X", "gongo 1 0 =X", "tk 1 0 T..TT..TT..TT.TT", "surdo .9 0 X...X...X...X...", "grave 1 0 " + ar("F#m F#m F#m G", "1.1111.11.1111n.", 2), "he .9 0 ................ ............X..."],
      A: [8, "tk 1 0 T..tT.tTT..tT.TT", "dj .8 -.35 BsOsBOsOBsOsBOOS", "cg .55 .35 LhhHLhhHLhhHLhHH", "maraca .45 .5 XoxoXoxoXoxoXoxo", "grave 1 0 " + ar("F#m F#m D A D G Bm C#", "1.111.1.1.111.8.", 2), "coro .55 -.1 " + acd("F#m F#m D A D G Bm C#", 3, 16), "trompa 1 .1 f#4*12 g4*4 f#4*4 c#4*12 a4*12 b4*4 a4*4 e4*12 d5*12 e5*4 d5*4 b4*12 b4*4 c#5*4 d5*4 f#4*4 c#5*8 f4*8"],
      B: [8, "tk .85 0 T.......T..t.... T.......T...t.tt", "surdo .8 0 X..x..X.X..x..X.", "palma .55 .3 ....X.......X...", "guizo .5 .5 X.x.X.x.X.x.X.xx", "baixo .95 0 " + ar("D E F#m F#m D E A C#", "1..11.1.5..58.5.", 2), "marimba .5 .4 " + ar("D E F#m F#m D E A C#", "1585358515853585", 4), "coroA 1 0 a4*6 f#4*2 d4*8 b4*6 g#4*2 e4*8 c#5*8 a4*4 f#4*4 c#5*14 -*2 d5*6 c#5*2 a4*8 b4*4 e5*8 b4*4 c#5*8 e5*8 c#5*6 b4*2 g#4*8"],
      C: [8, "gongo .8 0 X" + ".".repeat(63), "chuva .5 .4 X" + ".".repeat(63), "tk 1 0 T.TtT.TtT.TtTTTT TtT.TtT.TtT.TTTT", "dj .9 -.4 B.sOsOBS.sOsBOOS", "cg .9 .4 ................ HhLhHhLhHhLhHHLL", "surdo .9 0 X.......X.......", "ho .8 0 X............... ................", "hu .9 0 ................ ....X.......X.X.", "dij .9 0 f#2*16 g2*16", "aro .5 .5 x..x..x...x.x..."],
      D: [8, "gongo .9 0 =X", "tk 1 0 T............... T.......t....... T............... T.......t...t... T...T...T...T... T...T...T..tT.tt T.T.T.T.T.T.T.T. T.TtT.TtTTTTTTTT", "surdo .8 0 " + ".".repeat(64) + "X...X...X...X...".repeat(4), "dj .7 -.3 " + ".".repeat(64) + "b.s.o.s.b.s.o.ssB.sOs.sOB.sOsOss".repeat(2), "guizo .5 .5 X...x...X...x.x.", "grave .95 0 " + ar("Bm F#m G D Bm Em G C#", "1.......5....... 1.......5....... 1.......5....... 1.......5....... 1.1.1.1.1.1.1.1. 1.1.1.1.1.1.1.1. 1.111.1.1.111.1. 1.111.1.1.111.1.", 2), "coro .8 -.1 " + acd("Bm F#m G D Bm Em G C#", 3, 16), "trompa .95 .1 d4*8 f#4*4 b4*4 a4*12 c#4*4 b3*8 d4*4 g4*4 f#4*14 -*2 f#4*8 b4*4 d5*4 e5*8 b4*4 g4*4 d5*8 b4*8 c#5*8 g#4*4 f4*4"] },

    // ------------------------------------------------ luta final: a frase do chefe volta mais grave e mais rápida, vira hino em 4 e termina no tom dela
    final: { bpm: 166, div: 4, comp: 14, eco: [3, .18, .13], forma: "IABCADE",
      I: [4, "gongo 1 0 =X", "tk 1 0 T.tTt.TT.tT.TT", "guizo .5 .5 X.x.X.x.X.X.x.", "grave 1 0 " + ar("Cm Cm Cm Db", "1.11.11.111.n.", 2), "hu 1 0 .............. ......X....... .............. ..X...X...X.X."],
      A: [8, "tk 1 0 T.ttT.TT.tT.tt", "dj .85 -.35 BsOsB.OsOBsOOS", "maraca .5 .5 XoxoXoXoxoXoXo", "he .7 0 .............. ..........X.X.", "grave 1 0 " + ar("Cm Cm Db Cm Fm Cm Db G", "1.11n.11.11.8.", 2), "coro .7 -.15 c4*4 db4*2 c4*4 g3*4 c4*4 eb4*4 g4*6 ab4*4 f4*2 db4*8 c4*10 -*4 f4*4 ab4*2 c5*8 bb4*4 g4*2 eb4*8 db4*4 f4*4 ab4*6 g4*4 f4*2 d4*4 b3*4", "trompa 1 .1 c4*4 db4*2 c4*4 g3*4 c4*4 eb4*4 g4*6 ab4*4 f4*2 db4*8 c4*10 -*4 f4*4 ab4*2 c5*8 bb4*4 g4*2 eb4*8 db4*4 f4*4 ab4*6 g4*4 f4*2 d4*4 b3*4"],
      B: [8, "tk 1 0 T.t.T.t.T.T.Tt", "surdo .8 0 X...X...X.X.X.", "cg .7 -.35 LhhHLhhHLhHhHH", "palma .5 .3 ....X.......X.", "maraca .5 .5 XoxoXoxoXoXoXo", "baixo 1 0 " + ar("Ab Ab Bb Bb Fm Fm G G", "1.11.11.1.5.8.", 2), "marimba .5 .4 " + ar("Ab Ab Bb Bb Fm Fm G G", "15851585158535", 4), "coroA 1 0 c5*4 db5*2 c5*4 ab4*4 c5*8 eb5*6 d5*4 eb5*2 d5*4 bb4*4 f4*8 bb4*6 ab4*4 bb4*2 ab4*4 f4*4 c5*12 -*2 b4*4 c5*2 b4*4 g4*4 d5*8 b4*6"],
      C: [8, "tk 1 0 T..tT.tTT..tT.TT", "dj .8 -.35 B.sOsOBsB.sOsOOS", "guizo .5 .5 X.x.X.x.X.x.X.xx", "grave 1 0 " + ar("Cm Ab Fm Db Cm Ab G", "1.111.1.1.115.8.", 2), "coro .55 -.1 " + acd("Cm Ab Fm Db Cm Ab G", 3, 16), "trompa 1 .1 c4*6 db4*2 c4*4 g4*4 ab4*8 eb4*8 f4*6 g4*2 ab4*4 c5*4 db5*8 ab4*8 c5*6 db5*2 c5*4 g4*4 ab4*4 c5*4 eb5*8 d5*8 b4*8"],
      D: [8, "tk 1 0 T............. T......t...... T............. T......t..t... T......T...... T......T..T.T. T.T.T.T.T.T.T. TtTtTtTTTTTTTT", "peito .9 0 X......X......", "lg .8 .4 A.b.A.b.A.bAbb", "dj .8 -.35 " + ".".repeat(56) + "BsOsBOsOBsOsOO".repeat(4), "hu .9 0 ....X......... ..............", "ho .8 0 .............. .............. .............. X.............", "dij 1 0 c2*28 db2*14 c2*14", "trompa .8 .1 c3*14 db3*14 c3*14 g3*14 c4*14 db4*14 eb4*14 d4*14"],
      E: [8, "gongo .8 0 =X", "tk 1 0 T.tTt.TT.tTtTT", "dj .85 -.35 BsOsB.OsOBsOOS", "maraca .5 .5 XoxoXoXoxoXoXo", "he .7 0 .............. ..........X.X.", "grave 1 0 " + ar("Em Em F Em Am Em Db G", "1.11n.11.11.8.", 2), "coroA .8 -.1 b4*8 g4*6 b4*14 a4*8 c5*6 b4*14 c5*8 e5*6 b4*8 g4*6 ab4*8 db5*6 b4*8 d5*6", "coro .5 .1 " + acd("Em Em F Em Am Em Db G", 3, 14), "trompa 1 .1 e4*4 f4*2 e4*4 b3*4 e4*4 g4*4 b4*6 c5*4 a4*2 f4*8 e4*10 -*4 a4*4 c5*2 e5*8 d5*4 b4*2 g4*8 db5*4 ab4*4 f4*6 g4*4 b4*4 d5*6"] },

    // ------------------------------------------------ fim: sol nascendo no mar. A frase do tema, que o jogo inteiro foi escura, clareia: "mi fá# mi si"
    fimjogo: { bpm: 84, div: 3, comp: 12, eco: [3, .42, .34], forma: "IABC",
      I: [4, "mar .6 -.3 =X" + ".".repeat(23) + "X", "guizo .3 .5 X.....x.....", "coro .7 0 e3+b3*24 a3+e4*12 e3+b3*12", "kalimba .7 .3 " + ar("E E A E", "1..5..8..5..", 4)],
      A: [8, "mar .4 -.4 X" + ".".repeat(47), "surdo .6 0 X.....x.....", "dj .4 -.3 b..o.sb..o.s", "guizo .35 .5 X..x..X..x..", "baixo .75 0 " + ar("E G#m A E A C#m B E", "1.....5.....", 2), "kalimba .6 .35 " + ar("E G#m A E A C#m B E", "1..5..8..5..", 4), "coro .5 -.1 e3+b3*12 g#3+d#4*12 a3+e4*12 g#3+e4*12 a3+e4*12 g#3+c#4*12 f#3+b3*12 g#3+b3*12", "flauta .9 .1 e5*6 f#5*3 e5*3 b4*12 c#5*6 e5*3 f#5*3 g#5*12 a5*6 g#5*3 f#5*3 e5*6 c#5*6 b4*3 e5*3 f#5*6 e5*10 -*2"],
      B: [8, "surdo .75 0 X..x..X..x.x", "dj .55 -.3 B.sO.sb.sO.s", "maraca .35 .5 XooXooXooXoo", "palma .35 .3 ...X.....X..", "lg .4 .4 A..b..A.b.b.", "baixo .8 0 " + ar("A B G#m C#m A E F#m B", "1..1..5..8..", 2), "marimba .55 -.35 " + ar("A B G#m C#m A E F#m B", "1.58.51.58.5", 3), "coroA 1 0 c#5*6 b4*3 a4*3 b4*9 d#5*3 d#5*6 c#5*3 b4*3 g#4*12 a4*3 c#5*3 e5*6 b4*9 g#4*3 a4*6 c#5*3 a4*3 f#4*6 b4*6"],
      C: [8, "mar .5 .4 X" + ".".repeat(47), "tk .7 0 T.....t..t.. T.....t..t.t", "guizo .45 .5 X..x.xX..x.x", "baixo .85 0 " + ar("E G#m A E C D E B", "1..1..5..8..", 2), "kalimba .6 .35 " + ar("E G#m A E C D E B", "1.5.8.0.8.5.", 4), "coroA .85 -.1 b4*12 d#5*12 c#5*6 a4*6 b4*12 c5*6 g4*6 d5*6 a4*6 b4*12 d#5*6 f#4*6", "coro .5 .1 e3+b3*12 g#3+d#4*12 a3+e4*12 g#3+e4*12 g3+e4*12 a3+d4*12 g#3+e4*12 f#3+b3*12", "flauta 1 .1 e5*6 f#5*3 e5*3 b5*12 a5*6 g#5*3 f#5*3 g#5*12 g5*6 e5*3 g5*3 a5*6 f#5*3 a5*3 b5*9 g#5*3 f#5*6 b4*4 -*2"] },

    // ------------------------------------------------ estação suspensa: compasso de 7, marimba que hipnotiza, bipe de monitor, baixo andando e o chamado dos Coritossauros lá embaixo
    estacao: { bpm: 108, div: 4, comp: 28, eco: [6, .42, .34], forma: "IABCD",
      I: [2, "surdo .55 0 X...............x...........", "sino .7 .4 g2*16 d3*12", "aro .45 .5 ....x.......x.......x...x...", "marimba .3 .6 -*6 d6 - d6 -*11 d6 -*7", "pad .5 0 g3+d4*56", "marimba .7 -.25 -*28 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 ab4*2 g4*4"],
      A: [6, "surdo .8 0 X.....x.........X.....x.....", "cg 1.05 -.35 M.mlm.M.m.lm..M.M.mlm.M.m.hh", "aro .75 .5 ....x.......x.......x...x...", "maraca .35 .5 x.ox.ox.x.ox.ox.x.ox.ox.x.oo", "marimba .3 .6 -*6 d6 - d6 -*11 d6 -*7", "sino .65 .4 g2*16 d3*12",
        "baixo 1 0 g2*4 a2*4 bb2*4 d3*4 c3*4 bb2*4 a2*4 g2*4 f2*4 eb2*4 d2*4 eb2*4 f2*4 f#2*4 eb2*4 g2*4 bb2*4 d3*4 bb2*4 g2*4 f2*4 g2*4 bb2*4 d3*4 f3*4 d3*4 bb2*4 g2*4 c3*4 bb2*4 g2*4 eb2*4 f2*4 g2*4 eb2*4 d2*4 f#2*4 a2*4 c3*4 bb2*4 a2*4 f#2*4", "concha .75 -.45 -*40 d3*4 g3*12 -*40 d3*4 ab3*6 g3*6 -*40 d3*4 f#3*12",
        "marimba 1 -.1 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 ab4*2 g4*4 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 eb4*2 d4*4 g4*3 eb4*3 bb4*2 a4*3 eb4*3 g4*2 f4*3 eb4*3 bb4*2 g4*4 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 ab4*2 g4*4 g4*3 eb4*3 c5*2 bb4*3 eb4*3 g4*2 ab4*3 eb4*3 g4*2 f4*4 f#4*3 d4*3 a4*2 c5*3 d4*3 a4*2 g4*3 d4*3 eb4*2 f#4*4"],
      B: [4, "mar .55 -.4 X" + ".".repeat(27), "bolha .85 .4 .................X............................X.........", "surdo .6 0 X...........................", "marimba .28 .6 -*22 d6 - d6 -*3", "cu .6 .5 ............................ ........................A..B", "pad .6 0 g3+bb3+d4*28 ab3+c4+eb4*28 g3+bb3+d4*28 a3+c4+eb4*16 f#3+a3+d4*12", "baixo .85 0 g2*20 d2*8 ab2*20 eb2*8 g2*20 f2*8 eb2*16 d2*12", "kalimba .75 .35 -*12 g4*3 d4*3 bb4*10 -*12 ab4*3 eb4*3 c5*10 -*12 g4*3 d4*3 a4*10 -*8 a4*3 eb4*3 c5*14",
        "concha .9 -.2 -*8 d3*4 g3*10 -*6 -*10 eb3*4 ab3*14 -*8 d3*4 bb3*8 g3*8 -*4 a3*12 f#3*12"],
      C: [6, "gongo .8 0 =X", "tk .88 0 T...............T........... T...............T........... T.......T.......T.......T..t T.......T.......T.......T..t T...T...T...T...T...T...T.tt T.t.T.t.T.t.T.t.TtTtTtTtTTTT", "dj .85 -.35 " + ".".repeat(56) + "B.s.o.s.B.s.o.s.B.s.o.s.B.ss".repeat(2) + "BsOsBsOsBsOsBsOsBsOsBsOsBOOS".repeat(2), "ho .85 0 =" + ".".repeat(112) + "X", "grave 1 0 " + ar("Gm Ab Gm Ab Cm D", "1.......1.......1.....1..... 1.......1.......1.....1..... 1...1.1.1...1.1.1...1.1.n... 1...1.1.1...1.1.1...1.1.n... 1.1.1.1.1.1.1.1.1.1.1.1.1.n. 1.111.1.1.111.1.1.111.1.1.n.", 2),
        "coro .75 -.1 -*56 g3+db4*28 ab3+eb4*28 g3+eb4*28 f#3+c4*28", "trompa .95 .1 -*56 g3*12 ab3*4 g3*12 ab3*12 bb3*4 d4*12 c4*8 eb4*4 g4*16 f#4*8 a4*8 c5*12", "marimba .9 .25 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 ab4*2 g4*4 ab4*3 eb4*3 c5*2 bb4*3 eb4*3 ab4*2 g4*3 eb4*3 c5*2 ab4*4 g4*3 db4*3 bb4*2 db5*3 db4*3 bb4*2 g4*3 db4*3 ab4*2 g4*4 ab4*3 eb4*3 c5*2 d5*3 eb4*3 c5*2 ab4*3 eb4*3 g4*2 ab4*4 c5*3 g4*3 eb5*2 d5*3 g4*3 c5*2 bb4*3 g4*3 eb5*2 c5*4 f#4*3 a4*3 c5*2 eb5*3 c5*3 a4*2 d5*3 c5*3 a4*2 f#4*4"],
      D: [4, "gongo .9 0 =X", "tk .8 0 T.....t.........T.....t..t..", "cg 1.05 -.35 M.mlm.M.m.lm..M.M.mlm.M.m.hh", "maraca .45 .5 X.oxX.oxX.oxX.oxX.oxX.oxX.xx", "marimba .3 .6 -*6 d6 - d6 -*11 d6 -*7", "baixo 1 0 g2*4 a2*4 bb2*4 d3*4 c3*4 bb2*4 a2*4 eb2*4 g2*4 bb2*4 d3*4 bb2*4 g2*4 f2*4 c3*4 bb2*4 g2*4 eb2*4 f2*4 g2*4 eb2*4 d2*4 f#2*4 a2*4 c3*4 bb2*4 a2*4 f#2*4", "coroA .85 .05 d5*12 bb4*4 a4*12 g4*12 bb4*4 d5*12 c5*8 eb5*8 d5*4 c5*8 a4*16 f#4*12",
        "marimba .95 -.15 g4*3 d4*3 bb4*2 a4*3 d4*3 g4*2 f4*3 d4*3 ab4*2 g4*4 g4*3 eb4*3 bb4*2 a4*3 eb4*3 g4*2 f4*3 eb4*3 bb4*2 g4*4 g4*3 eb4*3 c5*2 bb4*3 eb4*3 g4*2 ab4*3 eb4*3 g4*2 f4*4 f#4*3 d4*3 a4*2 c5*3 d4*3 a4*2 g4*3 d4*3 eb4*2 f#4*4"] },

    // ------------------------------------------------ fase completa: roda de tambor em volta do fogo
    festa: { bpm: 112, div: 4, comp: 16, eco: [3, .28, .2], forma: "AB",
      A: [8, "surdo .85 0 X..x..X.X..x..X.", "dj .75 -.3 B.sO.sO.B.sOs.OO", "maraca .5 .5 XoxoXoxoXoxoXoxo", "palma .55 .2 ....X.......X.X.", "lg .5 .4 A..b..A...A.b...", "baixo .85 0 " + ar("Em G D Em C G D Em", "1..1..5.1..5..8.", 2), "marimba .6 -.35 " + ar("Em G D Em C G D Em", "1.5.8.5.3.5.8.5.", 4), "flauta 1 .1 e5*6 f#5*2 e5*4 b4*4 d5*6 b4*2 g4*8 a4*4 d5*4 f#5*8 e5*12 -*4 g5*6 e5*2 c5*8 d5*6 b4*2 g4*8 a4*4 d5*4 f#5*4 a5*4 b5*12 -*4"],
      B: [8, "surdo .85 0 X..x..X.X..x..X.", "cg .8 -.3 L.h.H.hhL.h.H.HH", "maraca .5 .5 XoxoXoxoXoxoXoxo", "palma .55 .2 ....X.......X.X.", "baixo .85 0 " + ar("C G D Em C G D D", "1..1..5.1..5..8.", 2), "kalimba .65 -.35 " + ar("C G D Em C G D D", "1.5.8.5.3.5.8.5.", 4), "coroA 1 0 g4*8 e4*8 d4*8 b3*8 a4*8 f#4*8 g4*12 -*4 c5*8 g4*8 b4*8 d5*8 a4*16 f#4*8 d4*8"] },

    // ------------------------------------------------ fim de jogo: brasa apagando
    derrota: { bpm: 64, div: 4, comp: 16, eco: [3, .5, .4], forma: "A",
      A: [8, "tk .8 0 T.........t.....", "chuva .4 .3 X" + ".".repeat(63), "dij .7 0 e2*32 c2*32 a1*32 b1*32", "pad .55 0 " + acd("Em Em C C Am Am B B", 3, 16), "kalimba .6 -.3 " + ar("Em Em C C Am Am B B", "1...5...8...5...", 4), "flauta 1 .1 e5*6 f5*2 e5*4 b4*20 c5*6 a4*2 g4*4 e4*20 a4*6 c5*2 e5*4 c5*4 a4*16 b4*8 a4*4 f#4*4 d#4*16"] },

    // ------------------------------------------------ vinhetas: tocam uma vez
    v_chefe: { bpm: 104, div: 4, comp: 16, uma: 1, eco: [3, .4, .32], forma: "A", A: [4, "gongo .9 0 =X", "tk 1 0 =T...t...T..tT.TTT", "hu 1 0 =................X.......X.......X", "coro 1 0 =e3+b3*16 g3+d4*16 e3+b3+e4*24", "flauta .9 .2 =-*20 e5*6 f#5*2 e5*4 b5*20", "guizo .5 .4 =X.x.X.x.X.x.X.x.X"] },
    v_derrota: { bpm: 80, div: 4, comp: 16, uma: 1, eco: [3, .44, .34], forma: "A", A: [2, "tk 1 0 =T.....t...t...T", "coro 1 0 =e4*4 d4*4 c4*4 b3+e3*18", "flauta .8 .2 =b4*3 a4*3 g4*2 f4*4 e4*14", "gongo .7 0 =..............X", "dij .7 0 =e2*28"] }
  };

  const CH = ".".repeat(63);
  // Jurassic Finds: a frase do jogo é "lá dó mi ré" em 3+3+2, o passo de tambor de rua. Volta em cada música com outra roupa.
  Object.assign(M, {
    // ------------------------------------------------ abertura: garoa, coração e a frase na kalimba
    titulo: { bpm: 88, div: 4, comp: 16, eco: [3, .42, .34], forma: "IAB",
      I: [4, "gongo .8 0 =X", "chuva .5 .3 X" + CH, "peito .75 0 X...x...........", "dij .9 0 a2*32 f2*16 e2*16", "kalimba .85 .2 -*32 a4*3 c5*3 e5*2 d5*8 a4*3 c5*3 e5*2 g5*8", "cu .4 -.4 ................ ................ ................ ........A...B..."],
      A: [8, "surdo .9 0 X......xX..x....", "tk .6 0 T.....t.....t...", "palma .4 .3 ....x.......x...", "guizo .35 .5 x.oxx.oxx.oxx.ox", "baixo .85 0 " + ar("Am F C G Am F Dm E", "1..1..5.1.......", 2), "marimba .55 -.4 " + ar("Am F C G Am F Dm E", "1..5..8.5..3..5.", 3), "coro .5 0 " + acd("Am F C G Am F Dm E", 3, 16),
        "trompa 1 .1 a3*3 c4*3 e4*2 d4*8 c4*3 a3*3 c4*2 f4*8 e4*3 g4*3 e4*2 c4*8 d4*3 b3*3 d4*2 g4*8 a3*3 c4*3 e4*2 a4*8 g4*3 f4*3 c4*2 a3*8 d4*3 f4*3 a4*2 f4*8 e4*3 g#4*3 b4*2 e4*8"],
      B: [8, "surdo .8 0 X.......x..x....", "lg .6 .4 A..b..A...b.A.b.", "maraca .35 .5 x.o.x.o.x.o.x.oo", "cu .4 -.5 ................ ..A..B....A.B...", "baixo .8 0 " + ar("F G Am Am F G E E", "1.....1.5.......", 2), "kalimba .65 -.3 " + ar("F G Am Am F G E E", "1.5.8.5.3.5.8.5.", 4),
        "flauta 1 .15 a4*3 c5*3 f5*2 e5*8 d5*3 g5*3 f5*2 d5*8 c5*3 e5*3 a5*2 g5*4 e5*4 c5*12 -*4 a5*3 g5*3 f5*2 c5*8 b4*3 d5*3 g5*2 a5*8 g#5*12 e5*4 b4*8 e5*8"] },

    // ------------------------------------------------ mapa: a frase leve, de viagem
    mapa: { bpm: 102, div: 4, comp: 16, eco: [3, .38, .3], forma: "AB",
      A: [8, "surdo .65 0 X.......x..x....", "lg .7 -.4 A..b..A...A.b...", "maraca .35 .5 x..x..x.x..x..x.", "palma .3 .3 ....x.......x...", "baixo .75 0 " + ar("Am F C G Am F G Am", "1..1..5.........", 2), "kalimba .95 .1 a4*3 c5*3 e5*2 d5*8 c5*3 a4*3 c5*2 f5*8 e5*3 g5*3 e5*2 c5*8 d5*3 b4*3 d5*2 g5*8 a4*3 c5*3 e5*2 a5*8 g5*3 f5*3 c5*2 a4*8 b4*3 d5*3 g5*2 f5*8 e5*3 c5*3 a4*10"],
      B: [8, "surdo .65 0 X.......x..x....", "lg .7 -.4 A..b..A..b.A..b.", "cu .4 .4 ................ ..A..B..A...B...", "maraca .35 .5 x..x..x.x..x..x.", "baixo .75 0 " + ar("Dm Am F C Dm Am E E", "1.....1.5.......", 2), "marimba .55 -.35 " + ar("Dm Am F C Dm Am E E", "1..5..8.5..3..5.", 3), "flauta .95 .1 d5*3 f5*3 a5*2 f5*8 e5*3 c5*3 e5*2 a4*8 c5*3 f5*3 a5*2 g5*8 e5*12 -*4 f5*3 d5*3 f5*2 a5*8 c6*3 a5*3 e5*2 c5*8 b4*3 d5*3 e5*2 g#5*8 e5*12 -*4"] },

    // ------------------------------------------------ fase 1, São Paulo: tambor com batida de rua, agogô, cuíca e apito
    sampa: { bpm: 106, div: 4, comp: 16, eco: [3, .3, .22], forma: "IABACB",
      I: [4, "chuva .4 .3 X" + CH, "surdo .95 0 X...x...X..xx...", "palma .55 .3 ....X.......X...", "cu .5 -.4 ................ ..A..B..A...B...", "grave .85 0 " + ar("Am Am F E", "1..1..8.1.....7.", 2)],
      A: [8, "surdo 1 0 X...x..xX..x..x.", "tk .65 0 T.....t.T...t...", "palma .55 .3 ....X.......X..x", "ag .35 .5 A.a.B.a.A.a.B.aa", "guizo .35 -.5 x.oxx.oxx.oxx.ox", "baixo .95 0 " + ar("Am Am F G Am Am F E", "1..1..8.1..5.7..", 2), "marimba .5 -.35 " + ar("Am Am F G Am Am F E", "..5.8...3.5...8.", 3), "coro .45 0 " + acd("Am Am F G Am Am F E", 3, 16),
        "trompa 1 .1 a3*3 c4*3 e4*2 d4*8 c4*3 d4*3 e4*2 a3*8 f4*3 e4*3 d4*2 c4*8 b3*3 d4*3 g4*2 f4*4 d4*4 a3*3 c4*3 e4*2 a4*8 g4*3 e4*3 d4*2 e4*8 f4*3 a4*3 c5*2 b4*4 a4*4 g#4*6 b4*2 e4*8"],
      B: [8, "surdo .85 0 X.......x..x..x.", "lg .7 -.4 A..b..A...b.A.b.", "cu .5 .4 ..A..B....A.B...", "maraca .4 .5 xoxoxoxoxoxoxoxo", "palma .35 .3 ....x.......x...", "baixo .85 0 " + ar("F G Am Am Dm F E E", "1.....1.5....7..", 2), "kalimba .65 -.3 " + ar("F G Am Am Dm F E E", "1.5.8.5.3.5.8.5.", 4),
        "flauta 1 .1 a4*6 c5*2 f5*8 g5*3 f5*3 d5*2 b4*8 c5*3 e5*3 a5*2 g5*4 e5*4 e5*12 -*4 d5*3 f5*3 a5*2 f5*8 a5*3 g5*3 f5*2 c5*8 b4*3 d5*3 g#5*2 e5*8 b4*6 g#4*2 e4*8"],
      C: [4, "surdo 1 0 X.xX..xXX.xX.xxX", "tk .95 0 T.tTt.tTT.tTt.TT", "palma .7 .3 X..X..X...X.X...", "ag .5 .5 A.AB.A.BA.AB.ABB", "apito .45 .4 ................ ..........X.X.X.", "dij .85 0 a2*32 f2*16 e2*16", "he .9 0 ............X..."] },

    // ------------------------------------------------ chefe: pergunta de um lado, resposta do outro, como a dupla
    chefe: { bpm: 146, div: 4, comp: 16, eco: [3, .2, .14], forma: "IABACB",
      I: [4, "gongo .8 0 =X", "surdo 1 0 X..X..X.X..X..X.", "grave 1 0 " + ar("Am Am Bb E", "1.11.11.1.11.7.8", 2), "guizo .5 .5 X.x.X.x.X.x.X.xx", "hu 1 0 ............X..."],
      A: [8, "tk 1 0 T..tT.t.T..tT.tt", "surdo .9 0 X..X..X.X..X..X.", "palma .55 .3 ....X.......X.X.", "ag .4 .5 A.AB.A.BA.AB.A.B", "grave 1 0 " + ar("Am Am Bb Am Dm Am Bb E", "1.11.11.1.11.7.8", 2), "coro .5 0 " + acd("Am Am Bb Am Dm Am Bb E", 3, 16),
        "trompa 1 -.45 a3*3 c4*3 e4*2 d4*8 -*16 d4*3 f4*3 bb4*2 a4*8 -*16 a4*3 f4*3 d4*2 f4*8 -*16 d4*3 f4*3 bb4*2 a4*8 -*16", "flauta 1 .45 -*16 a5*3 g5*3 e5*2 c5*8 -*16 e5*3 c5*3 a4*2 c5*8 -*16 a5*3 g5*3 e5*2 c5*8 -*16 g#5*3 b5*3 e5*10"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .8 -.4 A.bA.bA.A.bA.bAb", "cu .6 .4 A..B..A.A..B..B.", "maraca .5 .5 XoxoXoxoXoxoXoxo", "baixo 1 0 " + ar("F G Am Am F G E E", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("F G Am Am F G E E", "1585358515853585", 4), "coro 1 0 a3+c4*12 c4+f4*4 b3+d4*12 d4+g4*4 c4+e4*16 a3+e4*16 a3+c4*12 c4+f4*4 b3+d4*12 d4+g4*4 b3+e4*16 g#3+e4*16"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ....X.......X...", "ho .8 0 X...............", "apito .4 .4 ................ ........X.X.XXX.", "dij 1 0 a2*8 bb2*8"] },

    // ------------------------------------------------ fase 2, galeria dos brinquedos: caixinha de música em três tempos, tique-taque, corda de brinquedo e a mata entrando por baixo
    galeria: { bpm: 126, div: 4, comp: 12, eco: [4, .42, .34], forma: "IABACB",
      I: [4, "clave .3 .5 X...o...o...", "gongo .4 0 =X", "kalimba .9 .25 a5*4 c6*4 e6*4 d6*12 -*12 -*12", "sino .3 .4 -*24 e6*4 c6*4 a5*4 g#5*12", "reco .3 -.5 ............ ............ x.x.x.x.xxxx ............"],
      A: [16, "clave .28 .5 X...o...o...", "surdo .6 0 X........... X.......x...", "maraca .25 -.5 ....x...x...", "lg .4 -.4 ............ ......b.a..b ............ ....a..b..a.", "baixo .8 0 " + ar("Am Dm Am E Dm Am E E Am Dm Am F Dm E Am Am", "1........... 1.......5...", 2), "marimba .45 -.35 " + ar("Am Dm Am E Dm Am E E Am Dm Am F Dm E Am Am", "....5...8...", 3), "coro .4 0 " + acd("Am Dm Am E Dm Am E E Am Dm Am F Dm E Am Am", 3, 12),
        "kalimba 1 .2 a5*4 c6*4 e6*4 d6*12 c6*4 b5*4 a5*4 e5*12 f5*4 a5*4 d6*4 c6*12 b5*4 d6*4 g#5*4 e5*8 -*4 a5*4 c6*4 e6*4 d6*8 e6*2 f6*2 e6*4 c6*4 a5*4 f5*12 d6*4 c6*4 b5*4 a5*4 g#5*4 b5*4 a5*12 -*12", "sino .28 .45 a5*12 d6*12 a5*12 e6*12 f5*12 e6*12 g#5*12 b5*12 a5*12 d6*12 e6*12 c6*12 d6*12 b5*12 a5*4 c6*4 e6*4 d6*4 c6*4 a5*4"],
      B: [16, "tk .8 0 T.....t...t. T.....T..t..", "dj .5 -.35 b...s...s.s. b..os...s.oo", "guizo .35 .5 x...x.x.x...", "reco .35 -.5 X...x.x.x.x.", "baixo .85 0 " + ar("Dm Dm A A Dm Gm A Dm Bb F Gm Dm Bb E E E", "1.....1.5...", 2), "corda .5 .35 " + ar("Dm Dm A A Dm Gm A Dm Bb F Gm Dm Bb E E E", "1.5.8.5.3.5.", 3), "coro .6 0 " + acd("Dm Dm A A Dm Gm A Dm Bb F Gm Dm Bb E E E", 3, 12),
        "flauta 1 .1 d5*6 f5*6 a5*8 g#5*4 g5*4 e5*4 c#5*4 a4*12 d5*6 f5*6 bb5*8 a5*4 g5*4 f5*4 e5*4 d5*12 f5*4 d5*4 bb4*4 c5*8 f5*4 bb4*4 d5*4 g5*4 f5*8 d5*4 bb4*6 d5*6 e5*12 g#4*6 b4*6 e5*8 -*4"],
      C: [8, "clave .35 .5 X.o.o.o.o.o.", "surdo .8 0 X.....X..x.. X...X...X.xx", "lg .7 -.4 A.bA..A.bA.b", "reco .5 .5 X.xoX.xoX.xo", "cu .45 -.4 ............ A..B....A.B.", "guizo .4 .4 ....x.x.x...", "dij .7 0 a2*24 bb2*12 e2*12", "kalimba .7 .2 a5*4 -*8 -*12 c6*4 -*8 -*12 e6*4 -*8 d6*4 -*8 g#5*4 b5*4 d6*4 e6*12"] },

    // ------------------------------------------------ chefe da galeria: a caixinha de música dispara e os tambores correm atrás, em doze
    chefe2: { bpm: 152, div: 3, comp: 12, eco: [3, .22, .16], forma: "IABACB",
      I: [4, "gongo .8 0 =X", "surdo 1 0 X..X..X..X..", "grave 1 0 " + ar("Am Am Bb E", "1.11.11.18.7", 2), "kalimba .8 .3 a5*3 c6*3 e6*3 d6*3 a5*3 c6*3 e6*3 f6*3 bb5*3 d6*3 f6*3 e6*3 g#5*3 b5*3 d6*3 e6*3", "hu 1 0 ............ .........X.."],
      A: [8, "tk 1 0 T..T.tT.tT.t T..T.tT.tTtt", "surdo .9 0 X..X..X..X..", "palma .55 .3 ...X.....X..", "ag .4 .5 A.bB.aA.bB.b", "maraca .4 -.5 XoxXoxXoxXox", "grave 1 0 " + ar("Am Am Bb Am F Am Bb E", "1.11.11.18.7", 2), "coro .5 0 " + acd("Am Am Bb Am F Am Bb E", 3, 12),
        "trompa 1 .1 a3*3 c4*3 e4*6 d4*6 c4*3 a3*3 bb3*3 d4*3 f4*6 e4*9 -*3 f4*3 a4*3 c5*6 b4*6 a4*3 e4*3 f4*3 d4*3 bb3*6 b3*3 e4*3 g#4*6"],
      B: [8, "tk .95 0 T.....T..t.. T..T..T.tTtt", "dj .7 -.35 b.sO.sb.sO.O", "guizo .5 .5 X.xX.xX.xX.x", "baixo 1 0 " + ar("Dm Dm Am Am Bb F E E", "1.81.81.15.7", 2), "marimba .6 -.35 " + ar("Dm Dm Am Am Bb F E E", "158358158358", 4), "coro 1 0 d4+f4*12 f4+a4*12 e4+a4*12 c4+e4*12 d4+f4*12 c4+f4*12 b3+e4*12 g#3+b3*12", "sino .4 .4 a5*3 d6*3 f6*6 e6*12 a5*3 c6*3 e6*6 d6*12 bb5*3 d6*3 f6*6 e6*6 c6*6 b5*3 d6*3 g#6*6 e6*12"],
      C: [4, "tk 1 0 TtTTtTTtTTtT", "surdo 1 0 X.XX.XX.XX.X", "he 1 0 ............ .........X..", "ho .8 0 X...........", "dij 1 0 a2*12 bb2*12", "kalimba .7 .3 a5*1 c6*1 e6*1 a5*1 c6*1 e6*1 bb5*1 d6*1 f6*1 bb5*1 d6*1 f6*1"] },

    // ------------------------------------------------ fase 3, convenção: festa eletrônica com tambor de aço, palma e a mata batendo por baixo
    conv: { bpm: 142, div: 4, comp: 16, eco: [3, .3, .22], forma: "IABACB",
      I: [4, "surdo .9 0 X...X...X...X...", "palma .6 .3 ....X.......X..x", "guizo .4 -.5 ..x...x...x...x.", "apito .4 .4 ................ ................ ................ X.X.X.XXX.......", "grave .8 0 " + ar("Am F Dm E", "1.81.81.1.81.5.7", 2)],
      A: [8, "surdo 1 0 X...X...X...X..x", "palma .6 .3 ....X.......X...", "guizo .4 -.5 x.xox.xox.xox.xo", "ag .3 .5 A.a.B.a.A.a.B.ab", "baixo 1 0 " + ar("Am Am F G Am Am Dm E", "1.81.81.1.81.5.7", 2), "marimba .4 -.4 " + ar("Am Am F G Am Am Dm E", "..5...8...5...3.", 4), "coro .35 0 " + acd("Am Am F G Am Am Dm E", 3, 16),
        "aco 1 .12 a4*3 c5*3 e5*2 d5*4 c5*2 a4*2 -*4 g4*2 a4*2 c5*2 a4*6 a4*3 c5*3 f5*2 e5*4 c5*4 d5*3 b4*3 g4*2 b4*8 a4*3 c5*3 e5*2 d5*4 c5*2 e5*2 g5*3 e5*3 d5*2 c5*8 f5*3 e5*3 d5*2 a4*4 f4*4 e5*3 d5*3 b4*2 g#4*8"],
      B: [8, "tk .9 0 T..t..T.T..t.tT.", "surdo .7 0 X.......X..X....", "lg .7 -.4 A..b..A.b.A..b..", "palma .5 .3 ....X.......X.X.", "guizo .35 .5 x.oxx.oxx.oxx.ox", "baixo 1 0 " + ar("F G Am Em F G E E", "1..1..8.1..5.7..", 2), "corda .5 -.3 " + ar("F G Am Em F G E E", "1.5.8.5.3.5.8.5.", 4), "coro .5 0 " + acd("F G Am Em F G E E", 3, 16),
        "trompa 1 .1 a3*3 c4*3 f4*2 e4*8 b3*3 d4*3 g4*2 f4*8 e4*6 c4*2 a4*8 g4*6 e4*2 b3*8 a3*3 c4*3 f4*2 a4*8 b4*6 g4*2 d4*8 e4*3 g#4*3 b4*2 e5*8 -*4 e4*4 g#4*4 b4*4"],
      C: [4, "tk 1 0 T.tTt.tTT.tTt.TT", "lg .9 -.3 A.bA.b..A.bA.bbb", "cu .5 .4 ..A..B....A.B...", "he .9 0 ............X...", "dij .9 0 a2*32 f2*16 e2*16", "palma .6 .3 X..X..X...X.X...", "apito .4 .4 ................ ........X.X.XXX."] },

    // ------------------------------------------------ chefe do palco: show de rock com tambor
    chefe3: { bpm: 154, div: 4, comp: 16, eco: [3, .22, .16], forma: "IABACB",
      I: [4, "gongo .8 0 =X", "surdo 1 0 X.X.....X.X..X..", "palma .7 .2 ....X.......X...", "grave 1 0 " + ar("Em Em G A", "1.11..1.81..7.5.", 2), "corda .8 -.35 " + ar("Em Em G A", "1.11..1.81..7.5.", 3)],
      A: [8, "surdo 1 0 X.X..X..X.X..X.x", "palma .65 .2 ....X.......X...", "guizo .5 .5 X.x.X.x.X.x.X.xx", "grave 1 0 " + ar("Em Em G A Em Em C B", "1.11..1.81..7.5.", 2), "corda .85 -.4 " + ar("Em Em G A Em Em C B", "1.51..5.81..5.3.", 3), "coro .45 0 " + acd("Em Em G A Em Em C B", 3, 16),
        "trompa 1 .1 e4*3 g4*3 b4*2 a4*8 g4*3 e4*3 d4*2 e4*8 d4*3 g4*3 b4*2 d5*8 c#5*6 a4*2 e4*8 e4*3 g4*3 b4*2 a4*8 b4*3 g4*3 e4*2 b4*8 c5*6 b4*2 g4*8 b4*3 a4*3 f#4*2 d#4*8"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "surdo .8 0 X.......X.......", "lg .8 -.4 A.bA.bA.A.bA.bAb", "palma .5 .3 ..X...X...X...X.", "baixo 1 0 " + ar("C D Em Em C D B B", "1.81.81.1.81.5.7", 2), "marimba .5 -.35 " + ar("C D Em Em C D B B", "1585358515853585", 4), "coroA .9 0 e4+g4*12 g4+c5*4 f#4+a4*12 a4+d5*4 g4+b4*16 e4+b4*16 e4+g4*12 g4+c5*4 f#4+a4*12 a4+d5*4 d#4+b4*16 f#4+b4*16"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ....X.......X...", "ho .8 0 X...............", "corda .8 .3 e3*2 e3*2 g3*2 e3*2 a3*2 g3*2 e3*2 d3*2", "dij 1 0 e2*32"] },

    // ------------------------------------------------ fase 4, praia do Rio: samba macio, violão, cuíca e onda do mar
    praia: { bpm: 112, div: 4, comp: 16, eco: [3, .34, .26], forma: "IABACB",
      I: [4, "mar .7 0 X...............................", "surdo .7 0 ........X......x", "tamb .5 .4 x.x.xx.x.x.x.xx.", "corda .8 -.3 " + ar("Dm G Dm A", "1..5..8.5..3..5.", 3)],
      A: [8, "mar .5 0 X" + ".".repeat(63), "surdo .95 0 x.......X......x", "tamb .5 .4 x.x.xx.x.x.x.xx.", "guizo .35 -.5 xoxxxoxxxoxxxoxx", "ag .28 .5 A.A..B.B.A..B.B.", "baixo .9 0 " + ar("Dm G Dm A Bb F Gm A", "1.....5.8.....5.", 2), "corda .75 -.35 " + ar("Dm G Dm A Bb F Gm A", "1..5..8.5..3..5.", 3), "pad .3 0 " + acd("Dm G Dm A Bb F Gm A", 3, 16),
        "flauta 1 .15 d5*3 f5*3 a5*2 g5*8 b4*3 d5*3 g5*2 f5*8 f5*3 e5*3 d5*2 a4*8 c#5*3 e5*3 a5*2 g5*8 f5*3 d5*3 bb4*2 d5*8 c5*3 a4*3 c5*2 f5*8 g5*3 bb5*3 a5*2 g5*4 f5*4 e5*6 c#5*2 a4*8"],
      B: [8, "surdo .95 0 x.......X..x....", "tamb .55 .4 x.xx.x.xx.xx.x.x", "cu .5 -.4 ..A..B....A.B...", "guizo .35 .5 xoxxxoxxxoxxxoxx", "palma .3 .3 ....x..x....x...", "baixo .9 0 " + ar("Gm C F Bb Gm A Dm Dm", "1.....5.8.....5.", 2), "corda .7 .35 " + ar("Gm C F Bb Gm A Dm Dm", "1.5.8.5.3.5.8.5.", 3), "coro .5 0 " + acd("Gm C F Bb Gm A Dm Dm", 3, 16),
        "trompa .9 .05 bb3*3 d4*3 g4*2 f4*8 e4*3 g4*3 c5*2 bb4*8 a4*6 f4*2 c4*8 d4*3 f4*3 bb4*2 a4*8 g4*3 bb4*3 d5*2 bb4*8 a4*3 g4*3 e4*2 c#4*8 d4*3 f4*3 a4*2 d5*8 d5*12 -*4"],
      C: [4, "surdo 1 0 X.xX..xXX.xX.xxX", "tk .8 0 T.tTt.tTT.tTt.TT", "tamb .7 .4 x.xxx.xxx.xxx.xx", "cu .6 -.4 A.B.A.B.A.BBA.B.", "ag .5 .5 A.AB.A.BA.AB.ABB", "apito .45 .3 ................ ..........X.X.X.", "he .8 0 ............X..."] },

    // ------------------------------------------------ chefe da areia: compasso torto de sete, nada fica no lugar
    chefe4: { bpm: 144, div: 4, comp: 14, eco: [4, .3, .24], forma: "IABACB",
      I: [4, "gongo .9 0 =X", "pisao .9 0 X.....X...X...", "grave 1 0 " + ar("Dm Eb Dm Eb", "1.1.7.1.1.4.7.", 2), "berimbau .7 -.3 d3*4 d3*2 eb3*4 d3*4", "hu 1 0 .............. ..........X..."],
      A: [8, "tk 1 0 T..tT.T..tT.tt", "pisao .8 0 X.....X...X...", "guizo .5 .5 X.x.X.X.x.X.xx", "grave 1 0 " + ar("Dm Dm Eb Dm Gm Dm Eb A", "1.1.7.1.1.4.7.", 2), "coro .55 0 " + acd("Dm Dm Eb Dm Gm Dm Eb A", 3, 14), "berimbau .6 -.35 " + ar("Dm Dm Eb Dm Gm Dm Eb A", "1...8.1...8.7.", 3),
        "trompa 1 .1 d4*3 f4*3 a4*2 ab4*6 g4*3 f4*3 eb4*2 d4*6 bb4*3 g4*3 eb4*2 bb3*6 a3*3 d4*3 f4*2 a4*6 bb4*3 a4*3 g4*2 d4*6 f4*3 a4*3 d5*2 a4*6 bb4*3 g4*3 eb4*2 g4*6 e4*3 c#4*3 a3*8"],
      B: [8, "dj .9 0 B..sb.B.s.B.ss", "lg .8 -.4 A.bA..A.bA.b.b", "cu .6 .4 A...B.A...B.A.", "maraca .5 .5 XoxoXoXoxoXoxo", "baixo 1 0 " + ar("Bb A Dm Dm Bb A Eb A", "1.8.1.1.8.1.5.", 2), "marimba .6 -.35 " + ar("Bb A Dm Dm Bb A Eb A", "15853815853815", 4), "coroA .9 0 d4+f4*8 f4+bb4*6 c#4+e4*8 e4+a4*6 d4+a4*14 f4+a4*14 d4+f4*8 f4+bb4*6 c#4+e4*8 e4+a4*6 eb4+g4*14 e4+a4*14"],
      C: [4, "tk 1 0 TtTtT.TtTtTtTT", "pisao 1 0 X.X.X.X.X.X.XX", "ho .9 0 X.............", "he .9 0 .............. ..........X...", "dij 1 0 d2*14 eb2*14"] },

    // ------------------------------------------------ fase 5, Jardim Botânico: três por quatro, flauta e kalimba, passarinho e folha
    jardim: { bpm: 104, div: 4, comp: 12, eco: [4, .42, .34], forma: "IABACB",
      I: [4, "chuva .25 .4 X" + ".".repeat(47), "kalimba .9 .25 g4*2 b4*2 d5*2 g5*6 f#5*2 d5*2 a4*2 d5*6 e5*2 g5*2 b5*2 e5*6 d5*12", "sino .25 .5 -*24 b5*6 g5*6 a5*12"],
      A: [16, "surdo .5 0 X.......x...", "maraca .3 -.5 x.o.x.o.x.oo", "lg .4 -.4 ..a...b...a.", "ag .2 .5 A.....b...a.", "baixo .75 0 " + ar("G D Em C G D Am D G Bm C G Am C D G", "1.....5.....", 2), "marimba .5 -.35 " + ar("G D Em C G D Am D G Bm C G Am C D G", "1.5.8.5.3.5.", 3), "pad .3 0 " + acd("G D Em C G D Am D G Bm C G Am C D G", 3, 12),
        "flauta 1 .15 b4*3 d5*3 g5*6 f#5*4 e5*2 d5*6 e5*3 g5*3 b5*6 a5*4 g5*2 e5*6 d5*3 g5*3 b5*6 a5*3 f#5*3 d5*6 c5*3 e5*3 a5*6 f#5*12 b5*3 g5*3 d5*6 f#5*3 d5*3 b4*6 e5*3 c5*3 g4*6 d5*12 e5*3 c5*3 a4*6 g5*3 e5*3 c5*6 a5*3 f#5*3 d5*6 g5*12"],
      B: [16, "tk .6 0 T.....t.t...", "dj .5 -.3 b...s.b.s.s.", "guizo .3 .5 x.oxx.x.oxx.", "cu .3 .4 ............ ..A...B.A...", "baixo .8 0 " + ar("Em C G D Em C Am B C D G Em Am C D D", "1.....5.8...", 2), "corda .55 .3 " + ar("Em C G D Em C Am B C D G Em Am C D D", "1.5.8.5.3.5.", 3), "coro .4 0 " + acd("Em C G D Em C Am B C D G Em Am C D D", 3, 12),
        "kalimba 1 .2 e5*3 g5*3 b5*6 c6*4 b5*2 g5*6 d5*3 g5*3 b5*6 a5*12 g5*3 e5*3 b4*6 c5*3 e5*3 g5*6 a5*4 e5*2 c5*6 d#5*6 f#5*6 e5*3 g5*3 c6*6 a5*3 f#5*3 d5*6 b5*3 g5*3 d5*6 e5*12 c5*3 e5*3 a5*6 g5*3 e5*3 c5*6 f#5*3 a5*3 d6*6 d5*12"],
      C: [8, "surdo .7 0 X.....X...x.", "lg .7 -.4 A.bA..A.bA.b", "reco .3 .5 X.x.x.X.x.x.", "maraca .4 .5 xoxoxoxoxoxo", "dij .7 0 g2*24 e2*24 c3*24 d2*24", "sino .3 .4 g5*6 b5*6 d6*12 e5*6 g5*6 b5*12 c5*6 e5*6 g5*12 a5*6 f#5*6 d5*12"] },

    // ------------------------------------------------ chefe do lago: passo pesado na água
    chefe5: { bpm: 132, div: 4, comp: 16, eco: [3, .32, .24], forma: "IABACB",
      I: [4, "gongo .9 0 =X", "pisao 1 0 X.....X.X.......", "bolha .6 .4 ....X.......X...", "grave 1 0 " + ar("Em Em F B", "1..1..1.7..5....", 2), "hu .9 0 ............X..."],
      A: [8, "pisao 1 0 X.....X.X.....x.", "tk .85 0 T..t..T.t.T..t.t", "bolha .5 .4 ....X.......X...", "maraca .4 -.5 x.xox.xox.xox.xo", "grave 1 0 " + ar("Em Em F Em Am Em F B", "1..1..1.7..5....", 2), "coro .5 0 " + acd("Em Em F Em Am Em F B", 3, 16),
        "trompa 1 .1 e4*3 g4*3 b4*2 a4*8 g4*4 f#4*4 e4*8 f4*3 a4*3 c5*2 b4*8 g4*3 e4*3 b3*2 e4*8 a4*3 c5*3 e5*2 d5*8 b4*3 g4*3 e4*2 b4*8 c5*3 a4*3 f4*2 a4*8 b4*6 a4*2 f#4*4 d#4*4"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .8 -.4 A.bA.bA.A.bA.bAb", "reco .4 .5 X.xxX.xxX.xxX.xx", "baixo 1 0 " + ar("C D Em Em Am C B B", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("C D Em Em Am C B B", "1585358515853585", 4), "concha .8 .2 e4*12 g4*4 f#4*12 a4*4 g4*16 e4*16 a4*12 c5*4 b4*12 g4*4 f#4*16 d#4*16"],
      C: [4, "pisao 1 0 X.X.X.X.X.X.XXXX", "tk 1 0 TtTtTtTtTTtTTtTT", "he 1 0 ....X.......X...", "bolha .7 .4 X..X..X.X..X..X.", "dij 1 0 e2*32 f2*16 b1*16"] },

    // ------------------------------------------------ feira da Glória: chorinho de domingo, com cavaquinho, flauta e pandeiro; a parte B é menor e traz a frase do tema
    feira: { bpm: 98, div: 4, comp: 16, eco: [3, .28, .2], forma: "IABACB",
      I: [4, "tamb .6 .4 x.xxx.xxx.xxx.xx", "surdo .7 0 ........X......x", "corda .8 -.3 " + ar("G E Am D", "1.358.531.358.53", 4), "apito .3 .3 ................ ................ ................ ........X..X..X."],
      A: [8, "surdo .85 0 x.......X......x", "tamb .6 .4 x.xxx.xxx.xxx.xx", "guizo .3 -.5 xoxxxoxxxoxxxoxx", "baixo .95 0 " + ar("G E Am D Bm E Am D", "1...5...8.5.3.5.", 2), "corda .7 -.35 " + ar("G E Am D Bm E Am D", "..85.8.5..85.8.5", 3), "pad .22 0 " + acd("G E Am D Bm E Am D", 3, 16),
        "flauta 1 .15 d5*2 b4*1 d5*1 g5*2 f#5*1 g5*1 b5*2 a5*1 g5*1 d5*4 e5*2 g#5*1 b5*1 e6*2 d6*1 b5*1 g#5*4 e5*4 a5*2 c6*1 b5*1 a5*2 g5*1 e5*1 c5*2 e5*2 a5*4 f#5*2 a5*1 g5*1 f#5*2 e5*1 d5*1 c5*2 a4*2 d5*4 b4*2 d5*1 f#5*1 b5*2 a5*1 f#5*1 d5*4 f#5*4 e5*1 f#5*1 g#5*1 a5*1 b5*2 g#5*2 e5*4 d5*4 c5*2 e5*1 a5*1 g5*2 e5*2 f#5*2 a5*1 c6*1 b5*2 a5*2 f#5*2 d5*2 e5*1 f#5*1 a5*2 d5*4 -*4"],
      B: [8, "surdo .9 0 x.......X..x....", "tamb .6 .4 x.xxx.xxx.xx.xxx", "ag .3 .5 A.A..B.B.A..B.B.", "palma .25 .3 ....x..x....x...", "baixo .95 0 " + ar("Em B Em E Am Em B Em", "1...5...8...5.3.", 2), "corda .75 .35 " + ar("Em B Em E Am Em B Em", "8.53.8.53.8.5.8.", 4), "coro .35 0 " + acd("Em B Em E Am Em B Em", 3, 16),
        "trompa .9 .05 e4*3 g4*1 b4*4 a4*2 g4*2 f#4*4 d#4*3 f#4*1 b4*4 a4*2 f#4*2 d#4*4 e4*2 f#4*2 g4*2 a4*2 b4*4 e5*4 d5*3 b4*1 g#4*4 e4*8 a4*3 c5*3 e5*2 d5*8 b4*3 a4*1 g4*4 e4*8 f#4*2 g4*2 a4*2 f#4*2 d#4*4 b3*4 e4*6 b3*2 e4*4 -*4", "flauta .5 -.3 -*64 e6*4 c6*4 a5*8 -*48"],
      C: [4, "surdo 1 0 X.xX..xXX.xX.xxX", "tamb .8 .4 xxxxxxxxxxxxxxxx", "cu .6 -.4 A.B.A.B.A.BBA.B.", "palma .5 .3 x..x..x...x.x...", "reco .4 -.5 X.xxX.xxX.xxX.xx", "corda .8 .3 " + ar("G G D G", "1.1.8.1.5.8.1.8.", 4), "apito .4 -.3 ................ ..........X.X.X."] },

    // ------------------------------------------------ chefe da praça: marcha pesada de maracatu, trompa grave como tromba
    chefeg: { bpm: 126, div: 4, comp: 16, eco: [3, .3, .22], forma: "IABACB",
      I: [4, "gongo .8 0 =X", "pisao 1 0 X.......X.......", "surdo 1 0 X..X..X.X..X..X.", "ag .4 .5 A..A.A..B.B..B..", "grave 1 0 " + ar("Cm Cm Ab G", "1..1..1.1..5....", 2), "trompa .95 0 -*48 c4*4 g4*4 c5*8"],
      A: [8, "pisao .9 0 X.......X.......", "surdo 1 0 X..X..X.X..X..X.", "tk .8 0 ..t.T..t..t.T.tt", "ag .4 .5 A..A.A..B.B..B..", "maraca .4 -.5 x.xox.xox.xox.xo", "grave 1 0 " + ar("Cm Cm Ab G Cm Fm G Cm", "1..1..1.1..5....", 2), "coro .45 0 " + acd("Cm Cm Ab G Cm Fm G Cm", 3, 16),
        "trompa 1 .1 c4*3 eb4*3 g4*2 f4*8 eb4*3 d4*3 c4*2 g3*8 ab3*3 c4*3 eb4*2 ab4*8 g4*4 f4*4 d4*4 b3*4 c4*3 eb4*3 g4*2 bb4*8 ab4*3 g4*3 f4*2 c5*8 b4*4 g4*4 f4*4 d4*4 c4*8 g3*4 c4*4"],
      B: [8, "surdo 1 0 X.xX..x.X.xX..x.", "tk .9 0 T..tT..tT..tT.tt", "lg .7 -.4 A.bA.bA.A.bA.bAb", "ag .45 .5 A.AB.A.BA.AB.A.B", "baixo 1 0 " + ar("Ab Bb Cm Cm Fm G Ab G", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("Ab Bb Cm Cm Fm G Ab G", "1585358515853585", 4), "concha .85 .2 ab4*12 c5*4 bb4*12 d5*4 c5*16 g4*16 f4*12 ab4*4 g4*12 b4*4 ab4*8 c5*8 b4*8 g4*8"],
      C: [4, "pisao 1 0 X...X...X...X.X.", "surdo 1 0 X.xX.xX.X.xX.xXX", "tk 1 0 TtTtTtTtTTtTTtTT", "ag .5 .5 A.AB.A.BA.AB.ABB", "he 1 0 ....X.......X...", "hu .9 0 ................ ........X......."] },

    // ------------------------------------------------ fase 6, debaixo da baía: sinos longe, bolhas e um baixo que respira
    baia: { bpm: 80, div: 4, comp: 16, eco: [3, .5, .42], forma: "IABACB",
      I: [4, "bolha .5 -.4 X.........X.....", "pad .6 0 " + acd("Am F Dm E", 3, 16), "sino .45 .4 a5*3 c6*3 e6*10 -*16 f5*3 a5*3 d6*10 b5*16"],
      A: [8, "bolha .4 -.4 X.........X.....", "peito .6 0 X...x...........", "maraca .2 .5 x...o...x...o...", "grave .8 0 " + ar("Am F C G Am F Dm E", "1.....5.8.......", 2), "pad .6 0 " + acd("Am F C G Am F Dm E", 3, 16), "kalimba .6 -.3 " + ar("Am F C G Am F Dm E", "1.5.8.5.3.5.8.5.", 4),
        "concha .8 .1 a4*6 c5*6 e5*4 d5*16 g4*6 c5*6 e5*4 d5*8 b4*8 c5*6 a4*6 e5*4 f5*16 d5*6 f5*6 a5*4 g#4*16"],
      B: [8, "bolha .5 .4 ....X.......X..X", "surdo .6 0 X.......x.......", "lg .4 -.4 ..a..b....a.b...", "baixo .8 0 " + ar("F G Am Em F G E E", "1.....5.........", 2), "corda .5 .3 " + ar("F G Am Em F G E E", "1.5.8.5.3.5.8.5.", 3), "coro .6 0 " + acd("F G Am Em F G E E", 3, 16),
        "flauta .9 .1 c5*8 a4*8 b4*8 d5*8 c5*6 e5*6 a5*4 g5*16 a5*6 f5*6 c5*4 b4*8 d5*8 e5*16 g#4*16"],
      C: [4, "peito .9 0 X..x....X..x....", "gongo .5 0 =X", "bolha .6 -.4 X..X.....X......", "dij .9 0 a2*32 f2*16 e2*16", "sino .3 .5 -*8 e6*8 -*8 d6*8 -*8 c6*8 b5*16"] },

    // ------------------------------------------------ chefe da baía: o vulto dando a volta
    chefe6: { bpm: 126, div: 4, comp: 16, eco: [3, .4, .32], forma: "IABACB",
      I: [4, "gongo 1 0 =X", "peito 1 0 X..x..X.X..x..X.", "grave 1 0 a1*2 bb1*2 a1*2 bb1*2 a1*2 bb1*2 a1*2 bb1*2", "bolha .5 .4 ....X.......X..."],
      A: [8, "tk .95 0 T..T..t.T..T..tt", "peito .8 0 X.......X.......", "bolha .4 .4 ..X.......X.....", "guizo .4 -.5 x.x.x.x.x.x.x.xx", "grave 1 0 " + ar("Am Am Bb Am Dm Am Bb E", "1.1.8.1.1.7.5.1.", 2), "coro .6 0 " + acd("Am Am Bb Am Dm Am Bb E", 3, 16),
        "concha 1 .1 a4*3 c5*3 e5*2 d5*8 c5*3 a4*3 e4*2 a4*8 bb4*3 d5*3 f5*2 e5*8 c5*6 b4*2 a4*8 d5*3 f5*3 a5*2 g5*8 e5*3 c5*3 a4*2 e5*8 f5*3 d5*3 bb4*2 d5*8 e5*8 g#4*8"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .7 -.4 A.bA.bA.A.bA.bAb", "maraca .4 .5 XoxoXoxoXoxoXoxo", "baixo 1 0 " + ar("F G Am Am F G E E", "1.81.81.1.81.5.7", 2), "corda .6 -.35 " + ar("F G Am Am F G E E", "1585358515853585", 3), "coroA 1 0 a3+c4*12 c4+f4*4 b3+d4*12 d4+g4*4 c4+e4*16 a3+e4*16 a3+c4*12 c4+f4*4 b3+d4*12 d4+g4*4 b3+e4*16 g#3+e4*16"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "peito 1 0 X.X.X.X.X.X.X.X.", "hu 1 0 ........X.......", "dij 1 0 a1*16 bb1*16", "sino .5 .4 a5*2 bb5*2 a5*2 e6*10"] },

    // ------------------------------------------------ fase 7, galpão de encomendas: esteira, carimbo e campainha
    galpao: { bpm: 126, div: 4, comp: 16, eco: [3, .26, .2], forma: "IABACB",
      I: [4, "reco .5 -.4 X.x.x.x.X.x.x.x.", "pisao .7 0 X.......X.......", "aro .5 .4 ....x.......x.x.", "sino .3 .5 -*28 e6*4", "marimba .7 -.2 " + ar("Am Am E E", "1.-.5.-.1.-.5.-.", 3)],
      A: [8, "pisao .8 0 X.......X.......", "aro .5 .4 ....x.......x.x.", "reco .4 -.5 X.x.x.x.X.x.x.x.", "clave .3 .5 ..x...x...x..xx.", "baixo .95 0 " + ar("Am Am Dm E Am F Dm E", "1...5...1...5.7.", 2), "corda .5 .35 " + ar("Am Am Dm E Am F Dm E", "..8...8...8...8.", 3),
        "marimba 1 -.05 a4*2 -*1 c5*2 -*1 e5*2 d5*2 -*2 c5*2 a4*2 e4*2 -*1 e4*2 -*1 a4*2 c5*2 b4*2 a4*4 d5*2 -*1 f5*2 -*1 a5*2 g5*2 -*2 f5*2 d5*2 e5*2 -*1 d5*2 -*1 b4*2 g#4*4 -*4 a4*2 -*1 c5*2 -*1 e5*2 g5*2 -*2 e5*2 c5*2 f5*2 -*1 e5*2 -*1 c5*2 a4*4 -*4 d5*2 f5*2 a5*2 f5*2 d5*2 b4*2 g#4*4 e4*2 g#4*2 b4*2 d5*2 e5*4 -*4"],
      B: [8, "surdo .9 0 X...x...X...x.x.", "tk .6 0 ..t...t...t..tt.", "guizo .4 .5 x.x.x.x.x.x.x.xx", "aro .5 -.4 ....X.......X...", "baixo 1 0 " + ar("F C G Am F C E E", "1.5.8.5.1.5.8.7.", 2), "aco .45 .3 " + ar("F C G Am F C E E", "5.3.1.3.5.3.1.3.", 4),
        "trompa .9 .1 a3*3 c4*3 f4*2 e4*4 c4*4 g4*3 e4*3 c4*2 g4*8 b4*3 g4*3 d4*2 f4*4 d4*4 e4*3 c4*3 a3*2 e4*8 f4*3 a4*3 c5*2 a4*8 g4*3 e4*3 c4*2 e4*8 g#4*4 b4*4 e4*8 d4*4 b3*4 e4*8"],
      C: [4, "pisao 1 0 X.X.....X.X.....", "reco .6 -.4 XxxxXxxxXxxxXxxx", "sino .4 .5 e6*2 -*2 e6*2 -*10", "lg .8 .3 A.bA.b..A.bA.bbb", "apito .4 .4 ................ ........X...X...", "dij .8 0 a2*32 e2*32"] },

    // ------------------------------------------------ o carteiro teimoso: correria de desenho animado
    cartas: { bpm: 164, div: 4, comp: 16, eco: [3, .18, .12], forma: "IABACB",
      I: [4, "surdo .9 0 X.......X.......", "palma .6 .3 ....X.......X...", "baixo 1 0 " + ar("C G C G", "1...5...1...5...", 2), "apito .5 .4 ................ ................ ................ X.X.X.X.XXXX...."],
      A: [8, "surdo .95 0 X.......X.......", "palma .55 .3 ....X.......X...", "guizo .4 -.5 x.x.x.x.x.x.x.x.", "clave .3 .5 ........x..x..x.", "baixo 1 0 " + ar("C C F G C Am D G", "1...5...1...5...", 2), "corda .55 .3 " + ar("C C F G C Am D G", "....8.......8...", 3),
        "marimba 1 -.1 e5*2 e5*2 f5*2 g5*2 e5*4 c5*4 g4*2 c5*2 e5*2 c5*2 g4*8 a4*2 c5*2 f5*2 a5*2 g5*4 f5*4 d5*2 f5*2 b4*2 d5*2 g4*8 e5*2 e5*2 f5*2 g5*2 c6*4 g5*4 a5*2 g5*2 e5*2 c5*2 a4*8 f#5*2 a5*2 d5*2 f#5*2 a4*4 d5*4 g5*2 f5*2 d5*2 b4*2 g4*4 -*4"],
      B: [8, "surdo .9 0 X...x...X...x...", "tk .7 0 ..t...t...t..tt.", "aro .5 -.4 ....X..x....X...", "cu .6 .4 A..B....A..B....", "baixo 1 0 " + ar("Am E Am E F C D G", "1.5.8.5.1.5.8.5.", 2), "kalimba .6 .3 " + ar("Am E Am E F C D G", "8.5.3.5.8.5.3.5.", 4),
        "trompa 1 .05 a4*4 e4*4 c4*4 e4*4 g#4*4 e4*4 b3*4 e4*4 a4*4 c5*4 b4*4 a4*4 g#4*8 e4*8 f4*4 a4*4 c5*8 e4*4 g4*4 c5*8 a4*4 f#4*4 d4*8 g4*4 b4*4 d5*8"],
      C: [4, "surdo 1 0 X.X.X.X.X.X.XXXX", "pisao .9 0 X...............", "sino .4 .5 c6*2 -*2 c6*2 -*10", "lg .8 -.3 A.bA.bA.A.bA.bAb", "he .9 0 ............X...", "corda .8 0 c3*2 e3*2 g3*2 c4*2 g3*2 e3*2 c3*4 g2*2 b2*2 d3*2 g3*2 d3*2 b2*2 g2*4"] },

    // ------------------------------------------------ fase 8, museu redondo: cinco tempos, passo no salão vazio
    museu: { bpm: 112, div: 4, comp: 20, eco: [5, .44, .36], forma: "IABACB",
      I: [4, "sino .5 .4 e5*4 b5*4 g5*4 f#5*8 -*20 e5*4 b5*4 a5*4 g5*8 -*20", "pad .6 0 " + acd("Em Em C B", 3, 20), "clave .3 -.4 x.......x...x......."],
      A: [8, "surdo .7 0 X...........x.......", "clave .35 -.4 x.......x...x.......", "guizo .3 .5 ....x.......x...x...", "baixo .85 0 " + ar("Em Em C C Am Am B B", "1.......5...8.......", 2), "marimba .65 -.3 " + ar("Em Em C C Am Am B B", "1.5.8.5.3.5.1.5.8.5.", 3), "pad .4 0 " + acd("Em Em C C Am Am B B", 3, 20),
        "flauta .95 .15 e5*6 g5*6 b5*8 a5*6 g5*6 f#5*8 e5*6 g5*6 c6*8 b5*12 g5*8 a5*6 c6*6 e6*8 d6*6 c6*6 a5*8 b5*12 a5*8 f#5*12 d#5*8"],
      B: [8, "tk .85 0 T.....t.T...T..t.t..", "dj .6 -.35 b..s..b.s...b..s.ss.", "maraca .4 .5 x.o.x.o.x.o.x.o.x.oo", "baixo .95 0 " + ar("C D Em Em Am Bm C B", "1.....8.1...5.....7.", 2), "corda .6 .35 " + ar("C D Em Em Am Bm C B", "1.5.8.5.3.5.1.5.8.5.", 3), "coro .55 0 " + acd("C D Em Em Am Bm C B", 3, 20),
        "trompa 1 .05 e4*6 g4*6 c5*8 b4*6 a4*6 f#4*8 g4*6 b4*6 e5*8 d5*12 b4*8 c5*6 a4*6 e4*8 d4*6 f#4*6 b4*8 c5*12 g4*8 f#4*12 d#4*8"],
      C: [4, "surdo .9 0 X.....X.....X...X.X.", "lg .8 -.4 A.bA.b..A.bA.b..A.b.", "sino .4 .5 e6*4 -*16", "dij .8 0 e2*40 c2*20 b1*20", "reco .4 .5 X...x...X...x...x.x."] },

    // ------------------------------------------------ chefe do museu: o mais rápido de todos
    chefe8: { bpm: 172, div: 4, comp: 16, eco: [3, .2, .14], forma: "IABACB",
      I: [4, "gongo .8 0 =X", "tk 1 0 TtTtTtTtTtTtTTTT", "grave 1 0 " + ar("Em Em F B", "1111111111118785", 2), "sino .4 .4 e6*4 b5*4 g5*4 b5*4"],
      A: [8, "tk 1 0 T.tTt.T.T.tTt.tt", "surdo .95 0 X...X...X...X...", "palma .55 .3 ....X.......X...", "guizo .45 -.5 XoxoXoxoXoxoXoxo", "grave 1 0 " + ar("Em Em F Em Am Em F B", "1.111.111.1.8.75", 2), "coro .5 0 " + acd("Em Em F Em Am Em F B", 3, 16),
        "trompa 1 .1 e4*3 g4*3 b4*2 a4*4 g4*4 e4*3 g4*3 b4*2 e5*8 f5*3 e5*3 c5*2 a4*4 c5*4 b4*3 g4*3 e4*2 b4*8 c5*3 a4*3 e4*2 a4*4 c5*4 b4*3 g4*3 e4*2 g4*8 a4*3 c5*3 f5*2 e5*8 d#5*4 b4*4 f#4*8"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .8 -.4 AbAbAbAbAbAbAbAb", "palma .5 .3 ..X...X...X...X.", "baixo 1 0 " + ar("C D Em Em C D B B", "1.81.81.1.81.5.7", 2), "marimba .7 -.3 " + ar("C D Em Em C D B B", "1585358515853585", 4), "flauta .9 .2 g5*6 e5*2 c5*8 a5*6 f#5*2 d5*8 b5*6 g5*2 e5*8 b5*12 -*4 c6*6 b5*2 g5*8 d6*6 c6*2 a5*8 b5*8 f#5*8 d#5*8 b4*8"],
      C: [4, "surdo 1 0 X.X.X.X.X.X.XXXX", "tk 1 0 TTtTTtTTtTTtTTTT", "he 1 0 ....X.......X...", "dij 1 0 e2*16 f2*16", "sino .5 .4 e6*2 f6*2 e6*2 b5*10"] },

    // ------------------------------------------------ fase 9, areia debaixo do museu: pôr do sol, berimbau e flauta
    pedra: { bpm: 94, div: 4, comp: 16, eco: [3, .44, .36], forma: "IABACB",
      I: [4, "mar .8 0 X...............................", "berimbau .9 -.2 a2*2 a2*2 b2*4 a2*4 -*4", "guizo .35 .4 x.x.x...x.x.x...", "pad .5 0 " + acd("Am G F E", 3, 16)],
      A: [8, "mar .6 0 X" + ".".repeat(63), "berimbau .75 -.3 a2*2 a2*2 b2*4 a2*4 -*4", "surdo .6 0 X.......x.....x.", "guizo .3 .4 x.x.x...x.x.x...", "palma .3 .3 ....x..x....x...", "grave .7 0 " + ar("Am G F E Am G F E", "1.......5.......", 2), "corda .5 .35 " + ar("Am G F E Am G F E", "1.5.8.5.3.5.8.5.", 3), "pad .35 0 " + acd("Am G F E Am G F E", 3, 16),
        "flauta 1 .1 a4*3 c5*3 e5*6 d5*4 d5*3 b4*3 g4*2 d5*8 c5*3 a4*3 f5*6 e5*4 e5*12 -*4 a5*3 g5*3 e5*6 c5*4 b4*3 d5*3 g5*2 f5*8 a5*3 f5*3 c5*2 e5*4 d5*4 b4*8 e5*8"],
      B: [8, "tk .75 0 T.....t.T.t..t..", "surdo .7 0 X.......X..x....", "lg .5 -.4 A..b..A...b.A.b.", "ag .3 .5 A.a.B...A.a.B.b.", "baixo .85 0 " + ar("F G Am Am Dm F E E", "1.....5.8.....5.", 2), "marimba .5 -.35 " + ar("F G Am Am Dm F E E", "1.5.8.5.3.5.8.5.", 3), "coro .55 0 " + acd("F G Am Am Dm F E E", 3, 16),
        "trompa .95 .05 a3*3 c4*3 f4*2 a4*8 b4*3 g4*3 d4*2 g4*8 e4*3 a4*3 c5*2 e5*8 c5*12 -*4 f4*3 a4*3 d5*2 c5*8 a4*6 f4*2 c5*8 b4*8 g#4*8 e4*16"],
      C: [4, "berimbau 1 -.2 a2*2 a2*2 b2*2 a2*2 b2*4 a2*4", "cg .6 .3 L..hL.h.L..hL.hh", "guizo .5 .4 x.xxx.x.x.xxx.x.", "palma .5 .3 ....X..X....X...", "coroA .7 0 e4+a4*16 d4+g4*16 c4+f4*16 b3+e4*16"] },

    // ------------------------------------------------ chefe da areia do museu: berimbau na frente, tambor correndo
    chefe9: { bpm: 148, div: 4, comp: 16, eco: [3, .26, .2], forma: "IABACB",
      I: [4, "gongo .9 0 =X", "berimbau 1 0 a2*2 a2*2 bb2*4 a2*2 a2*2 bb2*4", "surdo 1 0 X..X..X.X..X..X.", "he 1 0 ................ ............X..."],
      A: [8, "tk 1 0 T..tT.t.T..tT.tt", "surdo .9 0 X..X..X.X..X..X.", "berimbau .7 -.35 a2*2 a2*2 bb2*4 a2*2 a2*2 bb2*4", "guizo .45 .5 x.xxx.xxx.xxx.xx", "grave 1 0 " + ar("Am Am Bb Am Dm F Bb E", "1.11.11.1.11.7.8", 2), "coro .5 0 " + acd("Am Am Bb Am Dm F Bb E", 3, 16),
        "trompa 1 .1 a3*3 c4*3 e4*2 a4*8 g4*3 e4*3 d4*2 c4*8 d4*3 f4*3 bb4*2 a4*8 e4*12 -*4 f4*3 a4*3 d5*2 c5*8 a4*3 c5*3 f5*2 e5*8 d5*3 bb4*3 f4*2 bb4*8 b4*8 g#4*8"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "cg .7 .3 L.hL.hL.L.hL.hLh", "ag .45 .5 A.AB.A.BA.AB.A.B", "palma .5 .3 ....X..X....X.X.", "baixo 1 0 " + ar("F G Am Am F G E E", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("F G Am Am F G E E", "1585358515853585", 4), "flauta 1 .2 c5*3 f5*3 a5*2 c6*8 b5*3 g5*3 d5*2 b5*8 a5*3 e5*3 c5*2 e5*8 a5*12 -*4 c6*3 a5*3 f5*2 a5*8 d6*3 b5*3 g5*2 b5*8 e6*8 b5*8 g#5*16"],
      C: [4, "berimbau 1 0 a2*2 a2*2 b2*2 a2*2 b2*4 a2*4", "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ....X.......X...", "dij 1 0 a2*32 bb2*16 e2*16"] },

    // ------------------------------------------------ fase 10, aeroporto: corrida final, metais e sirene
    aero: { bpm: 150, div: 4, comp: 16, eco: [3, .26, .2], forma: "IABACB",
      I: [4, "gongo .7 0 =X", "tk .9 0 T..t..t.T..t..t.", "surdo 1 0 X.....X.X.....X.", "grave 1 0 " + ar("Dm Dm Bb A", "1.11.11.1.11.7.5", 2), "corda .6 -.3 " + ar("Dm Dm Bb A", "1.8.1.8.1.8.1.7.", 3)],
      A: [8, "tk 1 0 T..tT.t.T..tT.tt", "surdo .95 0 X.....X.X.....X.", "palma .5 .3 ....X.......X...", "guizo .4 -.5 x.xxx.xxx.xxx.xx", "grave 1 0 " + ar("Dm Dm Bb C Dm F Gm A", "1.11.11.1.11.7.5", 2), "corda .6 -.35 " + ar("Dm Dm Bb C Dm F Gm A", "1.8.5.8.1.8.5.8.", 3), "coro .45 0 " + acd("Dm Dm Bb C Dm F Gm A", 3, 16),
        "trompa 1 .1 d4*3 f4*3 a4*2 g4*8 f4*3 d4*3 c4*2 d4*8 d4*3 f4*3 bb4*2 a4*8 g4*6 e4*2 c5*8 a4*3 d5*3 f5*2 e5*8 c5*3 a4*3 f4*2 c5*8 bb4*3 d5*3 g5*2 f5*8 e5*8 c#5*8"],
      B: [8, "tk .95 0 T...T..tT...T.tt", "lg .8 -.4 A.bA.bA.A.bA.bAb", "surdo .7 0 X.......X.......", "ag .4 .5 A.AB.A.BA.AB.A.B", "baixo 1 0 " + ar("Bb C Dm Am Bb C A A", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("Bb C Dm Am Bb C A A", "1585358515853585", 4), "coroA .9 0 d4+f4*12 f4+bb4*4 e4+g4*12 g4+c5*4 f4+a4*16 e4+a4*16 d4+f4*12 f4+bb4*4 e4+g4*12 g4+c5*4 e4+a4*16 c#4+a4*16"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ............X...", "ho .8 0 X...............", "apito .45 .4 X...X...X...X...", "dij 1 0 d2*32 bb1*16 a1*16"] },

    // ------------------------------------------------ chefão final: todas as frases do jogo juntas
    chefef: { bpm: 158, div: 4, comp: 16, eco: [3, .24, .18], forma: "IABACBD",
      I: [4, "gongo 1 0 =X", "pisao 1 0 X.......X.......", "coro 1 0 a3+e4*16 a3+f4*16 bb3+f4*16 b3+e4*16", "grave 1 0 " + ar("Am F Bb E", "1.11.11.1.11.7.8", 2), "hu 1 0 ............X..."],
      A: [8, "tk 1 0 T..tT.tTT..tT.tt", "surdo 1 0 X..X..X.X..X..X.", "palma .55 .3 ....X.......X.X.", "guizo .45 -.5 XoxxXoxxXoxxXoxx", "grave 1 0 " + ar("Am Am F G Am Dm Bb E", "1.11.11.1.11.7.8", 2), "corda .6 -.4 " + ar("Am Am F G Am Dm Bb E", "1.8.5.8.1.8.5.8.", 3), "coro .55 0 " + acd("Am Am F G Am Dm Bb E", 3, 16),
        "trompa 1 .1 a3*3 c4*3 e4*2 d4*8 c4*3 e4*3 a4*2 g4*8 f4*3 a4*3 c5*2 b4*8 d5*6 b4*2 g4*8 a4*3 c5*3 e5*2 d5*8 f5*3 d5*3 a4*2 d5*8 d5*3 bb4*3 f4*2 bb4*8 b4*8 g#4*8", "flauta .7 .4 -*16 a5*3 c6*3 e6*2 d6*8 -*16 g5*3 b5*3 d6*2 g6*8 -*16 a5*3 d6*3 f6*2 a6*8 -*16 g#5*3 b5*3 e6*10"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .8 -.4 A.bA.bA.A.bA.bAb", "ag .4 .5 A.AB.A.BA.AB.A.B", "surdo .8 0 X.......X..X....", "baixo 1 0 " + ar("F G Am Am F G E E", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("F G Am Am F G E E", "1585358515853585", 4), "coroA 1 0 a3+c4+f4*12 c4+f4*4 b3+d4+g4*12 d4+g4*4 c4+e4+a4*16 a3+e4+c5*16 c4+f4+a4*12 f4+a4*4 d4+g4+b4*12 g4+b4*4 b3+e4+b4*16 g#3+e4+b4*16"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ....X.......X...", "ho .8 0 X...............", "berimbau .9 -.3 a2*2 a2*2 bb2*4 a2*2 a2*2 bb2*4", "dij 1 0 a2*32 bb2*16 e2*16"],
      D: [4, "surdo 1 0 X...X...X...X...", "palma .7 .3 X..X..X...X.X...", "kalimba 1 .2 a5*3 c6*3 e6*2 d6*8 a5*3 c6*3 e6*2 g6*8 f6*3 e6*3 c6*2 a5*8 g#5*3 b5*3 e6*10", "grave 1 0 " + ar("Am G F E", "1.......1.......", 2), "coro .6 0 " + acd("Am G F E", 3, 16)] },

    // ------------------------------------------------ fase bônus, a Quinta da Boa Vista: passeio de domingo, choro com metais
    nacional: { bpm: 122, div: 4, comp: 16, eco: [3, .3, .22], forma: "IABACB",
      I: [4, "gongo .5 0 =X", "tk .7 0 T...t.t.T...t.t.", "corda .8 -.3 " + ar("C G Am F", "1.5.8.5.3.5.8.5.", 3), "sino .5 .4 e6*4 g6*4 c7*8 d6*4 g6*4 b6*8 c6*4 e6*4 a6*8 a6*4 g6*4 f6*8", "grave .8 0 " + ar("C G Am G", "1.......5.......", 2)],
      A: [8, "surdo .8 0 X.......x...x...", "tamb .5 .4 x.xxx.xxx.xxx.xx", "guizo .3 -.5 x.x.x.x.x.x.x.x.", "ag .3 .5 A...B.B.A...B...", "baixo .9 0 " + ar("C G Am Em F C Dm G", "1...5...8...5...", 2), "corda .6 -.35 " + ar("C G Am Em F C Dm G", "..58..58..58..58", 3), "pad .3 0 " + acd("C G Am Em F C Dm G", 3, 16),
        "trompa 1 .1 e4*3 g4*3 c5*2 b4*8 d5*3 b4*3 g4*2 d5*8 a4*3 c5*3 e5*2 d5*8 b4*3 g4*3 e4*2 b4*8 a4*3 c5*3 f5*2 e5*8 g5*3 e5*3 c5*2 g5*8 f5*3 d5*3 a4*2 f5*8 d5*8 b4*8"],
      B: [8, "surdo .8 0 X.......X..x....", "tamb .5 .4 x.xx.x.xx.xx.x.x", "cu .4 -.4 ..A..B....A.B...", "palma .35 .3 ....X.......X...", "baixo .9 0 " + ar("F G Em Am Dm G C C", "1.....5.8.....5.", 2), "marimba .6 -.35 " + ar("F G Em Am Dm G C C", "1.5.8.5.3.5.8.5.", 4), "coro .4 0 " + acd("F G Em Am Dm G C C", 3, 16),
        "flauta 1 .15 a5*3 f5*3 c5*2 a5*8 g5*3 d5*3 b4*2 g5*8 g5*3 e5*3 b4*2 g5*8 a5*3 e5*3 c5*2 a5*8 d5*3 f5*3 a5*2 f5*8 d5*3 g5*3 b5*2 a5*8 g5*8 e5*8 c5*12 -*4"],
      C: [4, "tk .9 0 T..tT.t.T..tT.tt", "surdo .8 0 X.......X...X...", "palma .4 .3 ....X..X....X.X.", "grave .9 0 " + ar("Am F Dm G", "1.11.11.1.11.5.5", 2), "trompa .9 -.1 a3*3 c4*3 e4*2 d4*8 f4*3 e4*3 c4*2 a3*8 d4*3 f4*3 a4*2 g4*8 b4*8 d5*8"] },

    // ------------------------------------------------ o Ceratossauro na porta do museu: tambor de guerra e trompa
    chefen: { bpm: 162, div: 4, comp: 16, eco: [3, .22, .16], forma: "IABACB",
      I: [4, "gongo .9 0 =X", "pisao 1 0 X.......X.......", "tk 1 0 T.t.T.t.T.t.TTTT", "grave 1 0 " + ar("Em Em F B", "1.1.1.1.1.1.1.75", 2), "hu .9 0 ............X..."],
      A: [8, "tk 1 0 T..tT.t.T.tTT.tt", "surdo 1 0 X...X...X...X.X.", "guizo .45 -.5 XoxoXoxoXoxoXoxo", "palma .5 .3 ....X.......X...", "grave 1 0 " + ar("Em Em C D Em G Am B", "1.11.11.1.11.7.5", 2), "corda .55 -.35 " + ar("Em Em C D Em G Am B", "1.8.5.8.1.8.5.8.", 3), "coro .5 0 " + acd("Em Em C D Em G Am B", 3, 16),
        "trompa 1 .1 e4*3 g4*3 b4*2 a4*8 e4*3 g4*3 b4*2 d5*8 c5*3 g4*3 e4*2 c5*8 d5*3 a4*3 f#4*2 d5*8 e5*3 b4*3 g4*2 e5*8 d5*3 b4*3 g4*2 b4*8 c5*3 a4*3 e4*2 a4*8 b4*8 d#5*8"],
      B: [8, "tk 1 0 T...T..tT...T.tt", "lg .8 -.4 A.bA.bA.A.bA.bAb", "surdo .9 0 X.......X...X...", "ag .35 .5 A.AB.A.BA.AB.A.B", "baixo 1 0 " + ar("C D Em Em Am B Em B", "1.81.81.1.81.5.7", 2), "marimba .6 -.35 " + ar("C D Em Em Am B Em B", "1585358515853585", 4),
        "flauta 1 .2 g5*3 e5*3 c5*2 g5*8 f#5*3 d5*3 a4*2 a5*8 b5*3 g5*3 e5*2 b5*8 e6*12 -*4 c6*3 a5*3 e5*2 c6*8 b5*3 f#5*3 d#5*2 b5*8 g5*3 b5*3 e6*2 d6*8 b5*8 f#5*8"],
      C: [4, "tk 1 0 TtTtTtTtTTtTTtTT", "surdo 1 0 X.X.X.X.X.X.XXXX", "he 1 0 ....X.......X...", "dij 1 0 e2*32 f2*16 b1*16", "coroA .8 0 e4+b4*16 e4+b4*16 f4+a4*16 d#4+b4*16"] },

    // ------------------------------------------------ dentro do museu: valsa de caixinha de música, para andar devagar
    acervo: { bpm: 92, div: 4, comp: 12, eco: [3, .42, .36], forma: "IABACB",
      I: [4, "pad .7 0 " + acd("C Am F G", 3, 12), "corda .9 -.3 " + ar("C Am F G", "1.5.8.3.8.5.", 3), "sino .3 .4 g6*12 e6*12 c6*12 d6*12"],
      A: [8, "baixo .6 0 " + ar("C Am F G C Em F G", "1...........", 2), "corda .6 -.35 " + ar("C Am F G C Em F G", "1.5.8.3.8.5.", 3), "pad .4 0 " + acd("C Am F G C Em F G", 3, 12), "guizo .16 .5 ....x...x...",
        "kalimba 1 .15 e5*4 g5*4 c6*4 a5*8 e5*4 f5*4 a5*4 c6*4 b5*8 g5*4 e5*4 g5*4 c6*4 b5*8 g5*4 a5*4 c6*4 f6*4 d6*12"],
      B: [8, "baixo .6 0 " + ar("Am Em F C Dm Am F G", "1.......5...", 2), "marimba .4 -.35 " + ar("Am Em F C Dm Am F G", "1.5.8.3.8.5.", 4), "pad .4 0 " + acd("Am Em F C Dm Am F G", 3, 12), "guizo .16 .5 ....x...x...",
        "flauta .8 .15 a5*4 c6*4 e6*4 d6*8 b5*4 c6*4 a5*4 f5*4 g5*12 f5*4 a5*4 d6*4 c6*8 a5*4 a5*4 g5*4 f5*4 g5*8 -*4"],
      C: [4, "pad .5 0 " + acd("F G Am C", 3, 12), "corda .6 -.3 " + ar("F G Am C", "1...5...8...", 3), "sino .5 .3 a5*4 c6*4 e6*4 d6*12 c6*4 b5*4 a5*4 g5*12", "coroA .4 0 f4+c5*12 g4+d5*12 a4+e5*12 g4+e5*12"] },

    // ------------------------------------------------ o grande aquário: tudo flutua
    aquario: { bpm: 74, div: 4, comp: 16, eco: [3, .5, .44], forma: "IABAC",
      I: [4, "pad .6 0 " + acd("Dm Bb F C", 3, 16), "kalimba .7 -.3 " + ar("Dm Bb F C", "1.5.8.0.8.5.3.5.", 4), "bolha .5 .4 x.....x.........................", "concha .3 0 d4*32 c4*32"],
      A: [8, "pad .55 0 " + acd("Dm Bb F C Dm Bb Gm A", 3, 16), "kalimba .6 -.35 " + ar("Dm Bb F C Dm Bb Gm A", "1.5.8.0.8.5.3.5.", 4), "baixo .55 0 " + ar("Dm Bb F C Dm Bb Gm A", "1...............", 2), "bolha .4 .5 ........x...x...............x...................................",
        "flauta .85 .15 a5*6 f5*2 d5*8 f5*6 e5*2 d5*8 c5*6 f5*2 a5*8 g5*12 -*4 a5*6 c6*2 d6*8 bb5*6 a5*2 f5*8 g5*6 bb5*2 d6*8 c#6*12 -*4"],
      B: [8, "pad .5 0 " + acd("Bb C Am Dm Bb C Dm Dm", 3, 16), "corda .6 -.3 " + ar("Bb C Am Dm Bb C Dm Dm", "1.5.8.5.0.8.5.3.", 3), "baixo .55 0 " + ar("Bb C Am Dm Bb C Dm Dm", "1.......5.......", 2), "guizo .14 .5 x...x...x...x...", "coroA .8 0 d4+f4*16 e4+g4*16 e4+a4*16 d4+a4*16 f4+bb4*16 g4+c5*16 a4+d5*24 a4+c5*8", "sino .35 .4 f6*16 g6*16 e6*16 d6*16 bb5*16 c6*16 d6*32"],
      C: [4, "pad .5 0 " + acd("Gm Am Bb A", 3, 16), "marimba .45 -.3 " + ar("Gm Am Bb A", "1.5.8.5.3.5.8.5.", 4), "concha .35 .1 g3*16 a3*16 bb3*16 a3*16", "flauta .7 .15 d6*8 bb5*8 c6*8 a5*8 bb5*8 d6*8 c#6*16"] },

    // ------------------------------------------------ final: a frase do jogo em tom maior, na roda de samba
    fimfesta: { bpm: 116, div: 4, comp: 16, eco: [3, .32, .24], forma: "IAB",
      I: [4, "surdo .9 0 x.......X......x", "tamb .5 .4 x.x.xx.x.x.x.xx.", "palma .5 .3 X..X..X...X.X...", "corda .8 -.3 " + ar("A D A E", "1..5..8.5..3..5.", 3), "apito .4 .4 ................ ................ ................ ........X.X.XXX."],
      A: [8, "surdo 1 0 x.......X......x", "tamb .5 .4 x.x.xx.x.x.x.xx.", "guizo .35 -.5 xoxxxoxxxoxxxoxx", "ag .3 .5 A.A..B.B.A..B.B.", "palma .4 .3 ....x..x....x...", "baixo .95 0 " + ar("A F#m D E A F#m Bm E", "1.....5.8.....5.", 2), "corda .7 -.35 " + ar("A F#m D E A F#m Bm E", "1..5..8.5..3..5.", 3), "coro .5 0 " + acd("A F#m D E A F#m Bm E", 3, 16),
        "trompa 1 .1 a3*3 c#4*3 e4*2 d4*4 c#4*4 f#4*3 e4*3 c#4*2 a3*8 d4*3 f#4*3 a4*2 g#4*4 f#4*4 e4*3 g#4*3 b4*2 e4*8 a4*3 c#5*3 e5*2 d5*4 c#5*4 a4*3 f#4*3 c#4*2 f#4*8 d5*3 b4*3 f#4*2 b4*8 g#4*6 b4*2 e5*8"],
      B: [8, "surdo 1 0 x.......X..x....", "tamb .55 .4 x.xx.x.xx.xx.x.x", "cu .5 -.4 ..A..B....A.B...", "guizo .35 .5 xoxxxoxxxoxxxoxx", "he .7 0 ............X...", "baixo .95 0 " + ar("D E C#m F#m Bm E A A", "1.....5.8.....5.", 2), "aco .5 .35 " + ar("D E C#m F#m Bm E A A", "1.5.8.5.3.5.8.5.", 4), "coroA .7 0 " + acd("D E C#m F#m Bm E A A", 3, 16),
        "flauta 1 .15 f#5*3 a5*3 d6*2 c#6*8 b5*3 g#5*3 e5*2 g#5*8 e5*3 g#5*3 c#6*2 b5*8 a5*6 f#5*2 c#5*8 d5*3 f#5*3 b5*2 a5*8 g#5*3 b5*3 e6*2 d6*8 c#6*3 e6*3 a5*2 c#6*8 a5*12 -*4"] },
    v_vitoria: { bpm: 118, div: 4, comp: 16, uma: 1, eco: [3, .34, .26], forma: "A", A: [3, "tk 1 0 =T..T..T.T.......T..T..T.T", "surdo 1 0 =X..X..X.X.......X..X..X.X", "palma .7 .3 =X..X..X.X.......X..X..X.X", "he 1 0 =........................X", "apito .4 .4 =..........X.X.X...........X.X.X", "trompa 1 .1 =a4*3 c5*3 e5*2 d5*8 a4*3 c5*3 e5*2 a5*16", "marimba .8 -.2 =a4*3 c5*3 e5*2 a5*2 e5*2 c5*2 a4*2 a4*3 c5*3 e5*2 c6*2 a5*2 e5*2 a6*6", "coroA 1 0 =a3+e4*16 a3+c4+e4*8 a3+c#4+e4+a4*16", "baixo .9 0 =a2*16 a2*8 a2*16"] }
  });

  M.garagem0 = { ...M.garagem, forma: "II" }; M.garagemA = { ...M.garagem, forma: "ABSCD" }; // antes da emboscada, só o silêncio; na emboscada, direto nos tambores
  const GANHO = {nacional: 1.02, chefen: .71, acervo: 1.24, aquario: 1.06, feira: 1.14, chefeg: 0.86, conv: 0.94, chefe3: 0.8, praia: 1.08, chefe4: 0.89, jardim: 1.05, chefe5: 0.77, baia: 1.14, chefe6: 0.86, galpao: 1.29, cartas: 1.07, museu: 1.03, chefe8: 0.75, pedra: 1.08, chefe9: 0.71, aero: 0.8, chefef: 0.74, fimfesta: 1.01, galeria: 0.91, chefe2: 0.87, sampa: 0.96, garagem0: 1.01, garagemA: 1.01, titulo: 1.07, mapa: 0.91, lab: 0.94, suspense: 0.84, fuga: 0.81, chefe: 0.96, mercado: 1.17, festa: 0.97, derrota: 0.86, v_vitoria: 0.81, v_chefe: 1.04, v_derrota: 1.05, capim: 0.89, floresta: 1.06, alagado: 1.02, aviario: 0.81, garagem: 1.01, rio: 1.09, templo: 1.08, pantano: 1.19, mar: 1.07, cemiterio: 1.02, lagarto: 0.96, base: 0.96, final: 0.82, fimjogo: 0.9, estacao: 1.08}; // volume de cada música, medido por ferramentas/ouvir.js para todas soarem iguais
  // ---------------------------------------------------------------- monta: lista de batidas por passo
  const prontas = {};
  function linha(txt, tam, onde, aviso) {
    const m = /^(\S+) (\S+) (\S+) (=?)([\s\S]*)$/.exec(txt), [, ins, v, lado, uma, corpo] = m, vol = +v, pan = +lado, r = []; let n = 0; const põe = (p, e) => { (onde[p] = onde[p] || []).push(e); };
    if (KIT[ins] || !Instr.melodico(ins)) { if (!KIT[ins] && !Instr.tem(ins)) throw new Error("instrumento? " + ins); const L = corpo.replace(/\s+/g, ""); n = L.length; for (let i = 0; i < n; i++) { const c = L[i]; if (c === ".") continue; const k = KIT[ins] ? KIT[ins][c] : UM[c] && [ins, UM[c]]; if (!k) throw new Error("letra? " + ins + " " + c); r.push([i, k[0], null, 1, k[1] * vol, pan]); } }
    else for (const t of corpo.trim().split(/\s+/)) { const [a, d] = t.split("*"), D = +d || 1; if (a !== "-") for (const s of a.split("+")) r.push([n, ins, nota(s), D, vol / Math.sqrt(a.split("+").length), pan]); n += D; }
    if (aviso && !uma && tam % n && n > 16) aviso.push(`${ins}: ${n} passos numa parte de ${tam}`); if (aviso && n > tam && !uma) aviso.push(`${ins}: ${n} passa de ${tam}`);
    for (let b = 0; b < (uma ? 1 : tam); b += n) for (const [p, ...e] of r) if (b + p < tam) põe(b + p, e); return n;
  }
  function monta(n, aviso) {
    if (prontas[n]) return prontas[n]; const s = M[n]; if (!s) return null; const passos = [], ini = []; let p = 0;
    for (const q of s.forma) { const [comps, ...L] = s[q], tam = comps * s.comp, onde = []; for (const t of L) linha(t, tam, onde, aviso); ini.push([q, p]); for (let i = 0; i < tam; i++) passos[p + i] = onde[i] || null; p += tam; }
    const usa = new Map(); for (const l of passos) if (l) for (const [i, m] of l) usa.set(i + "|" + m, [i, m]); return prontas[n] = { nome: n, dt: 60 / s.bpm / s.div, tam: p, passos, uma: !!s.uma, eco: s.eco, volta: s.forma[0] === "I" ? ini[1][1] : 0, ganho: GANHO[n] || .5, ini, usa: [...usa.values()] };
  }
  return { monta, lista: Object.keys(M), dados: M };
})();
if (typeof module !== "undefined") module.exports = { Trilha };
