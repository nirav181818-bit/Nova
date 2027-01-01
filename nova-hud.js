/* NOVA HUD v2: 1600x900 HD cockpit. data-core="off" = વચ્ચેનો core બંધ. NovaHUD.stop() */
(() => {
  if (window.NovaHUD) return;
  const showCore = document.currentScript?.dataset.core !== "off";
  const c = document.createElement("canvas"), main = c.getContext("2d");
  const base = document.createElement("canvas"), bg = base.getContext("2d");
  let g = main, k = 1, ox = 0, oy = 0, frame, last = 0, battery;
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;background:#02070e";
  c.setAttribute("aria-hidden", "true");
  document.body.prepend(c);
  navigator.getBattery?.().then(b => (battery = b));
  const CY = "#35cfff", HI = "#e6faff", RED = "#ff3d64", DIM = "rgba(53,207,255,.3)", TAU = Math.PI * 2;
  const X = 800, Y = 455;

  const path = (pts, stroke, fill, w = 1.5) => {
    g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p));
    if (fill) { g.closePath(); g.fillStyle = fill; g.fill(); }
    g.strokeStyle = stroke; g.lineWidth = w; g.stroke();
  };
  const arc = (x, y, r, a, b, col, w, dash = []) => {
    g.beginPath(); g.setLineDash(dash); g.arc(x, y, r, a, b);
    g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.setLineDash([]);
  };
  const txt = (s, x, y, size = 12, col = CY, align = "left") => {
    g.fillStyle = col; g.font = `600 ${size}px system-ui`; g.textAlign = align; g.fillText(s, x, y);
  };
  const box = (x, y, w, h, title) => {
    path([[x + 14, y], [x + w, y], [x + w, y + h - 14], [x + w - 14, y + h], [x, y + h], [x, y + 14], [x + 14, y]], DIM, "rgba(8,44,80,.55)");
    g.fillStyle = "rgba(53,207,255,.35)"; g.fillRect(x + 16, y + 6, w - 32, 18);
    txt(title, x + 22, y + 19, 12, HI);
    path([[x, y + 34], [x, y + 14], [x + 14, y], [x + 40, y]], CY, null, 3);
  };

  function drawStatic() {
    const neb = g.createRadialGradient(X, Y, 50, X, Y, 850);
    neb.addColorStop(0, "#0d3b5c"); neb.addColorStop(.45, "#071b30"); neb.addColorStop(1, "#02070e");
    g.fillStyle = neb; g.fillRect(0, 0, 1600, 900);
    for (let x = 0; x < 1600; x += 22) for (let y = 0; y < 900; y += 22) {
      g.fillStyle = "rgba(80,190,255,.13)"; g.fillRect(x, y, 1.5, 1.5);
    }
    // cockpit frame
    path([[10, 90], [90, 10], [480, 10], [530, 55], [1070, 55], [1120, 10], [1510, 10], [1590, 90],
          [1590, 810], [1510, 890], [1120, 890], [1070, 845], [530, 845], [480, 890], [90, 890], [10, 810], [10, 90]], CY, null, 3);
    path([[24, 100], [98, 26], [470, 26], [522, 72], [1078, 72], [1130, 26], [1502, 26], [1576, 100]], DIM, null, 8);
    // circuit lines
    for (let i = 0; i < 6; i++) {
      const y = 170 + i * 110, d = i % 2 ? 30 : -30;
      path([[340, y], [430, y], [460, y + d], [530, y + d]], DIM);
      path([[1260, y], [1170, y], [1140, y + d], [1070, y + d]], DIM);
    }
    // top tabs
    ["NOVA", "SYSTEM", "FILES", "BACKUP", "AGENTS"].forEach((s, i) => {
      const x = 540 + i * 106;
      path([[x, 92], [x + 96, 92], [x + 78, 126], [x + 48, 140], [x + 18, 126], [x, 92]], CY, "rgba(12,70,120,.7)");
      txt(s, x + 48, 114, 13, HI, "center");
    });
    ["CORE DRIVE", "NEURAL LINK", "MEMORY BANK"].forEach((s, i) => box(40, 110 + i * 150, 300, 136, s));
    box(40, 565, 300, 250, "RADAR SCAN");
    box(1260, 110, 300, 136, "SIGNAL"); box(1260, 260, 300, 186, "SYSTEM STATUS");
    box(1260, 460, 300, 170, "AGENT LOAD"); box(1260, 644, 300, 171, "GLOBAL GRID");
    // dotted globe (સજાવટ)
    for (let a = -70; a <= 70; a += 14) for (let b = -80; b <= 80; b += 10) {
      const r = Math.cos(a * Math.PI / 180);
      g.fillStyle = CY; g.fillRect(1410 + Math.sin(b * Math.PI / 180) * r * 110, 735 + a * .9, 2, 2);
    }
  }

  function drawCore(t) {
    for (const [r, col, w] of [[335, DIM, 1], [318, CY, 2], [262, DIM, 48], [236, CY, 3], [150, CY, 2]]) arc(X, Y, r, 0, TAU, col, w);
    for (let i = 0; i < 4; i++) {
      const a = t * .15 + i * TAU / 4;
      arc(X, Y, 302, a, a + .9, i % 2 ? HI : CY, 9);
      const b = -t * .25 + i * TAU / 4;
      arc(X, Y, 325, b, b + .35, i ? CY : RED, 5);
    }
    const names = ["GAME", "DESK", "ON", "PLAY", "CHROME", "GAME", "CPS", "USB", "APPS", "MAIL", "DESK", "CTRL", "DOCS", "COMP", "UP", "OFF"];
    names.forEach((s, i) => {
      const a = i * TAU / 16 - Math.PI / 2;
      arc(X, Y, 262, a - .17, a + .17, "rgba(53,207,255,.22)", 40);
      txt(s, X + Math.cos(a) * 262, Y + Math.sin(a) * 262 + 4, 11, HI, "center");
    });
    for (let i = 0; i < 90; i++) {                    // ફરતા ત્રાંસા દાંતા
      const a = i * TAU / 90 + t * .2;
      path([[X + Math.cos(a) * 188, Y + Math.sin(a) * 188], [X + Math.cos(a + .06) * 214, Y + Math.sin(a + .06) * 214]], HI, null, 4);
    }
    arc(X, Y, 170, -t * .8, -t * .8 + 4.5, CY, 8);
    if (!showCore) return;
    const glow = g.createRadialGradient(X, Y, 0, X, Y, 150);
    glow.addColorStop(0, "#fff"); glow.addColorStop(.35, "#7fe9ff"); glow.addColorStop(.75, "rgba(20,120,200,.55)"); glow.addColorStop(1, "transparent");
    g.globalAlpha = .85 + .15 * Math.sin(t * 2);
    g.fillStyle = glow; g.beginPath(); g.arc(X, Y, 150, 0, TAU); g.fill(); g.globalAlpha = 1;
    for (let i = 0; i < 6; i++) arc(X, Y, 128, i * TAU / 6 + .15, i * TAU / 6 + .75, "#06263d", 24);
    const tri = r => [0, 1, 2, 0].map(i => [X + Math.cos(i * TAU / 3 + Math.PI / 2) * r, Y + Math.sin(i * TAU / 3 + Math.PI / 2) * r]);
    path(tri(108), HI, null, 12); path(tri(70), "#06263d", null, 6); path(tri(40), "#fff", "#fff");
    txt("NOVA", X, Y + 6, 18, "#06263d", "center");
  }

  function drawLive(t) {
    drawCore(t);
    const now = new Date();
    txt(now.toLocaleTimeString("en-IN", { hour12: false }), X, 47, 34, HI, "center");
    for (let j = 0; j < 3; j++) {
      const y = 150 + j * 150;
      arc(92, y + 36, 30, 0, TAU, DIM, 9); arc(92, y + 36, 30, t + j, t + j + 3.8, CY, 9);
      for (let i = 0; i < 16; i++) {
        const h = 12 + Math.abs(Math.sin(t * 2 + i * .7 + j)) * 46;
        g.fillStyle = i % 7 ? CY : HI; g.fillRect(146 + i * 11.5, y + 66 - h, 7, h);
      }
    }
    for (const r of [30, 60, 92]) arc(190, 700, r, 0, TAU, DIM, 1.5);
    path([[190, 700], [190 + Math.cos(t) * 92, 700 + Math.sin(t) * 92]], CY, null, 3);
    arc(190, 700, 46, t - .9, t, "rgba(53,207,255,.3)", 90);
    for (const [y, col, s] of [[185, CY, 1], [215, RED, 1.7]]) {
      const pts = [];
      for (let x = 0; x <= 260; x += 5) pts.push([1280 + x, y + Math.sin(x / 13 + t * 3 * s) * 14 * Math.sin(x / 41 + s)]);
      path(pts, col);
    }
    [["DATE", now.toLocaleDateString("en-IN")], ["NETWORK", navigator.onLine ? "ONLINE" : "OFFLINE"],
     ["BATTERY", battery ? Math.round(battery.level * 100) + "%" : "--"],
     ["CPU CORES", navigator.hardwareConcurrency || "--"], ["UPTIME", Math.floor(t / 60) + " MIN"]]
      .forEach(([a, b], i) => { txt(a, 1282, 312 + i * 28, 13); txt(String(b), 1538, 312 + i * 28, 15, HI, "right"); });
    for (let i = 0; i < 6; i++) {
      g.fillStyle = DIM; g.fillRect(1282, 496 + i * 21, 256, 10);
      g.fillStyle = i === 2 ? RED : CY; g.fillRect(1282, 496 + i * 21, 80 + 160 * Math.abs(Math.sin(t * .5 + i)), 10);
    }
    for (let i = 0; i < 9; i++) {                     // નીચેનો dock
      const x = 540 + i * 65, on = Math.floor(t) % 9 === i;
      path([[x + 12, 790], [x + 52, 790], [x + 40, 830], [x, 830], [x + 12, 790]], CY, on ? CY : "rgba(12,70,120,.7)");
    }
    txt("NOVA COMMAND SYSTEM  |  HOLDING STEADY", X, 872, 16, CY, "center");
    for (let i = 0; i < 40; i++) {
      g.fillStyle = i % 9 ? CY : HI;
      g.fillRect((i * 137 + t * (20 + i % 5 * 12)) % 1600, 90 + i * 97 % 740, i % 4 + 2, 2);
    }
  }

  function size() {
    const d = Math.min(devicePixelRatio || 1, 3);
    c.width = base.width = innerWidth * d; c.height = base.height = innerHeight * d;
    k = Math.min(c.width / 1600, c.height / 900);
    ox = (c.width - 1600 * k) / 2; oy = (c.height - 900 * k) / 2;
    g = bg; g.setTransform(k, 0, 0, k, ox, oy); drawStatic(); g = main;
  }
  function draw(ms) {
    frame = requestAnimationFrame(draw);
    if (ms - last < 33) return;
    last = ms;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(base, 0, 0);
    g.setTransform(k, 0, 0, k, ox, oy); drawLive(ms / 1000);
  }
  function start() { cancelAnimationFrame(frame); if (!document.hidden) frame = requestAnimationFrame(draw); }
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", start);
  size(); start();
  window.NovaHUD = { stop() { cancelAnimationFrame(frame); c.remove(); } };
})();
