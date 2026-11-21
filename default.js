/* ShopVibe – Default hero (magic shopping box: lid opens, sneaker + watch + sunglasses pop out, then go back in)
   Add ONE line before </body> in index.php (replace the chhath.js / diwali.js line):  <script src="default.js"></script>
   Change any text in the CONFIG block below. */
(function () {
  var hero = document.querySelector('.hero');
  if (!hero) return;

  /* ============ CONFIG (edit freely) ============ */
  var CONFIG = {
    badge: '🛍️ Welcome to ShopVibe — new arrivals every day',
    items: ['shoe', 'watch', 'glasses'],   // order = left, right, top  (choose from: shoe, watch, glasses)
    tagTop: '✨ New Arrivals',
    tagBottom: '🚚 Free Delivery',
    sparkles: true
  };

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CYCLE = '10s';

  /* ============ CSS ============ */
  var css = '' +
  '.hero>.hero-text,.hero>.vibe-scene{position:relative;z-index:1}' +
  '.vb-badge{display:inline-flex;align-items:center;gap:8px;margin-bottom:18px;padding:8px 16px;border-radius:999px;' +
    'font:600 14px/1.2 Arial,sans-serif;color:#c9f7ff;background:linear-gradient(90deg,rgba(0,234,255,.18),rgba(255,60,172,.18));' +
    'border:1px solid rgba(0,234,255,.45);box-shadow:0 0 22px rgba(0,234,255,.22);animation:vbGlow 2.6s ease-in-out infinite}' +
  '@keyframes vbGlow{50%{box-shadow:0 0 34px rgba(255,60,172,.5)}}' +

  '.vibe-scene{--s:1;position:relative;width:440px;height:440px;flex:none;animation:vbIn 1.2s ease both}' +
  '@keyframes vbIn{from{opacity:0;transform:translateX(90px) scale(.9)}to{opacity:1;transform:none}}' +
  '.vb-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}' +
  '.vb-halo{position:absolute;inset:6%;border-radius:50%;background:radial-gradient(circle,rgba(0,234,255,.30),rgba(255,60,172,.16) 55%,transparent 72%);' +
    'filter:blur(8px);animation:vbPulse 3.6s ease-in-out infinite}' +
  '@keyframes vbPulse{50%{transform:scale(1.1);opacity:.8}}' +

  /* lid + light beams (open / close loop) */
  '.vb-lid{transform-origin:220px 272px;animation:vbLid ' + CYCLE + ' ease-in-out infinite}' +
  '@keyframes vbLid{0%,6%{transform:none}9%{transform:translate(-5px,-5px) rotate(-3deg)}12%{transform:translate(4px,-3px) rotate(3deg)}' +
    '14%{transform:translate(-2px,-2px) rotate(-1deg)}19%,93%{transform:translate(-132px,40px) rotate(-64deg)}99%,100%{transform:none}}' +
  '.vb-beam{opacity:0;transform-origin:220px 292px;animation:vbBeam ' + CYCLE + ' ease-in-out infinite}' +
  '@keyframes vbBeam{0%,14%{opacity:0}22%{opacity:.9}35%,80%{opacity:.6}88%,100%{opacity:0}}' +

  /* popping products */
  '.vb-item{--x:calc(var(--tx) * var(--s));--y:calc(var(--ty) * var(--s));position:absolute;left:50%;top:66%;width:calc(var(--w) * var(--s));' +
    'transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(var(--r));' +
    'opacity:0;animation:vbPop ' + CYCLE + ' infinite;animation-delay:var(--dl)}' +
  '.vb-item .vb-fl{animation:vbFloat 3.4s ease-in-out infinite;animation-delay:var(--dl)}' +
  '.vb-item svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 10px 18px rgba(0,0,0,.5)) drop-shadow(0 0 14px rgba(0,234,255,.35))}' +
  '@keyframes vbPop{' +
    '0%,17%{opacity:0;transform:translate(-50%,-50%) scale(.15) rotate(0deg);animation-timing-function:cubic-bezier(.2,.8,.3,1)}' +
    '19%{opacity:1}' +
    '29%{opacity:1;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y) - 16px)) scale(1.14) rotate(var(--r));animation-timing-function:ease-in-out}' +
    '34%,72%{opacity:1;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1) rotate(var(--r));animation-timing-function:ease-in}' +
    '82%{opacity:1;transform:translate(-50%,-50%) scale(.15) rotate(0deg)}' +
    '83%,100%{opacity:0;transform:translate(-50%,-50%) scale(.15) rotate(0deg)}}' +
  '@keyframes vbFloat{50%{transform:translateY(-9px) rotate(2deg)}}' +
  '.vb-sec{transform-origin:45px 60px;animation:vbTick 6s linear infinite}' +
  '@keyframes vbTick{to{transform:rotate(360deg)}}' +

  '.vb-tag{position:absolute;padding:9px 15px;border-radius:14px;font:700 13px/1 Arial,sans-serif;color:#fff;white-space:nowrap;z-index:3;' +
    'background:rgba(10,13,30,.78);border:1px solid rgba(0,234,255,.45);box-shadow:0 10px 26px rgba(0,0,0,.45);backdrop-filter:blur(8px);animation:vbTag 4.4s ease-in-out infinite}' +
  '.vb-tag.t1{left:0;top:10%}.vb-tag.t2{right:0;bottom:12%;border-color:rgba(255,60,172,.5);animation-delay:-2.2s}' +
  '@keyframes vbTag{50%{transform:translateY(-12px)}}' +
  '.vb-spark{position:absolute;width:12px;height:12px;background:#9ff4ff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);' +
    'filter:drop-shadow(0 0 6px #00eaff);animation:vbTw 2.4s ease-in-out infinite}' +
  '.vb-spark:nth-of-type(3n){background:#ff9bd8;filter:drop-shadow(0 0 6px #ff3cac)}' +
  '@keyframes vbTw{0%,100%{opacity:.15;transform:scale(.4) rotate(0)}50%{opacity:1;transform:scale(1) rotate(90deg)}}' +

  'html.dm-invert .vibe-scene{filter:invert(1) hue-rotate(180deg)}' +

  '@media (max-width:900px){.vibe-scene{--s:.77;width:min(340px,86vw);height:min(340px,86vw)}' +
    '.vb-tag{font-size:11px;padding:7px 11px}.vb-badge{font-size:12px}}' +
  '@media (prefers-reduced-motion:reduce){.vibe-scene *,.vb-badge{animation:none!important}' +
    '.vb-item{opacity:1}.vb-lid{transform:translate(-132px,40px) rotate(-64deg)}.vb-beam{opacity:.6}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ============ Badge above the heading ============ */
  var text = hero.querySelector('.hero-text');
  if (text && CONFIG.badge) {
    var b = document.createElement('div');
    b.className = 'vb-badge';
    b.textContent = CONFIG.badge;
    text.insertBefore(b, text.firstChild);
  }

  /* ============ Product drawings ============ */
  var i;
  var ticks = '';
  for (i = 0; i < 12; i++) {
    ticks += '<line x1="45" y1="38" x2="45" y2="' + (i % 3 === 0 ? 42 : 40) + '" stroke="#9ff4ff" stroke-width="' + (i % 3 === 0 ? 2 : 1) + '" transform="rotate(' + (i * 30) + ' 45 60)"/>';
  }

  var ART = {
    shoe: {
      w: 132, r: '-9deg', tx: -112, ty: -138, dl: '0s',
      svg:
        '<svg viewBox="0 0 128 80" aria-hidden="true">' +
        '<defs><linearGradient id="vbShoeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5fc0"/><stop offset="1" stop-color="#7a2cff"/></linearGradient></defs>' +
        '<path d="M8 58 H120 Q125 58 124 64 Q122 73 111 74 H18 Q7 74 8 62Z" fill="#f4f7ff"/>' +
        '<path d="M8 66 H124" stroke="#00eaff" stroke-width="3"/>' +
        '<path d="M11 58 Q8 40 16 30 Q18 14 34 13 L44 21 Q46 33 58 38 Q80 40 98 48 Q116 53 121 58Z" fill="url(#vbShoeG)"/>' +
        '<path d="M16 30 Q18 14 34 13 L44 21 Q38 27 30 24 Q22 28 16 30Z" fill="#2a1240"/>' +
        '<path d="M99 49 Q116 53 121 58 L98 58Z" fill="#00eaff"/>' +
        '<path d="M52 38 l8-8 M62 41 l8-8 M72 43 l8-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M24 52 Q54 57 84 44" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>' +
        '</svg>'
    },
    watch: {
      w: 84, r: '8deg', tx: 132, ty: -128, dl: '.4s',
      svg:
        '<svg viewBox="0 0 90 120" aria-hidden="true">' +
        '<defs><linearGradient id="vbCase" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f9ff"/><stop offset="1" stop-color="#3fb9d6"/></linearGradient></defs>' +
        '<rect x="28" y="0" width="34" height="40" rx="8" fill="#241a3c"/><rect x="28" y="80" width="34" height="40" rx="8" fill="#241a3c"/>' +
        '<rect x="30" y="100" width="30" height="3" fill="#ff3cac"/>' +
        '<rect x="74" y="53" width="7" height="14" rx="3" fill="#9ff4ff"/>' +
        '<circle cx="45" cy="60" r="32" fill="url(#vbCase)" stroke="#00eaff" stroke-width="3"/>' +
        '<circle cx="45" cy="60" r="26" fill="#0b1226"/>' + ticks +
        '<line x1="45" y1="60" x2="45" y2="44" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' +
        '<line x1="45" y1="60" x2="58" y2="66" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' +
        '<line class="vb-sec" x1="45" y1="66" x2="45" y2="39" stroke="#ff3cac" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="45" cy="60" r="3" fill="#ff3cac"/>' +
        '</svg>'
    },
    glasses: {
      w: 124, r: '-4deg', tx: 0, ty: -212, dl: '.8s',
      svg:
        '<svg viewBox="0 0 140 60" aria-hidden="true">' +
        '<defs><linearGradient id="vbLens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a2150"/><stop offset=".6" stop-color="#0b1226"/><stop offset="1" stop-color="#0f6b86"/></linearGradient></defs>' +
        '<path d="M62 20 Q70 12 78 20" stroke="#ff3cac" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M6 16 L0 10 M134 16 L140 10" stroke="#ff3cac" stroke-width="4" stroke-linecap="round"/>' +
        '<g id="vbL"><path d="M6 14 Q6 10 12 10 H54 Q62 10 62 18 Q62 46 38 48 Q8 48 6 14Z" fill="url(#vbLens)" stroke="#ff3cac" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M16 16 L34 16 L20 34Z" fill="#fff" opacity=".22"/></g>' +
        '<g transform="translate(140 0) scale(-1 1)"><path d="M6 14 Q6 10 12 10 H54 Q62 10 62 18 Q62 46 38 48 Q8 48 6 14Z" fill="url(#vbLens)" stroke="#ff3cac" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M16 16 L34 16 L20 34Z" fill="#fff" opacity=".22"/></g>' +
        '</svg>'
    }
  };

  /* ============ Scene on the right side ============ */
  var scene = document.createElement('div');
  scene.className = 'vibe-scene';

  /* back layer: glow, light beams, inside of the box, lid */
  var back =
    '<svg class="vb-svg" viewBox="0 0 440 440" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="vbBeamG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9ff4ff" stop-opacity=".55"/><stop offset="1" stop-color="#00eaff" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="vbLidG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5fc0"/><stop offset="1" stop-color="#9b2bd6"/></linearGradient>' +
    '</defs>' +
    '<g class="vb-beam"><polygon points="150,292 290,292 380,20 60,20" fill="url(#vbBeamG)"/></g>' +
    '<ellipse cx="220" cy="292" rx="96" ry="15" fill="#05070f"/>' +
    '<ellipse cx="220" cy="292" rx="80" ry="9" fill="#00eaff" opacity=".55"/>' +
    '<g class="vb-lid">' +
      '<rect x="106" y="252" width="228" height="38" rx="9" fill="url(#vbLidG)"/>' +
      '<rect x="106" y="252" width="228" height="9" rx="4" fill="#fff" opacity=".18"/>' +
      '<rect x="203" y="252" width="34" height="38" fill="#00eaff"/>' +
      '<path d="M220 252 C190 214 150 226 176 250 C190 258 212 254 220 252Z" fill="#00eaff"/>' +
      '<path d="M220 252 C250 214 290 226 264 250 C250 258 228 254 220 252Z" fill="#00c9e0"/>' +
      '<circle cx="220" cy="250" r="9" fill="#ff3cac"/>' +
    '</g>' +
    '</svg>';

  /* front layer: front wall of the box (hides items while they are still inside) */
  var front =
    '<svg class="vb-svg" viewBox="0 0 440 440" aria-hidden="true" style="z-index:2">' +
    '<defs><linearGradient id="vbBodyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2be2"/><stop offset="1" stop-color="#4a1590"/></linearGradient></defs>' +
    '<ellipse cx="220" cy="410" rx="120" ry="14" fill="#000" opacity=".35"/>' +
    '<rect x="118" y="290" width="204" height="114" rx="10" fill="url(#vbBodyG)"/>' +
    '<rect x="118" y="290" width="204" height="10" fill="#000" opacity=".25"/>' +
    '<rect x="203" y="290" width="34" height="114" fill="#00eaff"/>' +
    '<rect x="203" y="290" width="12" height="114" fill="#fff" opacity=".2"/>' +
    '<rect x="150" y="334" width="84" height="40" rx="7" fill="#0b1226" opacity=".85" transform="translate(-0 0)"/>' +
    '<text x="192" y="352" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#00eaff">SHOP</text>' +
    '<text x="192" y="368" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#ff3cac">VIBE</text>' +
    '<path d="M126 296 L126 398" stroke="#fff" stroke-width="3" opacity=".18"/>' +
    '</svg>';

  scene.innerHTML = '<div class="vb-halo"></div>' + back;

  /* products pop out between back and front layers */
  (CONFIG.items || []).slice(0, 3).forEach(function (k, n) {
    var a = ART[k];
    if (!a) return;
    var d = document.createElement('div');
    d.className = 'vb-item';
    d.style.setProperty('--tx', a.tx + 'px');
    d.style.setProperty('--ty', a.ty + 'px');
    d.style.setProperty('--w', a.w + 'px');
    d.style.setProperty('--r', a.r);
    d.style.setProperty('--dl', a.dl);
    d.innerHTML = '<div class="vb-fl">' + a.svg + '</div>';
    scene.appendChild(d);
  });

  scene.insertAdjacentHTML('beforeend', front +
    '<div class="vb-tag t1">' + CONFIG.tagTop + '</div>' +
    '<div class="vb-tag t2">' + CONFIG.tagBottom + '</div>');

  if (CONFIG.sparkles) {
    for (i = 0; i < 12; i++) {
      var s = document.createElement('b');
      s.className = 'vb-spark';
      s.style.left = (6 + Math.random() * 88) + '%';
      s.style.top = (6 + Math.random() * 50) + '%';
      s.style.animationDelay = (-Math.random() * 2.4).toFixed(2) + 's';
      scene.appendChild(s);
    }
  }
  hero.appendChild(scene);
})();
