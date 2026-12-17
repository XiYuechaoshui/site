// 即时零售小测验
(function () {
  var questions = [
    {
      q: '即时零售品类结构中，生鲜食品、酒水饮料、米面粮油合计约占多少？',
      opts: ['约 28%', '约 48%', '约 78%', '约 98%'],
      answer: 2,
      explain: '三类合计约 77.6%，接近 78%。全是存量刚需，说明它替代的是“下楼去超市”，而不是“上淘宝”。'
    },
    {
      q: '2024 年中国即时零售成交规模约为多少？',
      opts: ['7810 亿元', '1.2 万亿元', '2 万亿元', '5000 亿元'],
      answer: 0,
      explain: '2024 年成交规模 7810 亿元，同比 +20.15%。1–1.2 万亿元是 2026 年预测，2 万亿元是 2030 年预测。'
    },
    {
      q: '在单均利润的四个杠杆中，报告认为唯一能随规模（密度）提升自动变好的是？',
      opts: ['提客单价', '降履约成本', '提毛利率', '降补贴'],
      answer: 1,
      explain: '四个杠杆当下边际效果都在 1 元左右，但只有履约成本能靠密度与无人配送持续下降——这就是行业最终回到“密度竞赛”的原因。'
    },
    {
      q: '京东秒送“高质量低份额”路径的胜负手是什么？',
      opts: ['份额排名第一', '补贴力度最大', '秒送仓的利用率', '广告投放规模'],
      answer: 2,
      explain: '京东把履约能力产品化，向全行业开放秒送仓，赚的是“卖铲子”的钱。只要仓能装进足够多的第三方订单，就不必赢下补贴战。'
    },
    {
      q: '同一季度四家机构给出的平台份额相差可达 10 个百分点，主要原因是？',
      opts: ['统计错误', '统计口径不同', '平台更名', '汇率变动'],
      answer: 1,
      explain: '差异来自是否含餐饮外卖、按订单量还是交易额、是否含下沉市场。引用份额时必须声明口径、注明时点，并用第二家数据交叉验证。'
    },
    {
      q: '2026 年 7 月九部门文件对平台补贴的要求是？',
      opts: ['鼓励平台加大补贴', '禁止平台强制或变相强制商户承担补贴', '取消所有促销活动', '只允许 0 元购'],
      answer: 1,
      explain: '政策明确禁止平台强制或变相强制商户承担补贴、禁止“0 元购”，并要求算法推荐与流量分配公平透明，相当于把补贴战的合法性抽走了一半。'
    }
  ];

  var form = document.getElementById('quiz-form');
  if (!form) return;

  questions.forEach(function (item, qi) {
    var field = document.createElement('fieldset');
    field.className = 'question';
    field.setAttribute('data-qi', String(qi));
    var legend = document.createElement('legend');
    legend.innerHTML = '<span class="qnum">Q' + (qi + 1) + '</span>';
    legend.appendChild(document.createTextNode(item.q));
    field.appendChild(legend);
    item.opts.forEach(function (opt, oi) {
      var label = document.createElement('label');
      label.className = 'option';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'q' + qi;
      input.value = String(oi);
      var span = document.createElement('span');
      span.textContent = opt;
      label.appendChild(input);
      label.appendChild(span);
      field.appendChild(label);
    });
    var ex = document.createElement('p');
    ex.className = 'explain';
    ex.hidden = true;
    ex.textContent = '解析：' + item.explain;
    field.appendChild(ex);
    form.appendChild(field);
  });

  var result = document.getElementById('quiz-result');

  document.getElementById('quiz-submit').addEventListener('click', function () {
    var score = 0, unanswered = 0;
    questions.forEach(function (item, qi) {
      var field = form.querySelector('fieldset[data-qi="' + qi + '"]');
      var opts = field.querySelectorAll('.option');
      opts.forEach(function (l) { l.classList.remove('correct', 'wrong'); });
      var picked = field.querySelector('input:checked');
      if (!picked) {
        unanswered++;
        opts[item.answer].classList.add('correct');
      } else if (parseInt(picked.value, 10) === item.answer) {
        score++;
        opts[item.answer].classList.add('correct');
      } else {
        picked.parentElement.classList.add('wrong');
        opts[item.answer].classList.add('correct');
      }
      field.querySelector('.explain').hidden = false;
      field.querySelectorAll('input').forEach(function (i) { i.disabled = true; });
    });
    result.hidden = false;
    var msg = score === questions.length ? '满分！你已经是即时零售分析师了。'
      : score >= 4 ? '不错，大部分关键结论都抓住了。'
      : '再回去看看前面的分析吧，重点在市场规模、单均账本和竞争格局。';
    result.innerHTML = '';
    var b = document.createElement('b');
    b.textContent = '得分：' + score + ' / ' + questions.length + (unanswered ? '（有 ' + unanswered + ' 题未作答）' : '');
    var s = document.createElement('span');
    s.textContent = msg;
    result.appendChild(b);
    result.appendChild(s);
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  document.getElementById('quiz-reset').addEventListener('click', function () {
    form.reset();
    form.querySelectorAll('fieldset').forEach(function (f) {
      f.querySelectorAll('.option').forEach(function (l) { l.classList.remove('correct', 'wrong'); });
      f.querySelector('.explain').hidden = true;
      f.querySelectorAll('input').forEach(function (i) { i.disabled = false; });
    });
    result.hidden = true;
    result.innerHTML = '';
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
