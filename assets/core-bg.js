/* Vigrel core — large background plexus orb for the hero.
   Same visual language as the app's orb and the brand mark (cyan mesh, dark
   disc, breathing bright core), scaled to fill the hero and given a livelier
   heartbeat pulse plus a slow rotation so it reads as alive, not static.
   Static under reduced motion. */
(function () {
  "use strict";
  var canvas = document.getElementById("core-canvas");
  if (!canvas) return;
  var wrap = canvas.parentElement;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  var W = 0, H = 0;
  function resize() {
    W = wrap.clientWidth || window.innerWidth;
    H = wrap.clientHeight || 560;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
  }

  var NODES = 46;
  var nodes = [];
  for (var i = 0; i < NODES; i++) {
    nodes.push({
      a: Math.random() * Math.PI * 2,
      r: 0.30 + Math.pow(Math.random(), 0.68) * 0.66,
      da: (Math.random() - 0.5) * 0.0016,
      dr: (Math.random() - 0.5) * 0.010,
      size: 0.8 + Math.random() * 1.8,
      depth: 0.45 + Math.random() * 0.55
    });
  }

  var pulse = Math.random() * Math.PI * 2;
  var spin = 0;

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var R = Math.min(W, H) * 0.56;             // big, fills the hero
    var cx = W * 0.58, cy = H * 0.50;          // slightly right, behind the plate
    var LINK = R * 0.30 + 44;

    // dark ground so the mesh reads cleanly over the page
    var disc = ctx.createRadialGradient(cx, cy, 1, cx, cy, R * 1.42);
    disc.addColorStop(0, "rgba(5,11,18,.90)");
    disc.addColorStop(.62, "rgba(5,11,18,.72)");
    disc.addColorStop(1, "rgba(5,11,18,0)");
    ctx.fillStyle = disc;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.42, 0, Math.PI * 2); ctx.fill();

    spin += 0.0018;

    var pts = [];
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.a += n.da; n.r += n.dr;
      if (n.r < 0.28 || n.r > 0.96) n.dr *= -1;
      n.r = Math.max(0.28, Math.min(0.96, n.r));
      var ang = n.a + spin;
      pts.push([cx + Math.cos(ang) * n.r * R, cy + Math.sin(ang) * n.r * R * 0.92]);
    }

    // cyan mesh links
    for (var a = 0; a < pts.length; a++) {
      for (var b = a + 1; b < pts.length; b++) {
        var dx = pts[a][0] - pts[b][0], dy = pts[a][1] - pts[b][1];
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d > LINK) continue;
        ctx.strokeStyle = "rgba(0,212,255," + ((1 - d / LINK) * 0.58).toFixed(3) + ")";
        ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[b][0], pts[b][1]); ctx.stroke();
      }
    }

    // node points
    for (var k = 0; k < pts.length; k++) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(150,238,255," + (0.30 + nodes[k].depth * 0.46).toFixed(2) + ")";
      ctx.arc(pts[k][0], pts[k][1], nodes[k].size, 0, Math.PI * 2);
      ctx.fill();
    }

    // lively breathing core with a heartbeat ripple
    var breathe = 1 + Math.sin(pulse) * 0.17;
    var beat = 1 + Math.pow(Math.max(0, Math.sin(pulse * 0.5)), 3) * 0.22;
    var coreR = R * 0.26 * breathe * beat;
    var core = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
    core.addColorStop(0, "rgba(245,253,255,.96)");
    core.addColorStop(.35, "rgba(150,235,255,.55)");
    core.addColorStop(1, "rgba(0,170,235,0)");
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill();
  }

  var last = 0, raf = null;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return;   // ~30fps keeps it light
    last = now;
    pulse += 0.055;
    draw();
  }
  function start() { if (raf === null) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } }

  resize();
  window.addEventListener("resize", resize);
  draw();
  if (!reduce) {
    start();
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  }
})();