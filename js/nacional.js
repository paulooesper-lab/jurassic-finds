// Jurassic Finds, fase bônus, parte 1: a entrada do Museu Nacional, na Quinta da Boa Vista. Parque, terraços, lago e o Ceratossauro preto e vermelho na porta do palácio
"use strict";
PLAT_Q.nacional = 3; SOBRA.nacional = 3;
const FOLHA_N = ["#349034", "#74ce34", "#1c5a1c", "#ceee74"], POLPA = ["#ffac34", "#ffce57", "#ff7434", "#74ac34"];
Object.assign(FERA, { cerato: { mw: 36, alt: 88, res: 1e9, v: 1.55, cor: 4.3, dano: 14, cab: [92, 84], corpo: 126, vida: [34, 46, 49], couro: .8, voz: "ceratn", voz2: "ceratn2", nome: P("CERATOSSAURO VERMELHO E PRETO", "RED AND BLACK CERATOSAURUS"), q: CHQ } });
CENARIOS.nacional = { chao: 40, l: [["pano", "pano_nacional", { y: -40, vy: .25, baixo: "#4a6a2c" }], ["nevoa", "rgba(255,238,206,.13)"]] };

// ------------------------------------------------------------------ o palácio: aparece uma vez só, inteiro, atrás da praça. A porta do meio abre quando ele dorme
class Fachada {
  constructor(x, y) { Object.assign(this, { x, y, a: 0, sempre: true, fundao: true, largo: true }); }
  passo() { if (J.solto && this.a < 1) { if (!this.a) { Som.fx("porta"); J.trem(3); } this.a = Math.min(1, this.a + .012); } }
  desenhar(c) {
    const k = V.c, im = IMT("marco_nacional"), X = Math.round(this.x - c.x) - 353, Y = Math.round(this.y - c.y) - 230; if (!im || X > V.W || X + im.width < 0) return; k.drawImage(im, X, Y); if (this.a >= 1) { const b = 26 + (J.t >> 4 & 1) * 3; halo(X + 353, Y + 200, b, "#ffce74"); return; }
    const px = X + 325, py = Y + 164, w = 57, h = 67, f = Math.round(28 * (1 - this.a)); k.save(); k.beginPath(); k.moveTo(px, py + h); k.lineTo(px, py + 28); k.arc(px + 28.5, py + 28.5, 28.5, Math.PI, 0); k.lineTo(px + w, py + h); k.closePath(); k.clip(); // porta verde de duas folhas, com a bandeira de vidro em leque em cima
    if (this.a < 1) for (const l of [0, 1]) { const x0 = l ? px + w - f - 1 : px, W = f + 1; k.fillStyle = "#0c2a16"; k.fillRect(x0, py, W, h); k.fillStyle = "#1f5230"; k.fillRect(x0 + (l ? 1 : 0), py + 25, W - 1, h - 25); k.fillStyle = "#2f7244"; for (const [a, b] of [[29, 13], [46, 16]]) { const x1 = x0 + Math.round(W * .2), w1 = Math.round(W * .6); k.fillStyle = "#143c22"; k.fillRect(x1, py + a, w1, b); k.fillStyle = "#3a8450"; k.fillRect(x1 + 1, py + a + 1, Math.max(0, w1 - 2), b - 3); k.fillStyle = "#1f5230"; k.fillRect(x1 + 2, py + a + 2, Math.max(0, w1 - 4), b - 5); } k.fillStyle = "#ffce57"; k.fillRect(l ? x0 + 3 : x0 + W - 5, py + 43, 2, 4); }
    if (this.a < .2) { k.fillStyle = "#e8c890"; k.fillRect(px, py + 23, w, 3); for (let i = 1; i < 7; i++) { const g = Math.PI * i / 7; for (let r = 5; r < 28; r += 1) k.fillRect(Math.round(px + 28 - Math.cos(g) * r), Math.round(py + 24 - Math.sin(g) * r), 1, 1); } }
    k.restore();
  }
}
class Manga { // manga madura que cai das árvores quando ele ruge ou bate no tronco. A sombra no chão avisa
  constructor(x, y, o) { Object.assign(this, { x, fim: y, y: y - 168, t: -(o && o.atraso || 0), vy: 0, giro: Math.random() * 6, mansa: o && o.mansa, premio: o && o.premio, proj: true, sempre: true }); }
  passo() {
    const j = J.jog, ini = this.mansa ? 8 : 46; if (++this.t < ini) { if (this.t === ini - 8 && !this.mansa) jorra(this.x, this.y, 5, 1.4, FOLHA_N, { tam: 2, vida: 34 }); return; } this.vy = Math.min(6, this.vy + .28); this.y += this.vy; this.giro += .1; if (!this.mansa && Math.abs(j.x - this.x) < 9 + j.mw && this.y > j.y - j.alt && this.y - 12 < j.y) { if (j.ferir(7, this.x)) this.fim = Math.min(this.fim, this.y); }
    if (this.y >= this.fim) { this.morto = true; Som.fx("gosma", .1); jorra(this.x, this.fim - 5, 10, 2.4, POLPA, { tam: 2, vida: 30 }); if (this.premio != null) J.novo(new Item(this.x, this.fim - 12, this.premio, { cai: 1 })); }
  }
  desenhar(c) {
    const k = V.c, x = this.x - c.x, y = this.y - c.y; if (!this.mansa && this.t > 0) { const w = Math.min(12, 3 + this.t * .2); k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); } if (this.t < (this.mansa ? 8 : 46)) return;
    k.save(); k.translate(Math.round(x), Math.round(y - 6)); k.rotate(this.giro); for (const [r, s, cor, dx, dy] of [[7, 9, "#3a1c08", 0, 0], [6, 8, "#ff8a24", 0, 0], [4, 6, "#ffce57", -1, -1], [2, 3, "#fff0a8", -2, -2]]) { k.fillStyle = cor; k.beginPath(); k.ellipse(dx, dy, r, s, 0, 0, 7); k.fill(); } k.fillStyle = "#5a7a1c"; k.fillRect(-1, -10, 2, 3); k.fillRect(1, -11, 4, 2); k.restore();
  }
}

