(function () {
  const tabEncrypt = document.getElementById('tabEncrypt');
  const tabDecrypt = document.getElementById('tabDecrypt');
  const encryptPanel = document.getElementById('encryptPanel');
  const decryptPanel = document.getElementById('decryptPanel');

  const plainText = document.getElementById('plainText');
  const encryptPass = document.getElementById('encryptPass');
  const btnGenerate = document.getElementById('btnGenerate');

  const linkResult = document.getElementById('linkResult');
  const linkText = document.getElementById('linkText');
  const btnCopy = document.getElementById('btnCopy');

  const cipherInput = document.getElementById('cipherInput');
  const decryptPass = document.getElementById('decryptPass');
  const btnDecrypt = document.getElementById('btnDecrypt');
  const decryptedBox = document.getElementById('decryptedBox');

  function toBase64Url(str) {
    return str.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(str) {
    let s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return s;
  }

  function switchTab(mode) {
    const isEncrypt = mode === 'encrypt';
    tabEncrypt.classList.toggle('active', isEncrypt);
    tabDecrypt.classList.toggle('active', !isEncrypt);
    encryptPanel.hidden = !isEncrypt;
    decryptPanel.hidden = isEncrypt;
  }

  tabEncrypt.addEventListener('click', () => switchTab('encrypt'));
  tabDecrypt.addEventListener('click', () => switchTab('decrypt'));

  btnGenerate.addEventListener('click', () => {
    if (typeof CryptoJS === 'undefined') {
      alert('加密库未加载成功，请检查网络后刷新页面。');
      return;
    }

    const text = plainText.value.trim();
    const pass = encryptPass.value.trim();

    if (!text || !pass) {
      alert('请先填写内容和暗号。');
      return;
    }

    try {
      const cipher = CryptoJS.AES.encrypt(text, pass).toString();
      const encoded = toBase64Url(cipher);
      const baseUrl = location.origin + location.pathname;
      const fullLink = baseUrl + '#read=' + encoded;

      linkText.textContent = fullLink;
      linkResult.classList.add('show');
    } catch (err) {
      alert('生成失败：' + err.message);
    }
  });

  btnCopy.addEventListener('click', async () => {
    const text = linkText.textContent;
    if (!text) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      btnCopy.textContent = '已复制 ✅';
      setTimeout(() => (btnCopy.textContent = '复制链接'), 1500);
    } catch (err) {
      alert('复制失败，请长按手动复制。');
    }
  });

  btnDecrypt.addEventListener('click', () => {
    if (typeof CryptoJS === 'undefined') {
      alert('解密库未加载成功，请检查网络后刷新页面。');
      return;
    }

    const rawCipher = cipherInput.value.trim();
    const pass = decryptPass.value.trim();

    if (!rawCipher || !pass) {
      alert('请确认密文和暗号都已填写。');
      return;
    }

    try {
      const cipher = fromBase64Url(rawCipher);
      const bytes = CryptoJS.AES.decrypt(cipher, pass);
      const result = bytes.toString(CryptoJS.enc.Utf8);

      if (!result) {
        decryptedBox.textContent = '解密失败：暗号不对，或者密文不完整。';
        decryptedBox.classList.add('show');
        return;
      }

      decryptedBox.textContent = '💌 解密内容：\n\n' + result;
      decryptedBox.classList.add('show');

      if (typeof confetti === 'function') {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    } catch (err) {
      decryptedBox.textContent = '解密失败：密文格式异常或暗号错误。';
      decryptedBox.classList.add('show');
    }
  });

  // 读取 URL hash：#read=xxxx
  function checkHash() {
    const hash = location.hash || '';
    if (hash.startsWith('#read=')) {
      const encoded = hash.slice(6);
      if (encoded) {
        cipherInput.value = encoded;
        switchTab('decrypt');
        decryptedBox.textContent = '已读取密文，请输入暗号后点击“解密查看”。';
        decryptedBox.classList.add('show');
      }
    }
  }

  checkHash();
  window.addEventListener('hashchange', checkHash);
})();