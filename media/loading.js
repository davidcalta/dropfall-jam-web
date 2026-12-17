// Dropfall branded loading screen: restyles the runner's #loading (keeps #msg / #err for the engine).
(function () {
  var L = document.getElementById("loading"); if (!L) return;
  var st = document.createElement("style");
  st.textContent =
    "#loading{background:#05070c!important;gap:0!important;font:600 14px Arial,sans-serif!important;justify-content:space-between!important;padding:max(5vh,env(safe-area-inset-top)) 0 max(5vh,env(safe-area-inset-bottom));box-sizing:border-box}" +
    "#dfLv{position:absolute!important;z-index:0!important;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%}" +
    "@media(min-aspect-ratio:3/4){#dfLv{left:50%;width:calc(100vh*.5625);translate:-50% 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}}" +
    "#dfLtop,#dfLbot{position:relative;z-index:3}" +
    "#loading:before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(#05070cb0,transparent 30%,transparent 55%,#05070cf0 85%)}" +
    "#loading>*{position:relative;z-index:2}" +
    "#loading>b,#loading>#bar{display:none!important}" +
    "#dfL{display:contents}#dfLtop{width:min(440px,84vw)}#dfLbot{display:flex;flex-direction:column;align-items:center;gap:16px;width:min(420px,86vw);text-align:center}" +
    "#dfL img{width:100%;filter:drop-shadow(0 10px 30px #000)}" +
    "#dfL h4{margin:0;font:800 13px Arial,sans-serif;letter-spacing:4px;color:#ff5c3b;text-transform:uppercase}" +
    "#dfL .seg{display:flex;gap:4px;width:100%}" +
    "#dfL .seg i{flex:1;height:8px;background:#ffffff14;transform:skewX(-20deg)}" +
    "#dfL .seg i.on{background:#4fc3ff;box-shadow:0 0 10px #4fc3ff}" +
    "#dfL .tip{min-height:3em;color:#c1cbd9;font:500 15px/1.5 Arial,sans-serif;transition:opacity .4s}" +
    "#dfL .tip b{color:#4fc3ff;font:800 13px Arial,sans-serif!important;letter-spacing:1px;margin-right:6px}" +
    "#dfL small{color:#6c7a8f;font:600 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}" +
    "#loading #msg{color:#6c7a8f;font:600 11px Arial,sans-serif;letter-spacing:1px;margin-top:14px}";
  document.head.appendChild(st);
  var tips = [
    "Pilot střílí sám. Ty vybíráš cestu a načasuješ úhyb.",
    "Titan dopadne z oběžné dráhy. Přivolej ho, když tě roj obklíčí.",
    "Rychlý dlouhý švih je kotoul. Uhni z červeného kruhu.",
    "Obrněné brouky zničí jen výbušniny. Hoď granát nebo bombu.",
    "Na Kerberu zavolej odvoz a vydrž do přistání.",
    "Kredity z mise utratíš na lodi za talenty, které ti zůstanou.",
    "Parťák kryje záda: tank odláká roj, medik léčí, support zkracuje čekání na podporu."
  ];
  var box = document.createElement("div"); box.id = "dfL";
  box.innerHTML = '<div id="dfLtop"><img src="../logo.webp" alt="Dropfall: Extraction"></div><div id="dfLbot"><h4>Připravuji výsadek</h4><div class="seg">' + new Array(13).join("<i></i>") + '</div><div class="tip"></div><small>Federace věčné prosperity · Úmrtí při výsadku není pojistná událost</small></div>';
  L.insertBefore(box, L.firstChild);
  var v = document.createElement("video"); v.id = "dfLv"; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.poster = "../media/load_walk.jpg"; v.src = "../media/load_walk.mp4";
  L.insertBefore(v, L.firstChild);
  var bot = box.querySelector('#dfLbot'), m = document.getElementById('msg'), er = document.getElementById('err'); if (m) bot.appendChild(m); if (er) bot.appendChild(er); v.play && v.play().catch(function () {});
  var segs = box.querySelectorAll(".seg i"), tip = box.querySelector(".tip"), k = 0, n = Math.floor(Math.random() * tips.length);
  function showTip() { tip.style.opacity = 0; setTimeout(function () { tip.innerHTML = "<b>TIP</b>" + tips[n++ % tips.length]; tip.style.opacity = 1; }, 300); }
  showTip();
  var real = -1;
  function paint(n) { for (var i = 0; i < segs.length; i++) segs[i].className = i < n ? "on" : ""; }
  var a = setInterval(function () { if (real >= 0) return; k = (k + 1) % (segs.length + 4); paint(k); }, 160);
  var mm = document.getElementById("msg");
  if (mm) new MutationObserver(function () { var r = /(\d+)\s*%/.exec(mm.textContent || ""); if (r) { real = +r[1]; paint(Math.round(real / 100 * segs.length)); } }).observe(mm, { childList: true, characterData: true, subtree: true });
  var b = setInterval(showTip, 4200);
  new MutationObserver(function () { var cs = getComputedStyle(L); if (cs.display === "none" || cs.opacity === "0" || !document.body.contains(L)) { clearInterval(a); clearInterval(b); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (x) {} } }).observe(L, { attributes: true });
})();
