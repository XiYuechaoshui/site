// 单均利润计算器
(function () {
  var ids = ['price', 'margin', 'fulfil', 'fixed', 'promo'];
  var els = {};
  ids.forEach(function (id) { els[id] = document.getElementById('calc-' + id); });
  if (!els.price) return;

  function val(id) { return parseFloat(els[id].value) || 0; }
  function money(x) { return (x >= 0 ? '' : '−') + Math.abs(x).toFixed(2) + ' 元'; }

  function render() {
    var price = val('price'), margin = val('margin'), fulfil = val('fulfil'), fixed = val('fixed'), promo = val('promo');
    var gross = price * margin / 100;
    var profit = gross - fulfil - fixed - promo;
    var be = margin > 0 ? (fulfil + fixed + promo) / (margin / 100) : 0;
    var ratio = price > 0 ? fulfil / price * 100 : 0;

    document.getElementById('out-price').textContent = price.toFixed(0) + ' 元';
    document.getElementById('out-margin').textContent = margin.toFixed(1) + '%';
    document.getElementById('out-fulfil').textContent = fulfil.toFixed(1) + ' 元';
    document.getElementById('out-fixed').textContent = fixed.toFixed(1) + ' 元';
    document.getElementById('out-promo').textContent = promo.toFixed(1) + ' 元';

    var big = document.getElementById('calc-profit');
    big.textContent = money(profit);
    big.classList.toggle('pos', profit > 0.05);
    big.classList.toggle('neg', profit < -0.05);

    document.getElementById('calc-gross').textContent = money(gross);
    document.getElementById('calc-fulfil-val').textContent = money(-fulfil);
    document.getElementById('calc-fixed-val').textContent = money(-fixed);
    document.getElementById('calc-promo-val').textContent = money(-promo);
    var p2 = document.getElementById('calc-profit2');
    p2.textContent = money(profit);
    p2.className = profit > 0.05 ? 'pos' : (profit < -0.05 ? 'neg' : '');
    document.getElementById('calc-be').textContent = margin > 0 ? be.toFixed(1) + ' 元' : '—';
    document.getElementById('calc-ratio').textContent = ratio.toFixed(1) + '%';

    var note = document.getElementById('calc-profit-note');
    if (profit > 0.05) note.textContent = '盈利：每单赚 ' + profit.toFixed(2) + ' 元，客单价高于盈亏平衡点。';
    else if (profit < -0.05) note.textContent = '亏损：每单亏 ' + Math.abs(profit).toFixed(2) + ' 元，补贴或履约成本压过了毛利。';
    else note.textContent = '刚好打平：每单利润约 0 元，正好压在盈亏线上。';
  }

  ids.forEach(function (id) { els[id].addEventListener('input', render); });

  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = btn.getAttribute('data-preset').split(',');
      els.price.value = p[0]; els.margin.value = p[1]; els.fulfil.value = p[2];
      els.fixed.value = p[3]; els.promo.value = p[4];
      document.querySelectorAll('[data-preset]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      render();
    });
  });

  render();
})();
