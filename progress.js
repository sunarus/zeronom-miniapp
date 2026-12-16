/* Zeronom Games / Catsniper — daily streak + missions/badges.
   Purely local (localStorage "zro-progress"). No tokens, no backend,
   does not touch the $defisniper bonus/claim logic. */
(function () {
  "use strict";
  var KEY = "zro-progress";
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && typeof v === "object") return v;
    } catch (e) {}
    return { lastDay: "", streak: 0, bestStreak: 0, spins: 0, maxWins: 0, quiz: 0 };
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
    { icon: "🏆", en: "7-Day Streak", zh: "连续7天", cur: function () { return p.bestStreak; }, goal: 7 }
  ];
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
    html += "</div></div>";
    el.innerHTML = html;
  }
  function refresh() { render(document.getElementById("zroProgress")); }
  window.ZroProgress = {
    data: p,
    spin: function () { p.spins++; save(p); },
    maxWin: function () { p.maxWins++; save(p); refresh(); },
    quiz: function () { p.quiz++; save(p); },
    render: render
  };
  function hook() {
    refresh();
    var sb = document.getElementById("spinBtn");
    if (sb) sb.addEventListener("click", function () {
      if (sb.textContent.trim().toUpperCase() === "SPIN") window.ZroProgress.spin();
    });
    var opts = document.getElementById("opts");
    if (opts) {
      var lastQ = "";
      opts.addEventListener("click", function (e) {
        if (!e.target.classList || !e.target.classList.contains("opt")) return;
        var q = (document.getElementById("qText") || {}).textContent || "";
        if (q && q === lastQ) return;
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
