// Fullscreen toggle for presenting the PC build (F key or the corner button).
(function () {
  var de = document.documentElement;
  if (!de.requestFullscreen) return;
  var b = document.createElement("button");
  b.id = "dfFs"; b.type = "button"; b.title = "Celá obrazovka (F)"; b.setAttribute("aria-label", "Celá obrazovka");
  b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  b.style.cssText = "position:fixed;right:12px;top:12px;z-index:99998;width:40px;height:40px;border-radius:8px;border:1px solid #ffffff55;background:#0008;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.55;transition:opacity .2s";
  b.onmouseenter = function () { b.style.opacity = 1; }; b.onmouseleave = function () { b.style.opacity = .55; };
  function toggle() { if (document.fullscreenElement) document.exitFullscreen(); else de.requestFullscreen().catch(function () {}); }
  b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
  b.addEventListener("click", function (e) { e.stopPropagation(); toggle(); var c = document.getElementById("nox-canvas"); if (c) c.focus(); });
  document.addEventListener("fullscreenchange", function () { b.style.display = document.fullscreenElement ? "none" : "flex"; });
  addEventListener("keydown", function (e) { if ((e.key === "f" || e.key === "F") && e.altKey) toggle(); });
  (document.body || de).appendChild(b);
})();
