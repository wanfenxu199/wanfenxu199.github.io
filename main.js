(function () {
  function pad2(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  // 2027-01-01 00:00:00 北京时间 = UTC 2026-12-31 16:00:00
  var target = Date.UTC(2026, 11, 31, 16, 0, 0);
  var celebrated = false;

  var dEl = document.getElementById('d');
  var hEl = document.getElementById('h');
  var mEl = document.getElementById('m');
  var sEl = document.getElementById('s');
  var subEl = document.getElementById('countdownSub');

  function launchConfetti(count) {
    count = count || 45;
    try {
      var canvas = document.createElement('canvas');
      canvas.style.position = 'fixed';
      canvas.style.left = '0';
      canvas.style.top = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '9999';
      document.body.appendChild(canvas);

      var ctx = canvas.getContext('2d');
      var dpr = window.devicePixelRatio || 1;
      var W = window.innerWidth || document.documentElement.clientWidth || 360;
      var H = window.innerHeight || document.documentElement.clientHeight || 640;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var colors = ['#f5c451', '#e05a4a', '#38bdf8', '#a78bfa', '#34d399', '#ffffff'];
      var particles = [];
      var i, j;

      for (i = 0; i < count; i++) {
        particles.push({
          x: W / 2 + (Math.random() - 0.5) * 90,
          y: H * 0.42,
          vx: (Math.random() - 0.5) * 10,
          vy: -Math.random() * 11 - 3,
          size: 5 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          alpha: 1
        });
      }

      var start = Date.now();
      var raf = window.requestAnimationFrame || function (fn) {
        return setTimeout(function () { fn(Date.now()); }, 16);
      };

      function frame() {
        var now = Date.now();
        var elapsed = now - start;
        ctx.clearRect(0, 0, W, H);

        for (j = 0; j < particles.length; j++) {
          var p = particles[j];
          p.vy += 0.28;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          if (elapsed > 1100) p.alpha -= 0.03;

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }

        if (elapsed < 2200) {
          raf(frame);
        } else if (canvas.parentNode) {
          canvas.parentNode.removeChild(canvas);
        }
      }

      raf(frame);
    } catch (e) {}
  }

  window.launchConfetti = launchConfetti;

  function updateCountdown() {
    try {
      var diff = target - Date.now();

      if (diff <= 0) {
        if (dEl) dEl.textContent = '00';
        if (hEl) hEl.textContent = '00';
        if (mEl) mEl.textContent = '00';
        if (sEl) sEl.textContent = '00';
        if (subEl) subEl.textContent = '🎉 2027 新年快乐！';

        if (!celebrated) {
          celebrated = true;
          launchConfetti(80);
        }
        return;
      }

      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var minutes = Math.floor((diff % 3600000) / 60000);
      var seconds = Math.floor((diff % 60000) / 1000);

      if (dEl) dEl.textContent = String(days);
      if (hEl) hEl.textContent = pad2(hours);
      if (mEl) mEl.textContent = pad2(minutes);
      if (sEl) sEl.textContent = pad2(seconds);
    } catch (e) {}
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  if (document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        updateCountdown();
      }
    });
  }

  var fortunes = [
    { no: '第 1 签', level: '上上签', text: '岁岁常欢愉，万事皆胜意。\n宜：写代码、定计划、表白\n忌：熬夜、乱删文件\n批语：今年顺手得很，想做的事大胆做。' },
    { no: '第 2 签', level: '上上签', text: '旧疾当愈，新程启封。\n宜：体检、清理缓存、换新头像\n忌：内耗、拖延\n批语：逢考必过，所行皆坦途。' },
    { no: '第 3 签', level: '上上签', text: '灵感与财气同时在线。\n宜：开源、投稿、面试\n忌：封闭自己\n批语：想见的人能见到，想做的事能做成。' },
    { no: '第 4 签', level: '上签', text: '山高路远，皆有回甘。\n宜：收尾旧项目、补文档\n忌：烂尾、开太多坑\n批语：好运正在派送，耐心一点。' },
    { no: '第 5 签', level: '上签', text: '贵人运在线，卡住的问题会突然有解。\n宜：提问、求助、备份\n忌：闷头死磕\n批语：多和人聊两句，答案就来了。' },
    { no: '第 6 签', level: '上签', text: '柳暗花明，小目标稳步推进。\n宜：学习、锻炼、早睡\n忌：一口气改十版需求\n批语：把拖延的事做完，会有惊喜。' },
    { no: '第 7 签', level: '中签', text: '稳中向好，不必焦虑。\n宜：按部就班、存盘\n忌：深夜冲动下单\n批语：慢一点也是在往前走。' },
    { no: '第 8 签', level: '中签', text: '略有波折但无伤大雅。\n宜：看日志、查依赖版本\n忌：盲目升级\n批语：少改两版需求就是福报。' },
    { no: '第 9 签', level: '中签', text: '平淡是真，平安即吉。\n宜：喝水、散步、清缓存\n忌：和人抬杠\n批语：少内耗，运气自然回来。' },
    { no: '第 10 签', level: '下签', text: '水逆预警，但已到谷底。\n宜：早睡、备份、出门带伞\n忌：手抖删库、乱点陌生链接\n批语：坏运气到此为止，明天翻身。' },
    { no: '第 11 签', level: '下签', text: '小坑提醒签。\n宜：双重备份、先测再传\n忌：通宵赶工\n批语：踩过小坑，大坑自动绕路。' }
  ];

  var fortuneLevel = document.getElementById('fortuneLevel');
  var fortuneText = document.getElementById('fortuneText');
  var btnFortune = document.getElementById('btnFortune');

  var lastIndex = -1;

  btnFortune.addEventListener('click', function () {
    var idx = Math.floor(Math.random() * fortunes.length);
    while (fortunes.length > 1 && idx === lastIndex) {
      idx = Math.floor(Math.random() * fortunes.length);
    }
    lastIndex = idx;

    var item = fortunes[idx];
    fortuneLevel.textContent = item.no + ' · ' + item.level;
    fortuneText.textContent = item.text;

    if (item.level === '上上签' || item.level === '上签') {
      window.launchConfetti(45);
    }
  });
})();