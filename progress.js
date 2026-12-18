/* Zeronom Games / Catsniper — daily streak + missions/badges.
   Purely local (localStorage "zro-progress"). No tokens, no backend,
   does not touch the $defisniper bonus/claim logic. */
(function () {
  "use strict";
  var KEY = "zro-progress";
  function load() {
    var d = { lastDay: "", streak: 0, bestStreak: 0, spins: 0, maxWins: 0, quiz: 0, shares: 0 };
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && typeof v === "object") {
        /* Repair partial/corrupt saves (e.g. a share recorded before this
           script ever loaded left only {shares:1}, turning the other
           badges into NaN). Missing/non-finite counters restart at 0,
           valid counters are kept. */
        ["streak", "bestStreak", "spins", "maxWins", "quiz", "shares"].forEach(function (k) {
          var n = Number(v[k]);
          d[k] = isFinite(n) && n > 0 ? Math.floor(n) : 0;
        });
        if (typeof v.lastDay === "string") d.lastDay = v.lastDay;
      }
    } catch (e) {}
    return d;
  }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function dayStr(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  var p = load();
  var today = dayStr(new Date());
  if (p.lastDay !== today) {
    var y = new Date(); y.setDate(y.getDate() - 1);
    p.streak = (p.lastDay === dayStr(y)) ? (p.streak || 0) + 1 : 1;
    p.lastDay = today;
    if (p.streak > (p.bestStreak || 0)) p.bestStreak = p.streak;
    save(p);
  }
  var MISSIONS = [
    { icon: "🎰", en: "First Spin", zh: "首次旋转", cur: function () { return p.spins; }, goal: 1 },
    { icon: "💯", en: "100 Spins", zh: "旋转100次", cur: function () { return p.spins; }, goal: 100 },
    { icon: "👑", en: "First MAX WIN", zh: "首次最高大奖", cur: function () { return p.maxWins; }, goal: 1 },
    { icon: "🧠", en: "Answer 50 Quiz Questions", zh: "回答50道测验题", cur: function () { return p.quiz; }, goal: 50 },
    { icon: "🔥", en: "3-Day Streak", zh: "连续3天", cur: function () { return p.bestStreak; }, goal: 3 },
    { icon: "🏆", en: "7-Day Streak", zh: "连续7天", cur: function () { return p.bestStreak; }, goal: 7 },
    { icon: "📣", en: "Share an Achievement", zh: "分享成就", cur: function () { return p.shares || 0; }, goal: 1 }
  ];

  function countShare() {
    p.shares = (p.shares || 0) + 1; save(p); refresh();
  }
  /* External sharers (Facebook / web compose) cannot confirm a post.
     Best effort: count only if the popup stays open >=3s before the
     player returns/closes it; a quick cancel click does not count. */
  function shareExternal(url) {
    var win = null;
    try { win = window.open(url, "_blank", "noopener"); } catch (e) {}
    if (!win) return null;
    var start = Date.now(), done = false;
    function finish() {
      if (done) return; done = true;
      clearInterval(iv);
      window.removeEventListener("focus", onFocus);
      if (Date.now() - start >= 3000) countShare();
    }
    function onFocus() { if (Date.now() - start >= 3000) finish(); }
    var iv = setInterval(function () {
      try { if (win.closed) finish(); } catch (e) { clearInterval(iv); }
    }, 500);
    window.addEventListener("focus", onFocus);
    return win;
  }
  function ensureFcShare() {
    /* Always install the confirming version, replacing any inline
       __fcShare a game defined earlier. */
    if (!window.__fcSdkP) {
      window.__fcSdkP = (async function () {
        var urls = ["https://esm.sh/@farcaster/miniapp-sdk",
          "https://cdn.jsdelivr.net/npm/@farcaster/miniapp-sdk/+esm"];
        for (var i = 0; i < urls.length; i++) {
          try {
            var mod = await Promise.race([import(urls[i]),
              new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, 8000); })]);
            var sdk = mod.sdk || mod.default;
            if (sdk && sdk.actions) { window.__fcSdk = sdk; return sdk; }
          } catch (e) {}
        }
        return null;
      })();
    }
    window.__fcShare = function (text, url, fallback) {
      var embeds = Array.isArray(url) ? url : (url ? [url] : []);
      var fb = function () { shareExternal(fallback); };
      (async function () {
        try {
          var sdk = await window.__fcSdkP;
          if (!sdk || !sdk.actions || !sdk.actions.composeCast) return fb();
          var inside = !!window.ReactNativeWebView;
          if (!inside) {
            try {
              if (sdk.isInMiniApp) inside = await sdk.isInMiniApp(4000);
              else {
                var ctx = await Promise.race([Promise.resolve(sdk.context),
                  new Promise(function (res) { setTimeout(function () { res(null); }, 4000); })]);
                inside = !!(ctx && (ctx.user || ctx.client));
              }
            } catch (e) {}
          }
          if (!inside) return fb();
          try { if (sdk.actions.ready) await sdk.actions.ready(); } catch (e) {}
          var res = await sdk.actions.composeCast({ text: text, embeds: embeds });
          /* Count only a confirmed cast; cancelling the composer
             resolves with no cast and must not count. */
          if (res && (res.cast || res.hash || res.castHash)) countShare();
        } catch (e) { if (!window.ReactNativeWebView) fb(); }
      })();
    };
  }
  function shareStreak(kind) {
    ensureFcShare();
    var zeronom = document.title.indexOf("Zeronom") === 0;
    var brand = zeronom ? "zeronom" : "catsniper";
    var name = zeronom ? "Zeronom" : "Catsniper";
    var url = "https://zeronom-bonus.zeronom.workers.dev/share/achievement" +
      "?kind=streak&brand=" + brand + "&game=bonus&value=" + Math.max(1, p.streak || 1);
    var text = "Day " + (p.streak || 1) + " streak in " + name +
      " Game! 18 free games, play credits only. build by " +
      (zeronom ? "zeronom" : "defisniper");
    if (kind === "fb") {
      shareExternal("https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURIComponent(url) + "&quote=" + encodeURIComponent(text));
    } else {
      window.__fcShare(text, url,
        "https://farcaster.xyz/~/compose?text=" + encodeURIComponent(text) +
        "&embeds[]=" + encodeURIComponent(url));
    }
  }
  function render(el) {
    if (!el) return;
    var done = MISSIONS.filter(function (m) { return m.cur() >= m.goal; }).length;
    var html = '<div style="border:1.5px solid rgba(255,200,80,.7);border-radius:12px;background:rgba(8,47,95,.75);padding:12px;margin:0 0 12px;color:#fff;font-family:system-ui">' +
      '<div style="font-weight:900;font-size:16px;color:#ffe98a">🔥 Day ' + p.streak + ' streak · 连续第' + p.streak + '天</div>' +
      '<div style="font-size:12.5px;color:#bfdbfe;margin:3px 0 10px">Play every day to keep your streak · 每天游玩保持连胜 · Badges ' + done + '/' + MISSIONS.length + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">';
    MISSIONS.forEach(function (m) {
      var c = Math.min(m.cur(), m.goal), ok = c >= m.goal;
      html += '<div style="text-align:center;border:1px solid ' + (ok ? "#ffb52e" : "#1d4ed8") + ';border-radius:10px;padding:8px 4px;background:' + (ok ? "rgba(255,181,46,.18)" : "rgba(2,6,23,.45)") + ';opacity:' + (ok ? "1" : ".55") + ';filter:' + (ok ? "none" : "grayscale(1)") + '">' +
        '<div style="font-size:22px">' + m.icon + '</div>' +
        '<div style="font-size:11px;font-weight:700;line-height:1.3">' + m.en + '<br>' + m.zh + '</div>' +
        '<div style="font-size:11px;color:#bfdbfe">' + (ok ? "✓ " : "") + c + "/" + m.goal + '</div></div>';
    });
    html += "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px">' +
      '<button data-streak-share="fc" style="flex:1;min-height:44px;border-radius:999px;border:2px solid #d8b4fe;background:linear-gradient(180deg,#a855f7,#6d28d9);color:#fff;font-weight:900;cursor:pointer">🟣 SHARE STREAK</button>' +
      '<button data-streak-share="fb" style="flex:1;min-height:44px;border-radius:999px;border:2px solid #93c5fd;background:linear-gradient(180deg,#2f8cff,#1877f2);color:#fff;font-weight:900;cursor:pointer">f FACEBOOK</button>' +
      "</div></div>";
    el.innerHTML = html;
    el.querySelectorAll("[data-streak-share]").forEach(function (btn) {
      btn.addEventListener("click", function () { shareStreak(btn.dataset.streakShare); });
    });
  }
  function refresh() {
    var el = document.getElementById("zroProgress");
    if (el) ensureFcShare();
    render(el);
  }
  window.ZroProgress = {
    data: p,
    spin: function () { p.spins = (p.spins || 0) + 1; save(p); },
    maxWin: function () { p.maxWins = (p.maxWins || 0) + 1; save(p); refresh(); },
    quiz: function () { p.quiz = (p.quiz || 0) + 1; save(p); },
    shared: countShare,
    shareExternal: shareExternal,
    render: render
  };
  function hook() {
    ensureFcShare();
    refresh();
    var sb = document.getElementById("spinBtn");
    /* Spins are counted by the scatter games themselves (one call per
       base spin in spinOnce/doSpin) so AUTO spins count too, not only
       manual SPIN clicks. */
    var opts = document.getElementById("opts");
    if (opts) {
      var lastQ = "";
      var startBtn = document.getElementById("startBtn");
      if (startBtn) startBtn.addEventListener("click", function () { lastQ = ""; });
      opts.addEventListener("click", function (e) {
        if (!e.target.classList || !e.target.classList.contains("opt")) return;
        var q = ((document.getElementById("stQ") || {}).textContent || "") + "|" +
          ((document.getElementById("qText") || {}).textContent || "");
        if (q === lastQ) return;
        lastQ = q; window.ZroProgress.quiz();
      });
    }
    if (sb && window.MutationObserver) {
      var seen = false;
      new MutationObserver(function () {
        var t = document.body.innerText || "";
        var has = t.indexOf("MAX WIN") !== -1;
        if (has && !seen) { seen = true; window.ZroProgress.maxWin(); }
        if (!has) seen = false;
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hook);
  else hook();
})();
