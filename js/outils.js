/* Simulateurs — paramètres fiscaux : barème 2026 (revenus 2025), loi de finances pour 2026.
   À mettre à jour chaque année (tranches, plafond du quotient familial, décote). */
(function () {
  var TRANCHES = [[11600, 0], [29579, 0.11], [84577, 0.30], [181917, 0.41], [Infinity, 0.45]];
  var PLAFOND_DEMI_PART = 1807;
  var DECOTE = { 1: { seuil: 1982, base: 897 }, 2: { seuil: 3277, base: 1483 }, taux: 0.4525 };
  /* Droits de donation et succession en ligne directe (art. 777 CGI) */
  var BAREME_DIRECT = [[8072, 0.05], [12109, 0.10], [15932, 0.15], [552324, 0.20], [902838, 0.30], [1805677, 0.40], [Infinity, 0.45]];
  var ABATT_ENFANT = 100000, DON_ARGENT = 31865;
  /* Plus-values immobilières */
  var PV_IR = 0.19, PV_PS = 0.172;
  var LIVRET = 0.017;

  var eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  var pct = function (x) { return (x * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' %'; };
  var num = function (f, n) { var v = parseFloat(String(f.elements[n].value).replace(',', '.')); return isFinite(v) && v > 0 ? v : 0; };

  function parts(situation, enfants) {
    var p = situation;
    for (var i = 1; i <= enfants; i++) p += i <= 2 ? 0.5 : 1;
    return p;
  }
  function brutParPart(q) {
    var impot = 0, bas = 0;
    for (var i = 0; i < TRANCHES.length; i++) {
      var haut = TRANCHES[i][0], t = TRANCHES[i][1];
      if (q > bas) impot += (Math.min(q, haut) - bas) * t;
      bas = haut;
    }
    return impot;
  }
  function tmi(q) { for (var i = 0; i < TRANCHES.length; i++) if (q <= TRANCHES[i][0]) return TRANCHES[i][1]; return 0.45; }
  function impot(revenu, situation, enfants) {
    var p = parts(situation, enfants);
    var avecParts = brutParPart(revenu / p) * p;
    var sansEnfants = brutParPart(revenu / situation) * situation;
    var plafond = sansEnfants - PLAFOND_DEMI_PART * 2 * (p - situation);
    var brut = Math.max(avecParts, plafond);
    var d = DECOTE[situation];
    if (brut < d.seuil) brut = Math.max(0, brut - Math.max(0, d.base - DECOTE.taux * brut));
    return { impot: Math.round(brut), parts: p, tmi: tmi(revenu / p) };
  }

  function droitsDirect(base) {
    var d = 0, bas = 0;
    for (var i = 0; i < BAREME_DIRECT.length; i++) {
      var haut = BAREME_DIRECT[i][0];
      if (base > bas) d += (Math.min(base, haut) - bas) * BAREME_DIRECT[i][1];
      bas = haut;
    }
    return Math.round(d);
  }
  function fv(c, m, ans, t) {
    var n = Math.round(ans * 12), r = Math.pow(1 + t, 1 / 12) - 1;
    return c * Math.pow(1 + r, n) + (r ? m * (Math.pow(1 + r, n) - 1) / r : m * n);
  }
  function abattIR(n) { return n < 6 ? 0 : n <= 21 ? (n - 5) * 0.06 : 1; }
  function abattPS(n) { return n < 6 ? 0 : n <= 21 ? (n - 5) * 0.0165 : n === 22 ? 0.28 : n < 30 ? 0.28 + (n - 22) * 0.09 : 1; }

  var sims = {
    impot: function (f, out) {
      var r = num(f, 'revenu'), s = +f.elements.situation.value, e = Math.floor(num(f, 'enfants'));
      var res = impot(r, s, e);
      out('impot', eur.format(res.impot));
      out('parts', res.parts.toLocaleString('fr-FR'));
      out('tmi', pct(res.tmi));
      out('moyen', r ? pct(res.impot / r) : '0 %');
    },
    per: function (f, out) {
      var r = num(f, 'revenu'), s = +f.elements.situation.value, e = Math.floor(num(f, 'enfants')), v = Math.min(num(f, 'versement'), r);
      var avant = impot(r, s, e).impot, apres = impot(r - v, s, e).impot, gain = avant - apres;
      out('gain', eur.format(gain)); out('avant', eur.format(avant)); out('apres', eur.format(apres));
      out('effort', eur.format(v - gain));
    },
    epargne: function (f, out, bar) {
      var c = num(f, 'capital'), m = num(f, 'mensuel'), n = Math.round(num(f, 'duree') * 12), t = num(f, 'taux') / 100;
      var r = Math.pow(1 + t, 1 / 12) - 1;
      var fin = c * Math.pow(1 + r, n) + (r ? m * (Math.pow(1 + r, n) - 1) / r : m * n);
      var verse = c + m * n, gains = Math.max(0, fin - verse);
      out('final', eur.format(fin)); out('verse', eur.format(verse)); out('gains', eur.format(gains));
      out('livret', eur.format(fv(c, m, n / 12, LIVRET)));
      bar('verse', fin ? verse / fin : 0); bar('gains', fin ? gains / fin : 0);
    },
    credit: function (f, out) {
      var C = num(f, 'montant'), n = Math.round(num(f, 'duree') * 12), r = num(f, 'taux') / 100 / 12, a = num(f, 'assurance') / 100;
      var m = n ? (r ? C * r / (1 - Math.pow(1 + r, -n)) : C / n) : 0;
      var assMois = C * a / 12;
      out('mensualite', eur.format(m + assMois)); out('assmois', eur.format(assMois));
      out('interets', eur.format(m * n - C)); out('asstotal', eur.format(assMois * n));
      out('cout', eur.format(m * n - C + assMois * n));
    },
    frais: function (f, out) {
      var c = num(f, 'capital'), m = num(f, 'mensuel'), d = num(f, 'duree'), t = num(f, 'taux') / 100;
      var a = fv(c, m, d, t - num(f, 'fraisa') / 100), b = fv(c, m, d, t - num(f, 'fraisb') / 100);
      out('capa', eur.format(a)); out('capb', eur.format(b)); out('ecart', eur.format(Math.abs(a - b)));
    },
    capacite: function (f, out) {
      var rev = num(f, 'revenus'), ch = num(f, 'charges'), n = Math.round(num(f, 'duree') * 12), r = num(f, 'taux') / 100 / 12, a = num(f, 'assurance') / 100;
      var mMax = Math.max(0, rev * 0.35 - ch);
      var parEuro = n ? (r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n) + a / 12 : 0;
      out('capacite', eur.format(parEuro ? Math.floor(mMax / parEuro / 1000) * 1000 : 0));
      out('mensmax', eur.format(mMax)); out('endet', '35 %');
    },
    plusvalue: function (f, out) {
      var achat = num(f, 'achat'), vente = num(f, 'vente'), n = Math.floor(num(f, 'annees')), trav = num(f, 'travaux');
      if (n > 5) trav = Math.max(trav, achat * 0.15);
      var pv = Math.max(0, vente - achat * 1.075 - trav);
      var ir = Math.round(pv * (1 - abattIR(n)) * PV_IR), ps = Math.round(pv * (1 - abattPS(n)) * PV_PS);
      out('pv', eur.format(pv)); out('ir', eur.format(ir)); out('ps', eur.format(ps));
      out('total', eur.format(ir + ps)); out('net', eur.format(vente - ir - ps));
    },
    donation: function (f, out) {
      var mt = num(f, 'montant'), e = Math.max(1, Math.floor(num(f, 'enfants'))), ant = num(f, 'anterieur');
      var exo = f.elements.argent.value === '1' ? Math.min(mt, DON_ARGENT) : 0;
      var base = Math.max(0, mt - exo - Math.max(0, ABATT_ENFANT - ant));
      var d = droitsDirect(base);
      out('parenfant', eur.format(d)); out('total', eur.format(d * e)); out('recu', eur.format(mt - d));
    },
    succession: function (f, out) {
      var p = num(f, 'patrimoine'), e = Math.max(1, Math.floor(num(f, 'enfants')));
      var pourEnfants = f.elements.conjoint.value === '1' ? p * 0.75 : p;
      var part = pourEnfants / e, d = droitsDirect(Math.max(0, part - ABATT_ENFANT));
      out('part', eur.format(part)); out('parenfant', eur.format(d)); out('total', eur.format(d * e)); out('recu', eur.format(part - d));
    }
  };

  document.querySelectorAll('form[data-sim]').forEach(function (f) {
    var box = f.closest('.sim');
    var out = function (k, v) { var el = box.querySelector('[data-out="' + k + '"]'); if (el) el.textContent = v; };
    var bar = function (k, v) { var el = box.querySelector('[data-bar="' + k + '"]'); if (el) el.style.width = (v * 100).toFixed(1) + '%'; };
    var run = function () { sims[f.dataset.sim](f, out, bar); };
    f.addEventListener('input', run);
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    run();
  });
})();
