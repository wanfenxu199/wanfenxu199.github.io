(function () {
  // ===== 倒计时：2027-01-01 00:00:00 北京时间 =====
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

  function celebrate() {
    if (typeof confetti !== 'function') return;
    const duration = 2500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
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
        celebrate();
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

  // ===== 抽福袋 / 求签 =====
  const fortunes = [
    { level: '上上签', text: '岁岁常欢愉，万事皆胜意。代码零报错，愿望全落地。' },
    { level: '上上签', text: '旧疾当愈，新程启封。2027，逢考必过，所行皆坦途。' },
    { level: '上上签', text: '灵感与财气同时在线，想见的人能见到，想做的事能做成。' },
    { level: '上签', text: '山高路远，皆有回甘。手头项目顺利收尾，好运正在派送。' },
    { level: '上签', text: '贵人运在线，卡住的问题会突然有解，记得多备份。' },
    { level: '上签', text: '柳暗花明，小目标稳步推进，适合把拖延的事一口气做完。' },
    { level: '中签', text: '稳中向好，不必焦虑。慢一点也是在往前走，注意休息别熬夜。' },
    { level: '中签', text: '略有波折但无伤大雅，少改两版需求就是福报。' },
    { level: '中签', text: '平淡是真，按部就班即可。多喝水、多存盘、少内耗。' },
    { level: '下签', text: '水逆退散！今天适合早睡、备份代码、清理缓存，明天再战。' },
    { level: '下签', text: '小坑预警：出门带伞、文件勤保存、别乱点陌生链接，坏运气到此为止。' }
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
    fortuneLevel.textContent = item.level;
    fortuneText.textContent = item.text;

    if (typeof confetti === 'function' && (item.level === '上上签' || item.level === '上签')) {
      confetti({ particleCount: 45, spread: 65, origin: { y: 0.75 } });
    }
  });
})();