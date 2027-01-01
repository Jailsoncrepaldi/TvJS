/* Controle pelo celular (lado da TV) — WebRTC via PeerJS */
(function () {
  var CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
  function load(src, ok, fail) { var s = document.createElement('script'); s.src = CDN + src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); }
  function newCode() { var a = new Uint32Array(1); crypto.getRandomValues(a); return String(100000 + a[0] % 900000); }
  var code, conns = [], last = '', tries = 0, peer;
  try { code = localStorage.getItem('tvr_code'); } catch (e) {}
  if (!code) code = newCode();

  var btn = document.createElement('button'), box = document.createElement('div');
  btn.textContent = '📱 Controle';
  btn.style.cssText = 'position:fixed;right:12px;top:12px;z-index:9999;padding:8px 12px;border-radius:10px;border:1px solid #555;background:#16181c;color:#fff;cursor:pointer';
  box.style.cssText = 'position:fixed;right:12px;top:56px;z-index:9999;display:none;width:230px;padding:14px;border-radius:14px;background:#fff;color:#111;text-align:center;font:14px system-ui';
  box.innerHTML = '<div id="tvr-qr" style="display:flex;justify-content:center"></div><p>Código:</p><b style="font-size:32px;letter-spacing:4px" id="tvr-code"></b><p id="tvr-st">Conectando…</p>';
  document.body.append(btn, box);
  btn.onclick = function (e) { e.stopPropagation(); box.style.display = box.style.display === 'none' ? 'block' : 'none'; };
  document.addEventListener('fullscreenchange', function () { var f = !!document.fullscreenElement; btn.hidden = f; if (f) box.style.display = 'none'; });
  function el(id) { return document.getElementById(id); }
  function status(t) { el('tvr-st').textContent = t; }

  function drawCode() {
    try { localStorage.setItem('tvr_code', code); } catch (e) {}
    el('tvr-code').textContent = code;
    if (location.protocol === 'file:') return;
    load('qrcodejs/1.0.0/qrcode.min.js', function () {
      el('tvr-qr').innerHTML = '';
      new QRCode(el('tvr-qr'), { text: new URL('controle.html?c=' + code, location.href).href, width: 180, height: 180 });
    });
  }

  function click(id) { var b = el(id); if (b) b.click(); }
  function key(k) { (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }
  var BTN = { power: 'btnLiga', volup: 'btnVolMais', voldown: 'btnVolMenos', menu: 'btnMenu', info: 'btnInfo', chup: 'btnProx', chdown: 'btnAnt' };
  var KEYS = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', ok: 'Enter', back: 'Escape', mute: 'm' };
  function run(c) {
    if (BTN[c]) click(BTN[c]);
    else if (KEYS[c]) key(KEYS[c]);
    else if (/^[0-9]$/.test(c)) key(c);
  }

  function state() {
    try {
      if (!ligada) return 'TV desligada';
      var c = canalAtual();
      return c.numero + ' · ' + c.nome;
    } catch (e) { return 'TV conectada'; }
  }
  function push(force) {
    var s = state();
    if (!force && s === last) return;
    last = s;
    conns.forEach(function (c) { if (c.open) c.send({ st: s }); });
  }
  setInterval(push, 1000);

  function start() {
    peer = new Peer('tv90remote-' + code);
    peer.on('open', function () { tries = 0; drawCode(); status('Pronto para parear'); });
    peer.on('connection', function (c) {
      conns.push(c);
      c.on('open', function () { status('Celular conectado'); push(true); });
      c.on('data', function (m) { if (typeof m === 'string') { run(m); setTimeout(push, 150); } });
      c.on('close', function () { conns = conns.filter(function (x) { return x !== c; }); if (!conns.length) status('Pronto para parear'); });
    });
    peer.on('disconnected', function () { setTimeout(function () { if (!peer.destroyed) peer.reconnect(); }, 3000); });
    peer.on('error', function (e) {
      if (e.type === 'unavailable-id') { peer.destroy(); if (++tries > 4) { code = newCode(); tries = 0; } setTimeout(start, 3000); }
      else { status('Sem conexão, tentando…'); if (peer.destroyed) setTimeout(start, 5000); }
    });
  }
  load('peerjs/1.5.4/peerjs.min.js', start, function () { status('Não foi possível carregar o controle'); });
})();
