// Cinematic intro before the game: tap to play with sound, skip any time (the button, Esc, or a
// finger held anywhere for HOLD ms). Shown once per session.
(function () {
  try { if (sessionStorage.getItem("dfIntro")) return; } catch (e) {}
  var base = document.currentScript.src.replace(/intro\.js.*$/, "");
  var css = document.createElement("style");
  css.textContent =
    "#dfIntro{position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .5s}" +
    "#dfIntro video{width:100%;height:100%;object-fit:contain;background:#000}" +
    "#dfIntro .b{position:absolute;font:700 15px system-ui,sans-serif;letter-spacing:.06em;color:#fff;border:1px solid #ffffff55;background:#0008;padding:10px 16px;border-radius:6px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    "#dfIntro .skip{right:16px;bottom:calc(20px + env(safe-area-inset-bottom,0px))}" +
    "#dfIntro .skip{background-image:linear-gradient(90deg,#e0352bcc var(--h,0%),transparent var(--h,0%))}" +
    "#dfIntro .play{left:50%;top:50%;transform:translate(-50%,-50%);font-size:20px;padding:18px 28px;background:#e0352bcc;border-color:#e0352b}";
  document.head.appendChild(css);
  var o = document.createElement("div"); o.id = "dfIntro";
  o.innerHTML = '<video playsinline preload="auto" poster="' + base + 'intro_poster.jpg" src="' + base + 'intro.mp4"></video>' +
    '<button class="b play">&#9654; PŘEHRÁT INTRO</button><button class="b skip">PŘESKOČIT &#8250;&#8250;</button>';
  document.body.appendChild(o);
  var v = o.querySelector("video"), play = o.querySelector(".play");
  var gone = false;
  function done() {
    if (gone) return; gone = true;
    try { sessionStorage.setItem("dfIntro", "1"); } catch (e) {}
    v.pause(); o.style.opacity = "0";
    setTimeout(function () { v.removeAttribute("src"); v.load(); o.remove(); var c = document.getElementById("nox-canvas"); if (c) c.focus(); }, 500);
  }
  function start(e) { if (e) e.stopPropagation(); if (gone) return; play.style.display = "none"; v.muted = false; v.play().catch(function () { v.muted = true; v.play().catch(done); }); }
  play.addEventListener("click", start);
  v.addEventListener("click", function (e) { e.stopPropagation(); if (v.paused) start(); });
  o.querySelector(".skip").addEventListener("click", function (e) { e.stopPropagation(); done(); });
  v.addEventListener("ended", done);
  // Held anywhere: skip (the skip button fills meanwhile); a short tap still plays.
  var HOLD = 700, held = null, t0 = 0, raf = 0, skipBtn = o.querySelector(".skip");
  function fill() { var k = Math.min(1, (performance.now() - t0) / HOLD); skipBtn.style.setProperty("--h", (k * 100) + "%"); if (k >= 1) { held = null; done(); } else raf = requestAnimationFrame(fill); }
  function release() { if (held) { clearTimeout(held); held = null; } cancelAnimationFrame(raf); skipBtn.style.setProperty("--h", "0%"); }
  o.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest("button")) return; release(); t0 = performance.now(); held = 1; raf = requestAnimationFrame(fill); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { o.addEventListener(t, release); });
  o.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  ["pointerdown", "touchstart", "keydown"].forEach(function (t) { o.addEventListener(t, function (e) { e.stopPropagation(); }); });
  document.addEventListener("keydown", function k(e) { if (!document.getElementById("dfIntro")) return document.removeEventListener("keydown", k, true); if (e.key === "Escape") done(); else if (e.key === "Enter" || e.key === " ") start(); e.stopPropagation(); e.preventDefault(); }, true);
})();
