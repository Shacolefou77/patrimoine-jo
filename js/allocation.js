(function () {
  var P = [
    { h: '3 ans et plus', r: '30 %', n: '2 sur 7', mix: [['Fonds en euros, monétaire', 70], ['Obligations', 15], ['Actions', 10], ['Immobilier (SCPI)', 5]] },
    { h: '5 ans et plus', r: '60 %', n: '3 à 4 sur 7', mix: [['Fonds en euros, monétaire', 40], ['Obligations', 20], ['Actions', 30], ['Immobilier (SCPI)', 10]] },
    { h: '8 ans et plus', r: '80 %', n: '5 sur 7', mix: [['Fonds en euros, monétaire', 20], ['Obligations', 10], ['Actions', 55], ['Immobilier (SCPI)', 15]] },
    { h: '10 ans et plus', r: '95 %', n: '6 sur 7', mix: [['Fonds en euros, monétaire', 5], ['Obligations', 5], ['Actions', 80], ['Immobilier (SCPI)', 10]] }
  ];
  var btns = document.querySelectorAll('.alloc__profiles button');
  function show(k) {
    var p = P[k];
    btns.forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.p === k)); });
    document.getElementById('a-horizon').textContent = p.h;
    document.getElementById('a-risque').textContent = p.r;
    document.getElementById('a-niveau').textContent = p.n;
    var box = document.getElementById('a-bars'); box.textContent = '';
    p.mix.forEach(function (m) {
      var row = document.createElement('div'); row.className = 'quiz__mixrow alloc__row';
      row.innerHTML = '<span></span><div class="quiz__mixbar"><i></i></div><b></b>';
      row.children[0].textContent = m[0]; row.querySelector('i').style.width = m[1] + '%'; row.children[2].textContent = m[1] + ' %';
      box.appendChild(row);
    });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.p); }); });
  show(1);
})();
