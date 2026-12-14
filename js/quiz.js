(function () {
  var Q = [
    ['Dans combien de temps pensez-vous avoir besoin de cet argent ?', ['Moins de 2 ans', 'Entre 2 et 5 ans', 'Entre 5 et 10 ans', 'Plus de 10 ans']],
    ['Quel est votre objectif principal ?', ['Ne rien perdre', 'Obtenir un petit complément régulier', 'Faire croître mon capital', 'Viser la plus forte croissance possible']],
    ['Votre placement perd 15 % en quelques mois. Que faites-vous ?', ['Je vends tout', 'Je vends une partie', 'J\'attends que ça remonte', 'J\'en profite pour investir davantage']],
    ['Disposez-vous d\'une épargne de précaution (3 à 6 mois de dépenses) en plus de cet investissement ?', ['Non', 'Un peu', 'Oui', 'Oui, largement']],
    ['Avez-vous déjà investi en actions, fonds ou ETF ?', ['Jamais', 'Une fois ou deux', 'Régulièrement', 'Oui, je suis à l\'aise avec ces placements']],
    ['Quelle phrase vous ressemble le plus ?', ['La sécurité avant tout', 'Un peu de risque, mais pas trop', 'J\'accepte des variations pour mieux gagner', 'Le risque fait partie du jeu']],
    ['Vos revenus dans les prochaines années vous semblent :', ['Incertains', 'Plutôt stables', 'Stables', 'Stables et en progression']],
    ['Sur 10 000 € investis pour 5 ans, quel scénario choisissez-vous ?', ['Entre 10 000 € et 10 800 € à coup sûr', 'Entre 9 500 € et 11 500 €', 'Entre 8 500 € et 13 000 €', 'Entre 7 000 € et 15 500 €']]
  ];
  var P = [
    { max: 8, nom: 'Prudent', texte: 'Vous privilégiez la stabilité. L\'essentiel de votre épargne a vocation à rester sur des supports sécurisés, avec une petite part investie pour lutter contre l\'inflation.', mix: [['Sécurisé', 75], ['Dynamique', 25]] },
    { max: 16, nom: 'Équilibré', texte: 'Vous acceptez quelques variations pour viser une meilleure performance sur la durée. Un équilibre entre supports sécurisés et marchés financiers vous correspond.', mix: [['Sécurisé', 50], ['Dynamique', 50]] },
    { max: 24, nom: 'Dynamique', texte: 'Vous avez un horizon long et vous restez serein face aux baisses. Une part importante peut être investie sur les marchés, en restant bien diversifiée.', mix: [['Sécurisé', 25], ['Dynamique', 75]] }
  ];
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
    Q[i][1].forEach(function (txt, score) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'quiz__answer' + (rep[i] === score ? ' is-selected' : ''); b.textContent = txt;
      b.addEventListener('click', function () { rep[i] = score; i++; show(); });
      box.appendChild(b);
    });
  }
  function result() {
    var total = rep.reduce(function (a, b) { return a + b; }, 0);
    var p = P.filter(function (x) { return total <= x.max; })[0];
    $('quiz-profile').textContent = p.nom;
    $('quiz-text').textContent = p.texte;
    var mix = $('quiz-mix'); mix.textContent = '';
    p.mix.forEach(function (m) {
      var row = document.createElement('div'); row.className = 'quiz__mixrow';
      row.innerHTML = '<span></span><div class="quiz__mixbar"><i></i></div><b></b>';
      row.children[0].textContent = m[0]; row.querySelector('i').style.width = m[1] + '%'; row.children[2].textContent = m[1] + ' %';
      mix.appendChild(row);
    });
    $('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('quiz-back').addEventListener('click', function () { if (i > 0) { i--; show(); } });
  $('quiz-restart').addEventListener('click', function () { rep = []; i = 0; show(); });
  show();
})();