// ------------------------------------------------------------------ o Ceratossauro: chifrada, pisão, salto e chuva de manga. O chifre prende na mangueira
class CeratoN extends Chefao {
  constructor(x, y) { super(x, y, "cerato", { caiu: P("O CERATOSSAURO DORMIU! A PORTA DO MUSEU ESTÁ ABERTA!", "THE CERATOSAURUS IS ASLEEP! THE MUSEUM DOOR IS OPEN!") }); Object.assign(this, { olho: .86, calma: 62, margem: 100, lascas: FOLHA_N, idas: 0, avisoCorre: P("ELE VAI DAR UMA CHIFRADA! PULE E DEIXE O CHIFRE PRENDER NA MANGUEIRA!", "HE IS GOING TO CHARGE! JUMP AND LET HIS HORN GET STUCK IN THE MANGO TREE!") }); }
  escolhe() { const s = this.seq, n = this.furia; return n === 0 ? ["cisca", "pisa", "salta"][s % 3] : n === 1 ? ["berra", "cisca", "salta", "cisca"][s % 4] : ["cisca", "salta", "berra", "cisca", "pisa"][s % 5]; }
  aoEntrar() { J.aviso(P("O CERATOSSAURO TOMA CONTA DA PORTA!", "THE CERATOSAURUS GUARDS THE DOOR!")); }
  aoRugir() { const [a, b] = J.trava || [this.x - 200, this.x + 200], j = J.jog, x = lim(j.x + (j.x < (a + b) / 2 ? 60 : -60), a + 60, b - 60); J.novo(new Manga(x, this.y, { mansa: 1, premio: 7 })); for (const e of J.ents) if (e instanceof CaixaL && e.some > 0) e.some = 1; J.aviso(P("CAIU UM KIT DA MANGUEIRA! PEGUE!", "A MED KIT FELL FROM THE MANGO TREE! GRAB IT!")); }
  e_cisca(dx, a, v) { if (this.t === 1) this.idas = this.furia; super.e_cisca(dx, a, v); }
  bateu() {
    Som.fx("quebra"); for (let i = 0; i < 4; i++) J.novo(new Manga(this.x + this.dir * (40 + i * 22) + sorte(-6, 6), this.y, { mansa: 1, atraso: i * 6 })); if (this.idas > 0) { this.idas--; espera_(this, "vira"); this.vx = 0; J.aviso(P("ELE VAI VOLTAR!", "HE IS COMING BACK!")); } else if (this.corridas < 4) J.aviso(P("O CHIFRE PRENDEU! ATIRE AGORA!", "HIS HORN IS STUCK! SHOOT NOW!"));
  }
  e_vira(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 26) { this.dir *= -1; Som.fx("passo"); } if (this.t > 26 && this.t % 9 === 0) J.fx(14, this.x - this.dir * 20, this.y - 2); if (this.t > 52 / v) { espera_(this, "corre"); Som.fx(this.f.voz, .5); } }
  e_salta(dx, a, v) { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 3) Som.fx(this.f.voz2, .3); if (this.t % 10 === 0) J.trem(1.5); if (this.t > 44 / v) { espera_(this, "bote"); this.vy = -6.6; this.vx = lim(dx / 46, -4.4, 4.4); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; Som.fx("lanca"); } }
  e_bote(dx, a, v, j) { const x = this.vx; this.grav(); this.vx = x; if (this.t > 6 && this.toca(this.mw + 14, 70)) j.ferir(this.f.dano, this.x, true); if (this.chao && this.t > 6) { J.trem(10); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 34, this.y, d, { dano: 9, v: 2.7 * v })); espera_(this, "volta"); this.vx = 0; } }
  e_berra() { this.vx = 0; this.grav(); if (this.t === 16) { Som.fx(this.f.voz); J.trem(9); this.chuvaDe((x, i) => new Manga(x, this.y, { atraso: i * 5, premio: i === 1 && J.jog.vida < J.jog.vidaMax * .45 ? 9 : null }), 3 + this.furia); J.aviso(P("OLHE A SOMBRA: VAI CHOVER MANGA!", "WATCH THE SHADOWS: IT IS RAINING MANGOES!")); } if (this.t > 74) espera_(this, "anda"); }
  q_vira() { return this.t < 26 ? 12 : 8; } q_salta() { return 10; } q_bote() { return this.vy < 0 ? 13 : 11; } q_berra() { return this.t < 14 ? 10 : this.t < 60 ? 9 : 8; }
}
Object.assign(CRIAR, { fachada: e => new Fachada(e.X, e.Y) });

