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
  box.style.cssText = 'position:fixed;right:12px;top:70px;z-index:9999;display:none;width:230px;padding:14px;border-radius:14px;background:#fff;color:#111;text-align:center;font:14px system-ui';
  box.innerHTML = '<div id="tvr-qr" style="display:flex;justify-content:center"></div><p>Código:</p><b style="font-size:32px;letter-spacing:4px" id="tvr-code"></b><p id="tvr-st">Conectando…</p>';
  // menu do canto: Skins + Controle
  var css = document.createElement('style');
  css.textContent = '#tvr-menu{position:fixed;top:14px;right:14px;z-index:80;display:flex;gap:8px;transition:opacity .25s}' +
    'body.painel-aberto #tvr-menu{top:76px}' +
    '#tvr-menu.oculto{opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}' +
    '#tvr-menu #btnSkins{position:static!important}' +
    'body.tvr-cheia #barra,body.tvr-cheia #faixaTopo{display:none!important}' +
    'html body.tvr-cheia #tela{top:0!important;left:0!important;right:0!important;width:100%!important}';
  document.head.appendChild(css);
  var menu = document.createElement('div'), skins = el('btnSkins'), timer;
  menu.id = 'tvr-menu';
  if (skins) { btn.style.cssText = ''; btn.className = 'tvr-btn'; var cs = getComputedStyle(skins);
    ['font', 'color', 'background', 'border', 'borderRadius', 'padding', 'cursor'].forEach(function (p) { btn.style[p] = cs[p]; });
    menu.appendChild(skins); }
  menu.appendChild(btn);
  document.body.append(menu, box);

  function cheia() { return !!document.fullscreenElement || document.body.classList.contains('tela-cheia') || matchMedia('(display-mode: fullscreen)').matches; }
  function esconde() { clearTimeout(timer); menu.classList.add('oculto'); }
  function mostra() {
    if (cheia()) { esconde(); box.style.display = 'none'; return; }
    menu.classList.remove('oculto');
    clearTimeout(timer);
    timer = setTimeout(function () { if (!menu.matches(':hover')) esconde(); else mostra(); }, 3500);
  }
  ['mousemove', 'touchstart', 'focusin'].forEach(function (ev) { document.addEventListener(ev, mostra, { passive: true }); });
  document.documentElement.addEventListener('mouseleave', esconde);
  document.addEventListener('fullscreenchange', mostra);
  window.addEventListener('resize', mostra);
  btn.onclick = function (e) { e.stopPropagation(); box.style.top = (menu.getBoundingClientRect().bottom + 8) + 'px'; box.style.display = box.style.display === 'none' ? 'block' : 'none'; };
  mostra();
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
  // O navegador não deixa um comando remoto abrir a tela cheia real:
  // sem isso, a TV apenas ocupa a janela toda (classe "tela-cheia").
  function janela(on) { ['tela-cheia', 'tvr-cheia', 'btv-tela-cheia'].forEach(function (n) { document.body.classList.toggle(n, on); }); mostra(); window.dispatchEvent(new Event('resize')); }
  function tela() {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (document.body.classList.contains('tela-cheia')) return janela(false);
    janela(true);
    var p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    if (p && p.catch) p.catch(function () {});
  }
  var sair = el('btnSairTela');
  if (sair) { var original = sair.onclick; sair.onclick = function (e) { if (!document.fullscreenElement && document.body.classList.contains('tela-cheia')) janela(false); else if (original) original.call(sair, e); }; }
  function run(c) {
    if (c === 'full') return tela();
    var SKINS = { 'skin:normal': ['index.html', 'normal'], 'skin:nostalgica': ['tv-skin90.html', 'nostalgica'], 'skin:btv': ['tv-SkinBTV.html', 'btv'] };
    if (SKINS.hasOwnProperty(c)) {
      try { localStorage.setItem('tv-skin-escolhida', SKINS[c][1]); } catch (e) {}
      location.href = SKINS[c][0];
      return;
    }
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
      c.on('open', function () { status('Celular conectado'); box.style.display = 'none'; push(true); });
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
