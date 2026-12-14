(function () {
  /* Chaque réponse ajoute des points à une ou plusieurs priorités. Les 3 plus fortes sont affichées. */
  var Q = [
    ['Avez-vous une épargne de précaution (au moins 3 mois de dépenses) disponible à tout moment ?', [['Oui', {}], ['Un peu, mais moins de 3 mois', { precaution: 3 }], ['Non', { precaution: 5 }]]],
    ['Quelle est votre tranche marginale d\'imposition (TMI) ?', [['0 % ou 11 %', {}], ['30 %', { impots: 3, retraite: 1 }], ['41 % ou 45 %', { impots: 5, retraite: 1 }], ['Je ne sais pas', { impots: 1 }]]],
    ['Quel âge avez-vous ?', [['Moins de 35 ans', { epargne: 1, projet: 1 }], ['35 à 50 ans', { retraite: 2 }], ['50 à 62 ans', { retraite: 4, transmission: 1 }], ['Plus de 62 ans', { transmission: 3, revenus: 2 }]]],
    ['Avez-vous des enfants ou des proches qui dépendent de vous ?', [['Oui', { protection: 3, transmission: 2 }], ['Non', {}]]],
    ['Une grande partie de votre épargne dort-elle sur des livrets ou votre compte courant ?', [['Oui, la plupart', { epargne: 4 }], ['En partie', { epargne: 2 }], ['Non, elle est déjà investie', {}]]],
    ['Avez-vous un projet immobilier dans les 3 prochaines années ?', [['Oui, résidence principale', { projet: 4 }], ['Oui, investissement locatif', { projet: 3, impots: 1 }], ['Non', {}]]],
    ['Êtes-vous chef d\'entreprise ou indépendant ?', [['Oui', { dirigeant: 4, protection: 1 }], ['Non', {}]]]
  ];
  var PRIO = {
    precaution: ['Constituer votre épargne de précaution', 'Avant d\'investir, mettez de côté 3 à 6 mois de dépenses sur un support disponible. C\'est votre filet de sécurité.', 'objectifs/bilan-patrimonial.html'],
    impots: ['Réduire vos impôts', 'À votre niveau d\'imposition, des leviers comme le PER peuvent alléger nettement la facture, tout en préparant l\'avenir.', 'objectifs/optimiser-fiscalite.html'],
    retraite: ['Préparer votre retraite', 'Plus on commence tôt, moins l\'effort mensuel est lourd. Chiffrons l\'écart entre vos revenus actuels et votre future pension.', 'objectifs/preparer-retraite.html'],
    protection: ['Protéger vos proches', 'Prévoyance, clause bénéficiaire, régime matrimonial : vérifiez que votre famille est à l\'abri en cas d\'imprévu.', 'objectifs/succession-transmission.html'],
    transmission: ['Anticiper la transmission', 'Donations et assurance-vie permettent de transmettre plus, en payant moins de droits. Les abattements se renouvellent tous les 15 ans.', 'objectifs/succession-transmission.html'],
    epargne: ['Faire fructifier votre épargne', 'L\'argent qui dort perd du pouvoir d\'achat avec l\'inflation. Une partie peut travailler davantage, selon votre horizon.', 'objectifs/developper-patrimoine.html'],
    projet: ['Préparer votre projet immobilier', 'Capacité d\'emprunt, apport, assurance : bien préparé, un dossier obtient de meilleures conditions.', 'objectifs/financer-projet.html'],
    dirigeant: ['Optimiser votre situation de dirigeant', 'Rémunération, dividendes, trésorerie de société, retraite : votre entreprise et votre patrimoine se pilotent ensemble.', 'expertises/solutions-dirigeants.html'],
    revenus: ['Générer des revenus complémentaires', 'SCPI, rentes, rachats programmés : transformer une partie de votre capital en revenus réguliers.', 'objectifs/revenus-complementaires.html']
  };
  var $ = function (id) { return document.getElementById(id); };
  var rep = [], i = 0;

  function show() {
    var done = i >= Q.length;
    ['quiz-count', 'quiz-question', 'quiz-answers'].forEach(function (id) { $(id).hidden = done; });
    $('quiz-back').hidden = done || i === 0;
    $('quiz-result').hidden = !done;
    $('quiz-bar').style.width = (i / Q.length * 100) + '%';
    if (done) return result();
    $('quiz-count').textContent = 'Question ' + (i + 1) + ' sur ' + Q.length;
    $('quiz-question').textContent = Q[i][0];
    var box = $('quiz-answers'); box.textContent = '';
    Q[i][1].forEach(function (a, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'quiz__answer' + (rep[i] === k ? ' is-selected' : ''); b.textContent = a[0];
      b.addEventListener('click', function () { rep[i] = k; i++; show(); });
      box.appendChild(b);
    });
  }
  function result() {
    var score = {};
    rep.forEach(function (k, q) { var pts = Q[q][1][k][1]; for (var p in pts) score[p] = (score[p] || 0) + pts[p]; });
    var top = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).slice(0, 3);
    ['epargne', 'retraite', 'protection'].forEach(function (d) { if (top.length < 3 && top.indexOf(d) < 0) top.push(d); });
    var ol = $('test-priorities'); ol.textContent = '';
    top.forEach(function (p) {
      var li = document.createElement('li'), h = document.createElement('h3'), t = document.createElement('p'), a = document.createElement('a');
      h.textContent = PRIO[p][0]; t.textContent = PRIO[p][1]; a.href = PRIO[p][2]; a.textContent = 'En savoir plus →';
      li.appendChild(h); li.appendChild(t); li.appendChild(a); ol.appendChild(li);
    });
    $('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('quiz-back').addEventListener('click', function () { if (i > 0) { i--; show(); } });
  $('quiz-restart').addEventListener('click', function () { rep = []; i = 0; show(); });
  show();
})();