Object.assign(CONSTRUIR, {
  // portão e alameda das palmeiras > quiosque de pipoca > terraços de pedra > lago > praça do palácio
  nacional() {
    const W = 238, H = 56, F = 40, B = F - 4, C = F - 8, m = new Mapa(W, H, "nacional"), px = 208; m.ini = [4, F]; m.fim = [px, F]; m.olho = .74; m.cor = ["#1c4a4a", "#3a948c", "#d8fff0"]; m.cacos = ["#d8c8a8", "#a89470", "#6a5a40"]; m.depois = "acervo";
    m.terreno([[0, F], [56, F], [64, B], [84, B], [92, C], [112, C], [128, F], [134, F]]).terreno([[134, F + 2], [162, F + 2]]).terreno([[162, F], [W, F]]); m.vau(134, 161, F, 2);
    const o = (n, x, y, q) => m.obj(n, x, y == null ? F : y, q), e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => l.forEach(([x, y, q]) => e("item", x, y, { q })), pedra = (x, y, w) => m.plat(x, y, w), quiosque = (x, y) => { o(7, x, y); m.plat(Math.round(x - 2), y - 4, 4, "nada"); }, banco = (x, y) => o(4, x, y);
    m.metas = [[44, F], [74, B], [102, C], [128, F], [166, F], [px, F, "arena"]];
    // 1. o portão e a alameda das palmeiras
    o(1, 7.4, F); for (const x of [12.4, 20.4, 28.4, 36.4]) o(0, x, F); for (const x of [16.6, 32.6]) o(2, x, F); banco(24.4, F); o(6, 4, F); o(6, 40, F); it([[14, F, 0], [24.4, F - 1, 11], [30.6, F - 6, 17], [36, F, 9]]); pedra(27, F - 6, 7);
    e("aviso", 6, F, { raio: 34, txt: P("O MUSEU NACIONAL FICA DEPOIS DO PARQUE. A FESTA É LÁ DENTRO!", "THE NATIONAL MUSEUM IS ACROSS THE PARK. THE PARTY IS INSIDE!") }); e("compyx", 19, F, { cor: "compyg" }); e("compyx", 22, F, { cor: "compyg" }); e("raptor", 33, F, { cor: "raptorr", fraco: 1, dir: -1, casa: 9 }); e("natur", 20.4, F - 13, { n: "periquito", q: 6 }); e("natur", 40, F - 5, { n: "borboleta" });
    // 2. o quiosque de pipoca e suco
    quiosque(48, F); banco(52.6, F); o(2, 44, F); e("cosp", 45.4, F, { n: 13, fala: P("COMERAM A MINHA PIPOCA TODA! ATÉ O MILHO!", "THEY ATE ALL MY POPCORN! EVEN THE KERNELS!"), obrigado: P("LEVE UM SUCO! E TEM UM BRAVO NA PORTA DO MUSEU!", "HAVE A JUICE! THERE'S A MEAN ONE AT THE MUSEUM DOOR!"), premio: [0, 9] }); for (const [x, q] of [[44.6, "compyg"], [50, "compyv"], [54, "compyg"]]) e("compyx", x, F, { cor: q }); it([[48, F - 4, 17], [54, F, 1], [57.6, F, 9]]); e("posto", 42); e("posto", 60);
    // 3. os terraços de pedra, com mangueiras
    o(5, 68, B); o(5, 80, B); o(3, 74, B, { vira: 1 }); o(6, 65, B); o(6, 83.4, B); pedra(67, B - 4, 6); pedra(75, B - 7, 6); pedra(83, B - 9, 5); it([[70, B - 4, 0], [78, B - 7, 11], [85.4, B - 9, 16], [81, B, 7]]); e("fera", 76, B, { n: "dilofoc", raio: 4, visao: 9, fraco: 1 }); e("raptor", 82, B, { cor: "raptorr", fraco: 1, dir: -1, casa: 7 }); e("natur", 69.4, B - 5.4, { n: "macaco", para: [77, B - 7], fruta: 9 }); e("natur", 66, B - 8.4, { n: "tucano" });
    o(0, 95, C); o(0, 109.4, C); banco(99, C); o(2, 103, C); o(6, 106, C); pedra(97, C - 5, 6); pedra(104, C - 8, 6); it([[99.6, C - 5, 17], [106.4, C - 8, 11], [110, C, 0], [101, C, 9]]); e("troodon", 101, C, { cor: "troodonf", dir: -1, casa: 8 }); e("raptor", 107, C, { cor: "raptorr", dir: -1, casa: 9 }); e("tapej", 104, C - 13); e("natur", 97, C, { n: "capivara" }); e("natur", 109, C - 13, { n: "periquito", q: 7 }); e("insetos", 106, C - 3, { b: 3, a: 2 }); e("posto", 111);
    // 4. a descida e o lago raso
    o(5, 121, F - 3.5); o(5, 130.6, F); for (const [x, y, w] of [[137, F - 3, 5], [144, F - 6, 5], [151, F - 4, 5], [157, F - 7, 4]]) pedra(x, y, w); e("lagoa", 148, F, { x0: 134, x1: 161, fundo: 2 }); for (const x of [139, 149, 158]) e("garcas", x, F + 1.9, { raio: 5 }); e("tigre", 133, F, { dir: 1 }); e("natur", 129, F, { n: "capivara" }); e("natur", 132, F, { n: "capivara", dir: -1 }); for (const x of [141, 152]) e("tapej", x, F - 13); e("insetos", 146, F - 1, { b: 1, a: 0, l: 3 }); it([[139, F - 3, 0], [146, F - 6, 11], [153, F - 4, 1], [159, F - 7, 17], [146, F + 2, 9]]); e("raptor", 160, F + 2, { cor: "raptorr", fraco: 1, dir: -1, casa: 6 });
    // 5. antes da praça
    e("posto", 165.4); o(2, 168, F); banco(171, F); o(5, 176.4, F); o(6, 180, F); o(6, 183, F); e("laranjas", 173.6, F, { n: 14 }); it([[167, F, 0], [170, F, 7], [178, F, 1]]); e("cosp", 175, F, { n: 14, fala: P("TEM UM BICHO DE CHIFRE NA PORTA! NINGUÉM ENTRA!", "THERE'S A HORNED BEAST AT THE DOOR! NOBODY GETS IN!"), obrigado: P("SE ELE DORMIR, O MUSEU É TODO SEU!", "IF HE FALLS ASLEEP, THE MUSEUM IS ALL YOURS!"), premio: [0, 7] });
    // 6. a praça do palácio
    e("fachada", px); e("arena", 185, F, { x0: 185, x1: 231, aberta: 1, musica: "chefen", chefe: (x, y) => new CeratoN(x, y) }); o(5, 187.4, F); o(5, 228.6, F); for (const x of [196, 220]) o(2, x, F); for (const x of [201.4, 214.6]) o(6, x, F); pedra(191, F - 5, 5); pedra(220, F - 5, 5); e("laranjas", 189.4, F, { n: 12, volta: 620 }); e("laranjas", 226.6, F, { n: 12, volta: 620 }); it([[193, F - 5, 0], [222, F - 5, 1]]); e("saida", px, F, { trava: 1, invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
