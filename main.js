(function () {
  // ===== 原生轻量撒花，不依赖任何库 =====
  window.launchConfetti = function (count) {
    count = count || 45;
    const canvas = document.createElement('canvas');
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#f5c451', '#e05a4a', '#38bdf8', '#a78bfa', '#34d399', '#ffffff'];
    const particles = [];

    for (let i = 0; i < count; i++) {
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

    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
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
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(frame);
  };

  // ===== 倒计时 =====
  const target = new Date('2027-01-01T00:00:00+08:00').getTime();
  let celebrated = false;

  const dEl = document.getElementById('d');
  const hEl = document.getElementById('h');
  const mEl = document.getElementById('m');
  const sEl = document.getElementById('s');
  const subEl = document.getElementById('countdownSub');

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown() {
    const diff = target - Date.now();

    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      subEl.textContent = '🎉 2027 新年快乐！';
      if (!celebrated) {
        celebrated = true;
        window.launchConfetti(80);
      }
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    dEl.textContent = String(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(minutes);
    sEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===== 抽签 / 算命 =====
  const fortunes = [
    {
      no: '第 1 签',
      level: '上上签',
      text: '岁岁常欢愉，万事皆胜意。\n宜：写代码、定计划、表白\n忌：熬夜、乱删文件\n批语：今年顺手得很，想做的事大胆做。'
    },
    {
      no: '第 2 签',
      level: '上上签',
      text: '旧疾当愈，新程启封。\n宜：体检、清理缓存、换新头像\n忌：内耗、拖延\n批语：逢考必过，所行皆坦途。'
    },
    {
      no: '第 3 签',
      level: '上上签',
      text: '灵感与财气同时在线。\n宜：开源、投稿、面试\n忌：封闭自己\n批语：想见的人能见到，想做的事能做成。'
    },
    {
      no: '第 4 签',
      level: '上签',
      text: '山高路远，皆有回甘。\n宜：收尾旧项目、补文档\n忌：烂尾、开太多坑\n批语：好运正在派送，耐心一点。'
    },
    {
      no: '第 5 签',
      level: '上签',
      text: '贵人运在线，卡住的问题会突然有解。\n宜：提问、求助、备份\n忌：闷头死磕\n批语：多和人聊两句，答案就来了。'
    },
    {
      no: '第 6 签',
      level: '上签',
      text: '柳暗花明，小目标稳步推进。\n宜：学习、锻炼、早睡\n忌：一口气改十版需求\n批语：把拖延的事做完，会有惊喜。'
    },
    {
      no: '第 7 签',
      level: '中签',
      text: '稳中向好，不必焦虑。\n宜：按部就班、存盘\n忌：深夜冲动下单\n批语：慢一点也是在往前走。'
    },
    {
      no: '第 8 签',
      level: '中签',
      text: '略有波折但无伤大雅。\n宜：看日志、查依赖版本\n忌：盲目升级\n批语：少改两版需求就是福报。'
    },
    {
      no: '第 9 签',
      level: '中签',
      text: '平淡是真，平安即吉。\n宜：喝水、散步、清缓存\n忌：和人抬杠\n批语：少内耗，运气自然回来。'
    },
    {
      no: '第 10 签',
      level: '下签',
      text: '水逆预警，但已到谷底。\n宜：早睡、备份、出门带伞\n忌：手抖删库、乱点陌生链接\n批语：坏运气到此为止，明天翻身。'
    },
    {
      no: '第 11 签',
      level: '下签',
      text: '小坑提醒签。\n宜：双重备份、先测再传\n忌：通宵赶工\n批语：踩过小坑，大坑自动绕路。'
    }
  ];

  const fortuneLevel = document.getElementById('fortuneLevel');
  const fortuneText = document.getElementById('fortuneText');
  const btnFortune = document.getElementById('btnFortune');

  let lastIndex = -1;

  btnFortune.addEventListener('click', () => {
    let idx = Math.floor(Math.random() * fortunes.length);
    while (fortunes.length > 1 && idx === lastIndex) {
      idx = Math.floor(Math.random() * fortunes.length);
    }
    lastIndex = idx;

    const item = fortunes[idx];
    fortuneLevel.textContent = item.no + ' · ' + item.level;
    fortuneText.textContent = item.text;

    if (item.leve