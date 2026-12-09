// YZ Akademi — uygulama mantığı
(function () {
"use strict";
var APP_VERSION = "1.1.0";
var KEY = "yzak-v1";
var $app = document.getElementById("app");

// ---------- durum ----------
var S = load();
function load() {
  var d = { done: {}, quiz: {}, xp: 0, streak: { last: "", n: 0 }, scen: {}, exam: { best: 0, runs: 0 }, known: {}, favs: {}, theme: "auto", guncel: null, seenSurum: "", lastUpdate: "", labRuns: 0 };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in s) d[k] = s[k]; } catch (e) {}
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function pad(n) { return n < 10 ? "0" + n : "" + n; }
function touchStreak() {
  var t = today(); if (S.streak.last === t) return;
  var y = new Date(); y.setDate(y.getDate() - 1);
  var ys = y.getFullYear() + "-" + pad(y.getMonth() + 1) + "-" + pad(y.getDate());
  S.streak.n = (S.streak.last === ys) ? S.streak.n + 1 : 1; S.streak.last = t; save();
}
function addXP(n, msg) { S.xp += n; touchStreak(); save(); if (msg) toast(msg + "  +" + n + " XP"); }
applyTheme();
function applyTheme() { if (S.theme === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", S.theme); }

var LEVELS = [[0, "Çırak"], [150, "Kullanıcı"], [400, "Uygulayıcı"], [800, "Uzman"], [1300, "Usta"], [2000, "YZ Mimarı"]];
function level() {
  var cur = LEVELS[0], next = null;
  for (var i = 0; i < LEVELS.length; i++) { if (S.xp >= LEVELS[i][0]) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; } }
  var pct = next ? Math.round((S.xp - cur[0]) / (next[0] - cur[0]) * 100) : 100;
  return { name: cur[1], next: next, pct: pct, idx: LEVELS.indexOf(cur) };
}

// ---------- yardımcılar ----------
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>"); }
function allLessons() { var a = []; MODULES.forEach(function (m) { m.lessons.forEach(function (l) { a.push({ m: m, l: l }); }); }); return a; }
function findLesson(id) { var r = null; allLessons().forEach(function (x) { if (x.l.id === id) r = x; }); return r; }
function modProgress(m) { var d = 0; m.lessons.forEach(function (l) { if (S.done[l.id]) d++; }); return { d: d, t: m.lessons.length, pct: Math.round(d / m.lessons.length * 100) }; }
function totalProgress() { var a = allLessons(), d = 0; a.forEach(function (x) { if (S.done[x.l.id]) d++; }); return { d: d, t: a.length, pct: Math.round(d / a.length * 100) }; }
var copyStore = [];
function copyBtn(text, label) { copyStore.push(text); return '<button class="btn sm sec" data-copy="' + (copyStore.length - 1) + '">' + (label || "📋 Kopyala") + "</button>"; }
function openBtns(text) {
  copyStore.push(text); var i = copyStore.length - 1;
  return '<button class="btn sm" data-open="claude" data-i="' + i + '">Claude\'da aç</button><button class="btn sm sec" data-open="chatgpt" data-i="' + i + '">ChatGPT</button>';
}
function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(function () { toast("Kopyalandı ✓"); }, fallback); } else fallback();
  function fallback() { var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Kopyalandı ✓"); } catch (e) { toast("Kopyalanamadı"); } document.body.removeChild(ta); }
}
var toastT;
function toast(msg) { var t = document.querySelector(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); } t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2200); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function dayIndex(n) { var d = new Date(); var s = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); return s % n; }
function back(href, label) { return '<a class="back" href="' + href + '">‹ ' + esc(label) + "</a>"; }

document.addEventListener("click", function (e) {
  var c = e.target.closest("[data-copy]"); if (c) { copyText(copyStore[+c.getAttribute("data-copy")]); return; }
  var o = e.target.closest("[data-open]");
  if (o) {
    var t = copyStore[+o.getAttribute("data-i")]; var w = o.getAttribute("data-open");
    var url = w === "claude" ? "https://claude.ai/new?q=" + encodeURIComponent(t) : "https://chatgpt.com/?q=" + encodeURIComponent(t);
    window.open(url, "_blank"); return;
  }
});

// ---------- router ----------
window.addEventListener("hashchange", route);
function route() {
  copyStore = [];
  var h = location.hash.replace(/^#\/?/, "") || ""; var p = h.split("/");
  var r = p[0] || "home";
  var nav = { home: "home", "": "home", dersler: "dersler", modul: "dersler", ders: "dersler", lab: "lab", araclar: "araclar", sor: "sor" }[r] || "daha";
  document.querySelectorAll("#nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-r") === nav); });
  var views = { sor: vAsk, home: vHome, dersler: vModules, modul: vModule, ders: vLesson, lab: vLab, araclar: vTools, sablonlar: vTemplates, senaryolar: vUseCases, ipuclari: vTips, pratik: vPractice, sozluk: vGlossary, sinav: vExam, daha: vMore, ayarlar: vSettings, basarimlar: vAchievements };
  (views[r] || vHome)(p[1], p[2]);
  window.scrollTo(0, 0);
}

// ---------- ANA SAYFA ----------
function vHome() {
  var lv = level(), tp = totalProgress();
  var next = null; allLessons().some(function (x) { if (!S.done[x.l.id]) { next = x; return true; } });
  var tip = TIPS[dayIndex(TIPS.length)];
  var g = S.guncel;
  var h = '<h1>Merhaba Emre 👋</h1><p class="muted">Yapay zekada ustalığa giden yol. Bugün ' + (S.streak.last === today() ? "çalıştın, harika!" : "5 dakika ayır.") + "</p>";
  h += '<div class="card hero"><div class="row"><div class="grow"><div class="statl">SEVİYE</div><div style="font-size:22px;font-weight:800">' + lv.name + '</div></div><div class="center" style="margin-right:12px"><div class="stat">' + S.xp + '</div><div class="statl">XP</div></div><div class="center"><div class="stat">🔥' + (S.streak.n || 0) + '</div><div class="statl">gün seri</div></div></div>';
  h += '<div class="bar" style="margin-top:12px"><i style="width:' + lv.pct + '%"></i></div><div class="small muted" style="margin-top:6px">' + (lv.next ? "Sonraki seviye: " + lv.next[1] + " (" + lv.next[0] + " XP)" : "En üst seviyedesin!") + " · Dersler: " + tp.d + "/" + tp.t + "</div></div>";
  h += '<div class="card"><div style="font-weight:800">💬 Ne yapmak istiyorsun?</div><div class="small muted" style="margin-bottom:8px">Yaz, hangi yapay zekayı nasıl kullanacağını söyleyeyim.</div><div class="row"><input type="text" id="hq" class="grow" placeholder="Örn: teklifleri karşılaştırmak"><button class="btn" id="hgo">Sor</button></div></div>';
  if (next) h += '<a href="#/ders/' + next.l.id + '" style="text-decoration:none;color:inherit"><div class="card tap"><div class="row"><div class="icon">' + next.m.icon + '</div><div class="grow"><div class="small muted">' + (tp.d ? "Kaldığın yerden devam" : "Buradan başla") + " · " + esc(next.m.t) + '</div><div style="font-weight:700">' + esc(next.l.t) + '</div><div class="small muted">' + next.l.min + ' dk</div></div><div style="font-size:22px">›</div></div></div></a>';
  h += '<div class="card"><div class="small muted" style="font-weight:700">💡 GÜNÜN İPUCU · ' + esc(tip.c) + '</div><div style="font-weight:700;margin-top:4px">' + esc(tip.t) + '</div><p class="muted" style="margin:4px 0 0">' + esc(tip.d) + "</p></div>";
  if (g && g.haftanin_ipucu) h += '<div class="card"><div class="small muted" style="font-weight:700">⭐ HAFTANIN İPUCU</div><p style="margin:4px 0 0">' + esc(g.haftanin_ipucu) + "</p></div>";
  h += '<h2>Hızlı erişim</h2><div class="grid2">';
  [["#/lab", "🧪", "Prompt Lab", "Prompt'unu puanla"], ["#/sablonlar", "📋", "Şablonlar", TEMPLATES.length + " hazır prompt"], ["#/senaryolar", "🌍", "Gerçek Hayat", "Neler yapabilirsin"], ["#/ipuclari", "⚡", "İpuçları", TIPS.length + " tüyo"], ["#/pratik", "🎯", "Pratik", "En iyi prompt'u seç"], ["#/araclar", "🌐", "Araçlar", "Hangisi ne işe yarar"]].forEach(function (x) {
    h += '<a href="' + x[0] + '" style="text-decoration:none;color:inherit"><div class="card tap" style="margin:0"><div style="font-size:26px">' + x[1] + '</div><div style="font-weight:700;margin-top:4px">' + x[2] + '</div><div class="small muted">' + x[3] + "</div></div></a>";
  });
  h += "</div>";
  $app.innerHTML = h;
  var hq = document.getElementById("hq");
  function go() { if (!hq.value.trim()) { toast("Önce ne yapmak istediğini yaz"); return; } askQ = hq.value; askFresh = true; location.hash = "#/sor"; }
  document.getElementById("hgo").onclick = go;
  hq.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
}
var askFresh = false;

// ---------- MODÜLLER ----------
function vModules() {
  var tp = totalProgress();
  var h = "<h1>Dersler</h1><p class=\"muted\">" + MODULES.length + " modül · " + tp.t + " ders · %" + tp.pct + " tamamlandı</p>";
  MODULES.forEach(function (m, i) {
    var p = modProgress(m);
    h += '<a href="#/modul/' + m.id + '" style="text-decoration:none;color:inherit"><div class="card tap"><div class="row"><div class="icon">' + m.icon + '</div><div class="grow"><div class="small muted">Modül ' + (i + 1) + (p.d === p.t ? ' <span class="badge ok">✓ Tamam</span>' : "") + '</div><div style="font-weight:700">' + esc(m.t) + '</div><div class="small muted">' + esc(m.d) + '</div><div class="bar" style="margin-top:8px"><i style="width:' + p.pct + '%"></i></div></div></div></div></a>';
  });
  h += '<a href="#/sinav" style="text-decoration:none;color:inherit"><div class="card tap"><div class="row"><div class="icon">🏆</div><div class="grow"><div style="font-weight:700">Final Sınavı</div><div class="small muted">Tüm modüllerden rastgele 20 soru · En iyi: ' + (S.exam.best || 0) + '/20</div></div></div></div></a>';
  $app.innerHTML = h;
}
function vModule(id) {
  var m = MODULES.filter(function (x) { return x.id === id; })[0]; if (!m) return vModules();
  var p = modProgress(m);
  var h = back("#/dersler", "Dersler") + '<div class="row"><div class="icon">' + m.icon + '</div><div class="grow"><h1 style="margin:0">' + esc(m.t) + '</h1></div></div><p class="muted">' + esc(m.d) + " · " + p.d + "/" + p.t + ' tamamlandı</p><div class="card">';
  m.lessons.forEach(function (l, i) {
    h += '<a class="lessonitem" href="#/ders/' + l.id + '"><div class="dot ' + (S.done[l.id] ? "ok" : "") + '">' + (S.done[l.id] ? "✓" : i + 1) + '</div><div class="grow"><div style="font-weight:600">' + esc(l.t) + '</div><div class="small muted">' + l.min + " dk · " + l.q.length + ' soru</div></div><div class="muted">›</div></a>';
  });
  $app.innerHTML = h + "</div>";
}

// ---------- DERS ----------
function renderBlock(b) {
  var t = b[0], c = b[1];
  if (t === "p") return "<p>" + md(c) + "</p>";
  if (t === "h") return "<h3>" + md(c) + "</h3>";
  if (t === "list") return '<ul class="l">' + c.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>";
  var lbl = { tip: "💡 İpucu", warn: "⚠️ Dikkat", bad: "✗ Zayıf prompt", good: "✓ Güçlü prompt", try: "✍️ Dene" }[t];
  var isCode = t === "bad" || t === "good" || t === "try";
  var right = (t === "good" || t === "try") ? copyBtn(c, "📋") : "";
  var h = '<div class="blk ' + t + '"><div class="lbl"><span>' + lbl + "</span>" + right + '</div><div class="' + (isCode ? "pre" : "") + '">' + (isCode ? esc(c) : md(c)) + "</div>";
  if (t === "try") h += '<div class="btns">' + openBtns(c) + "</div>";
  return h + "</div>";
}
function vLesson(id) {
  var x = findLesson(id); if (!x) return vModules();
  var m = x.m, l = x.l, idx = m.lessons.indexOf(l);
  var h = back("#/modul/" + m.id, m.t) + '<div class="small muted">' + m.icon + " Ders " + (idx + 1) + "/" + m.lessons.length + " · " + l.min + " dk</div><h1>" + esc(l.t) + "</h1>";
  h += l.b.map(renderBlock).join("");
  h += '<h2>Mini test</h2><div id="quiz"></div><div id="after"></div>';
  $app.innerHTML = h;
  var answered = 0, correct = 0, qbox = document.getElementById("quiz");
  l.q.forEach(function (q, qi) {
    var d = document.createElement("div"); d.className = "q card";
    d.innerHTML = "<div style=\"font-weight:700\">" + (qi + 1) + ". " + esc(q.q) + "</div>" + q.o.map(function (o, oi) { return '<button class="opt" data-oi="' + oi + '">' + esc(o) + "</button>"; }).join("") + '<div class="expl" hidden></div>';
    d.addEventListener("click", function (e) {
      var b = e.target.closest(".opt"); if (!b || b.disabled) return;
      var oi = +b.getAttribute("data-oi"); var ok = oi === q.a;
      d.querySelectorAll(".opt").forEach(function (bb, i) { bb.disabled = true; if (i === q.a) bb.classList.add("right"); else if (i === oi) bb.classList.add("wrong"); });
      var ex = d.querySelector(".expl"); ex.hidden = false; ex.innerHTML = (ok ? "✅ <b>Doğru!</b> " : "❌ <b>Doğru cevap işaretlendi.</b> ") + esc(q.e);
      answered++; if (ok) correct++;
      if (answered === l.q.length) finish();
    });
    qbox.appendChild(d);
  });
  function finish() {
    var first = !S.done[l.id];
    S.quiz[l.id] = Math.max(S.quiz[l.id] || 0, correct);
    S.done[l.id] = true; save();
    if (first) addXP(20 + correct * 5, "Ders tamamlandı!"); else touchStreak();
    var nx = m.lessons[idx + 1], nm = MODULES[MODULES.indexOf(m) + 1];
    var a = '<div class="card center"><div class="big">' + (correct === l.q.length ? "🎉" : "👍") + '</div><div style="font-weight:700">' + correct + "/" + l.q.length + " doğru</div>";
    if (nx) a += '<a class="btn block" style="margin-top:12px;text-decoration:none" href="#/ders/' + nx.id + '">Sonraki ders: ' + esc(nx.t) + " ›</a>";
    else if (nm) a += '<p class="muted">Modül tamamlandı! 🏅</p><a class="btn block" style="text-decoration:none" href="#/modul/' + nm.id + '">Sonraki modül: ' + esc(nm.t) + " ›</a>";
    else a += '<p class="muted">Tüm dersleri bitirdin! Final sınavına hazırsın.</p><a class="btn block" style="text-decoration:none" href="#/sinav">Final Sınavı ›</a>';
    document.getElementById("after").innerHTML = a + "</div>";
  }
}

// ---------- PROMPT LAB ----------
var CHECKS = [
  { k: "gorev", w: 18, n: "Net görev fiili", re: /(hazırla|yaz|oluştur|analiz et|karşılaştır|özetle|listele|değerlendir|öner|çevir|incele|hesapla|düzenle|tasarla|bul|çıkar|açıkla|puanla|sınıflandır|planla|kontrol et|denetle|dönüştür|üret|yap)/i, s: "Tek ve net bir fiille ne istediğini söyle: \"karşılaştır\", \"listele\", \"hazırla\"." },
  { k: "baglam", w: 18, n: "Bağlam / durum", fn: function (t) { return /(bağlam|durum|arka ?plan|şirket|projemiz|çünkü|amacım|hedefim|sektör|mevcut|şu an|geçen|yıllık|sözleşme|tedarikçi|ihale|müşteri)/i.test(t) && wc(t) > 25; }, s: "Durumu, arka planı ve neden önemli olduğunu 2-3 cümleyle ekle." },
  { k: "amac", w: 10, n: "Amaç / kullanım yeri", re: /(amaç|hedef|böylece|karar|kullanacağım|sunacağım|gönderilecek|gidecek|için kullan|onay)/i, s: "Bu çıktının ne işe yarayacağını yaz: \"Yönetime onay için gidecek\"." },
  { k: "kitle", w: 8, n: "Hedef kitle", re: /(kitle|okuyucu|yönetim|yönetici|genel müdür|ceo|cfo|müşteri|ekip|tedarikçi(ye|nin)|için yaz|teknik olmayan|uzman)/i, s: "Kime gideceğini belirt; ton ve detay seviyesi buna göre ayarlanır." },
  { k: "rol", w: 8, n: "Rol", re: /(sen\s.{0,40}(uzman|danışman|avukat|analist|editör|öğretmen|yönetici|müzakereci|direktör|mühendis)|rolünde|rol:|gibi davran|olarak hareket|olarak düşün)/i, s: "Bir uzmanlık rolü ver: \"Kıdemli bir sözleşme analistisin\"." },
  { k: "format", w: 12, n: "Çıktı formatı", re: /(tablo|madde|liste|başlık|paragraf|json|e-?posta|sütun|slayt|sunum|excel|format|şablon|bölüm)/i, s: "Çıktının biçimini söyle: tablo (sütunlarıyla), madde, e-posta…" },
  { k: "uzunluk", w: 8, n: "Ölçülebilir uzunluk", re: /(\d+\s*(kelime|madde|cümle|sayfa|satır|slayt|paragraf|karakter))|en fazla|en az|tek sayfa|1 sayfa/i, s: "\"Kısa\" yerine sayı ver: \"en fazla 150 kelime\"." },
  { k: "kisit", w: 8, n: "Kısıtlar / kurallar", re: /(yapma|kullanma|olmasın|kaçın|açıklama|dahil etme|ekleme|sadece|yalnızca|kural|uygun|uymalı|zorunlu)/i, s: "Sınırları ekle: neyi yapmasın, hangi kurala uysun." },
  { k: "dogrulama", w: 6, n: "Doğrulama / bilmeme izni", re: /(emin değilsen|bilmiyorsan|bilmiyorum|kaynak|varsayım|uydurma|tahmin (etme|yürütme)|doğrula|alıntı|bulunamadı)/i, s: "\"Emin değilsen belirt, tahmin yürütme; kaynak göster\" ekle." },
  { k: "ornek", w: 4, n: "Örnek", re: /(örnek|örneğin|şu şekilde|mesela|<ornek>)/i, s: "Mümkünse istediğin çıktıdan kısa bir örnek ver." }
];
function wc(t) { return (t.trim().match(/\S+/g) || []).length; }
function analyze(t) {
  var res = CHECKS.map(function (c) { var ok = c.fn ? c.fn(t) : c.re.test(t); return { c: c, ok: ok }; });
  var score = 0; res.forEach(function (r) { if (r.ok) score += r.c.w; });
  var w = wc(t);
  if (w < 8) score = Math.min(score, 25);
  var tags = /<\w+>[\s\S]*<\/\w+>/.test(t);
  if (tags) score = Math.min(100, score + 4);
  return { res: res, score: Math.min(100, score), words: w, tags: tags };
}
function ring(score) {
  var r = 40, c = 2 * Math.PI * r, off = c * (1 - score / 100);
  var col = score >= 75 ? "var(--good)" : score >= 45 ? "var(--warn)" : "var(--bad)";
  return '<svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="' + r + '" fill="none" stroke="var(--surface2)" stroke-width="9"/><circle cx="48" cy="48" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 48 48)"/><text x="48" y="55" text-anchor="middle" font-size="24" font-weight="800" fill="var(--fg)">' + score + "</text></svg>";
}
function improved(t, a) {
  var miss = {}; a.res.forEach(function (r) { if (!r.ok) miss[r.c.k] = 1; });
  var out = "";
  if (miss.rol) out += "Rol: [UZMANLIK ROLÜ, ör. kıdemli satın alma uzmanı]\n\n";
  if (miss.baglam) out += "<baglam>\n[DURUM, ARKA PLAN, NEDEN ÖNEMLİ]\n</baglam>\n\n";
  out += "<gorev>\n" + t.trim() + "\n</gorev>\n";
  if (miss.amac || miss.kitle) out += "\nAmaç ve kitle: Bu çıktı [KİME] gidecek ve [HANGİ KARAR/İŞ] için kullanılacak.\n";
  if (miss.format || miss.uzunluk) out += "\nFormat: [TABLO (sütunlar) / MADDE / E-POSTA], en fazla [SAYI] [kelime/madde].\n";
  if (miss.kisit) out += "\nKurallar: [YAPILMAMASI GEREKENLER, UYULACAK KURALLAR]\n";
  if (miss.dogrulama) out += "\nEmin olmadığın noktada tahmin yürütme, 'emin değilim' de ve varsayımlarını ayrıca belirt.\n";
  out += "\nEksik veya belirsiz bir bilgi varsa başlamadan önce sor.";
  return out;
}
var labTab = "analiz", labText = "";
function vLab(tab) {
  if (tab) labTab = tab;
  var h = '<h1>Prompt Lab 🧪</h1><p class="muted">Prompt\'unu yaz, puanlansın ve eksikleri gösterilsin. Ya da adım adım oluştur.</p>';
  h += '<div class="tabs"><button data-t="analiz" class="' + (labTab === "analiz" ? "on" : "") + '">Analiz et</button><button data-t="olustur" class="' + (labTab === "olustur" ? "on" : "") + '">Oluştur</button></div><div id="labbody"></div>';
  $app.innerHTML = h;
  $app.querySelector(".tabs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { location.hash = "#/lab/" + b.getAttribute("data-t"); } });
  if (labTab === "olustur") labBuilder(); else labAnalyzer();
}
function labAnalyzer() {
  var box = document.getElementById("labbody");
  box.innerHTML = '<textarea id="pt" placeholder="Örn: Tedarikçiye fiyatı düşürmesi için bir e-posta yaz.">' + esc(labText) + '</textarea><div class="btns"><button class="btn" id="go">Analiz et</button><button class="btn sec" id="ex">Örnek yükle</button></div><div id="res"></div>';
  var ta = document.getElementById("pt");
  ta.addEventListener("input", function () { labText = ta.value; });
  document.getElementById("ex").onclick = function () { ta.value = labText = "Teklifleri karşılaştır ve hangisi iyi söyle."; run(); };
  document.getElementById("go").onclick = run;
  if (labText) run(true);
  function run(silent) {
    var t = ta.value; if (!t.trim()) { toast("Önce bir prompt yaz"); return; }
    var a = analyze(t);
    if (silent !== true) { S.labRuns = (S.labRuns || 0) + 1; save(); if (S.labRuns <= 10) addXP(5); }
    var verdict = a.score >= 80 ? "Mükemmel! Bu prompt profesyonel seviyede." : a.score >= 60 ? "İyi. Birkaç ekleme ile çok daha güçlü olur." : a.score >= 35 ? "Orta. Model boşlukları tahminle dolduracak." : "Zayıf. Jenerik bir cevap almaya hazır ol.";
    var h = '<div class="card"><div class="row">' + ring(a.score) + '<div class="grow"><div style="font-weight:800;font-size:18px">' + verdict + '</div><div class="small muted">' + a.words + " kelime" + (a.tags ? " · etiketli yapı ✓" : "") + "</div></div></div></div>";
    h += '<div class="card"><div style="font-weight:700;margin-bottom:6px">Kontrol listesi</div>';
    a.res.forEach(function (r) { h += '<div class="check"><div class="m ' + (r.ok ? "y" : "n") + '">' + (r.ok ? "✓" : "!") + '</div><div class="grow"><div style="font-weight:600">' + esc(r.c.n) + ' <span class="small muted">(' + r.c.w + ")</span></div>" + (r.ok ? "" : '<div class="small muted">' + esc(r.c.s) + "</div>") + "</div></div>"; });
    h += "</div>";
    if (a.score < 90) { var imp = improved(t, a); h += '<div class="blk good"><div class="lbl"><span>✓ Güçlendirilmiş iskelet</span>' + copyBtn(imp, "📋") + '</div><div class="pre">' + esc(imp) + '</div><div class="small muted" style="margin-top:6px">[KÖŞELİ PARANTEZ] alanları doldur.</div></div>'; }
    var meta = "Aşağıdaki prompt'u daha etkili hale getir. Önce zayıf noktalarını listele, sonra iyileştirilmiş versiyonu yaz; doldurulması gereken yerleri [KÖŞELİ PARANTEZ] ile göster.\n<prompt>\n" + t.trim() + "\n</prompt>";
    h += '<div class="card"><div style="font-weight:700">YZ\'ye iyileştirt</div><p class="small muted">Meta-prompt tekniğiyle prompt\'unu doğrudan YZ\'ye geliştirt.</p><div class="btns">' + openBtns(meta) + copyBtn(meta) + "</div></div>";
    document.getElementById("res").innerHTML = h;
  }
}
var B = { rol: "", baglam: "", gorev: "", amac: "", kitle: "", format: "", uzunluk: "", ton: "", kisit: "", ornek: "", dogrula: true, sor: true, dusun: false };
function labBuilder() {
  var box = document.getElementById("labbody");
  function f(k, label, ph, area) { return '<label class="f">' + label + "</label>" + (area ? '<textarea data-k="' + k + '" style="min-height:80px" placeholder="' + esc(ph) + '">' + esc(B[k]) + "</textarea>" : '<input type="text" data-k="' + k + '" placeholder="' + esc(ph) + '" value="' + esc(B[k]) + '">'); }
  function cb(k, label) { return '<label class="check" style="cursor:pointer"><input type="checkbox" data-k="' + k + '" ' + (B[k] ? "checked" : "") + ' style="width:20px;height:20px;margin-top:2px"><div>' + label + "</div></label>"; }
  var h = '<div class="card">' + f("rol", "1. Rol", "Kıdemli satın alma müzakerecisi") + f("baglam", "2. Bağlam", "Durum, arka plan, neden önemli…", true) + f("gorev", "3. Görev", "Tedarikçiye zam talebine karşı e-posta yaz", true) + f("amac", "4. Amaç", "Zammı %15 bandına çekmek") + f("kitle", "5. Hedef kitle", "Tedarikçinin satış müdürü") + f("format", "6. Format", "E-posta, konu satırıyla") + f("uzunluk", "7. Uzunluk", "En fazla 180 kelime") + f("ton", "8. Ton", "Resmi ama sıcak") + f("kisit", "9. Kısıtlar", "Alternatif teklif rakamlarını açıklama", true) + f("ornek", "10. Örnek (isteğe bağlı)", "İstediğin çıktıdan kısa bir örnek", true);
  h += '<div style="margin-top:10px">' + cb("dogrula", "Emin değilse tahmin yürütmesin, varsayımları belirtsin") + cb("sor", "Eksik bilgi varsa önce sorsun") + cb("dusun", "Önce adım adım düşünsün, sonra cevaplasın") + "</div></div>";
  h += '<div id="bout"></div>';
  box.innerHTML = h;
  box.addEventListener("input", upd); box.addEventListener("change", upd);
  upd();
  function upd(e) {
    if (e && e.target.getAttribute("data-k")) { var k = e.target.getAttribute("data-k"); B[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; }
    var o = "";
    if (B.rol) o += "Rol: " + B.rol + ".\n\n";
    if (B.baglam) o += "<baglam>\n" + B.baglam + "\n</baglam>\n\n";
    if (B.gorev) o += "<gorev>\n" + B.gorev + "\n</gorev>\n\n";
    var d = [];
    if (B.amac) d.push("Amaç: " + B.amac);
    if (B.kitle) d.push("Hedef kitle: " + B.kitle);
    if (B.format) d.push("Format: " + B.format);
    if (B.uzunluk) d.push("Uzunluk: " + B.uzunluk);
    if (B.ton) d.push("Ton: " + B.ton);
    if (d.length) o += d.join("\n") + "\n\n";
    if (B.kisit) o += "<kurallar>\n" + B.kisit + "\n</kurallar>\n\n";
    if (B.ornek) o += "<ornek>\n" + B.ornek + "\n</ornek>\n(Örnek üslubu göstermek içindir, içeriğini kopyalama.)\n\n";
    var x = [];
    if (B.dusun) x.push("Cevaplamadan önce <analiz> içinde adım adım düşün, sonra cevabını ver.");
    if (B.dogrula) x.push("Emin olmadığın noktada tahmin yürütme; varsayımlarını ayrıca belirt.");
    if (B.sor) x.push("Eksik veya belirsiz bilgi varsa başlamadan önce sor.");
    if (x.length) o += x.join("\n");
    o = o.trim();
    var sc = o ? analyze(o).score : 0;
    document.getElementById("bout").innerHTML = o ? '<div class="card"><div class="row">' + ring(sc) + '<div class="grow"><div style="font-weight:800">Oluşturulan prompt</div><div class="small muted">Alanları doldurdukça puan artar.</div></div></div><div class="pre" style="margin-top:12px;background:var(--surface2);padding:12px;border-radius:10px">' + esc(o) + '</div><div class="btns">' + copyBtn(o) + openBtns(o) + "</div></div>" : "";
  }
}

// ---------- ŞABLONLAR ----------
var tplCat = "Tümü", tplQ = "";
function vTemplates() {
  var cats = ["Tümü", "★ Favoriler"]; TEMPLATES.forEach(function (t) { if (cats.indexOf(t.c) < 0) cats.push(t.c); });
  var h = '<h1>Şablon Kütüphanesi</h1><p class="muted">' + TEMPLATES.length + " hazır prompt. [KÖŞELİ PARANTEZ] alanları doldur.</p>";
  h += '<input type="search" id="tq" placeholder="Ara…" value="' + esc(tplQ) + '"><div class="chips" style="margin-top:8px">' + cats.map(function (c) { return '<button class="chip ' + (c === tplCat ? "on" : "") + '" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + '</div><div id="tl"></div>';
  $app.innerHTML = h;
  $app.querySelector(".chips").onclick = function (e) { var b = e.target.closest(".chip"); if (b) { tplCat = b.getAttribute("data-c"); vTemplates(); } };
  var q = document.getElementById("tq"); q.oninput = function () { tplQ = q.value; list(); };
  list();
  function list() {
    copyStore = [];
    var ql = tplQ.toLocaleLowerCase("tr");
    var out = "";
    TEMPLATES.forEach(function (t, i) {
      if (tplCat === "★ Favoriler" ? !S.favs[i] : (tplCat !== "Tümü" && t.c !== tplCat)) return;
      if (ql && (t.t + " " + t.p + " " + t.c).toLocaleLowerCase("tr").indexOf(ql) < 0) return;
      out += '<details class="card"><summary><span class="badge">' + esc(t.c) + "</span> " + esc(t.t) + '</summary><div class="pre" style="margin-top:10px;background:var(--surface2);padding:12px;border-radius:10px">' + esc(t.p) + '</div><div class="btns">' + copyBtn(t.p) + openBtns(t.p) + '<button class="btn sm ghost" data-fav="' + i + '">' + (S.favs[i] ? "★ Favoride" : "☆ Favori") + "</button></div></details>";
    });
    var tl = document.getElementById("tl"); tl.innerHTML = out || '<p class="muted">Sonuç yok.</p>';
    tl.onclick = function (e) { var f = e.target.closest("[data-fav]"); if (f) { var i = +f.getAttribute("data-fav"); if (S.favs[i]) delete S.favs[i]; else S.favs[i] = 1; save(); f.textContent = S.favs[i] ? "★ Favoride" : "☆ Favori"; } };
  }
}

// ---------- GERÇEK HAYAT ----------
var ucCat = 0;
function vUseCases() {
  var h = '<h1>Gerçek Hayat 🌍</h1><p class="muted">"Bunu da yapabilirsin" fikirleri: her biri için en uygun araç ve hazır prompt.</p><div class="chips">' + USECASES.map(function (g, i) { return '<button class="chip ' + (i === ucCat ? "on" : "") + '" data-i="' + i + '">' + esc(g.c) + "</button>"; }).join("") + "</div>";
  USECASES[ucCat].items.forEach(function (it) {
    h += '<div class="card"><div style="font-weight:700">' + esc(it.t) + '</div><p class="muted small" style="margin:4px 0">' + esc(it.d) + '</p><div class="small"><b>En uygun:</b> ' + esc(it.a) + '</div><details style="margin-top:8px"><summary class="small">Hazır prompt</summary><div class="pre" style="margin-top:8px;background:var(--surface2);padding:10px;border-radius:10px">' + esc(it.p) + '</div><div class="btns">' + copyBtn(it.p) + openBtns(it.p) + "</div></details></div>";
  });
  $app.innerHTML = h;
  $app.querySelector(".chips").onclick = function (e) { var b = e.target.closest(".chip"); if (b) { ucCat = +b.getAttribute("data-i"); vUseCases(); } };
}

// ---------- İPUÇLARI ----------
var tipCat = "Tümü";
function vTips() {
  var cats = ["Tümü"]; TIPS.forEach(function (t) { if (cats.indexOf(t.c) < 0) cats.push(t.c); });
  var h = '<h1>İpuçları & Hileler ⚡</h1><p class="muted">' + TIPS.length + ' uzman tüyosu.</p><button class="btn sec block" id="rnd">🎲 Rastgele bir ipucu göster</button><div id="rt"></div><div class="chips" style="margin-top:10px">' + cats.map(function (c) { return '<button class="chip ' + (c === tipCat ? "on" : "") + '" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + "</div>";
  TIPS.forEach(function (t) { if (tipCat !== "Tümü" && t.c !== tipCat) return; h += '<div class="card"><div class="small muted" style="font-weight:700">' + esc(t.c) + '</div><div style="font-weight:700">' + esc(t.t) + '</div><div class="muted">' + esc(t.d) + "</div></div>"; });
  $app.innerHTML = h;
  $app.querySelector(".chips").onclick = function (e) { var b = e.target.closest(".chip"); if (b) { tipCat = b.getAttribute("data-c"); vTips(); } };
  document.getElementById("rnd").onclick = function () { var t = TIPS[Math.floor(Math.random() * TIPS.length)]; document.getElementById("rt").innerHTML = '<div class="card hero"><div class="small muted" style="font-weight:700">' + esc(t.c) + '</div><div style="font-weight:800;font-size:18px">' + esc(t.t) + "</div><div>" + esc(t.d) + "</div></div>"; };
}

// ---------- PRATİK ----------
function vPractice(i) {
  i = i === undefined ? -1 : +i;
  if (i < 0) {
    var done = Object.keys(S.scen).length;
    var h = '<h1>Pratik 🎯</h1><p class="muted">Gerçek senaryolarda en iyi prompt\'u seç. ' + done + "/" + SCENARIOS.length + " çözüldü.</p>";
    SCENARIOS.forEach(function (s, k) { h += '<a href="#/pratik/' + k + '" style="text-decoration:none;color:inherit"><div class="card tap row"><div class="dot ' + (S.scen[k] ? "ok" : "") + '">' + (S.scen[k] ? "✓" : k + 1) + '</div><div class="grow">' + esc(s.s) + "</div></div></a>"; });
    $app.innerHTML = h; return;
  }
  var s = SCENARIOS[i]; if (!s) return vPractice();
  var order = shuffle(s.o.map(function (_, k) { return k; }));
  var h2 = back("#/pratik", "Pratik") + '<div class="small muted">Senaryo ' + (i + 1) + "/" + SCENARIOS.length + '</div><h2 style="margin-top:4px">' + esc(s.s) + '</h2><p class="muted">Hangi prompt en iyi sonucu verir?</p><div id="ops">' + order.map(function (k) { return '<button class="opt" data-k="' + k + '"><span class="pre" style="font-family:inherit">' + esc(s.o[k]) + "</span></button>"; }).join("") + '</div><div id="ex"></div>';
  $app.innerHTML = h2;
  document.getElementById("ops").onclick = function (e) {
    var b = e.target.closest(".opt"); if (!b || b.disabled) return;
    var k = +b.getAttribute("data-k"), ok = k === s.a;
    this.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; var kk = +x.getAttribute("data-k"); if (kk === s.a) x.classList.add("right"); else if (kk === k) x.classList.add("wrong"); });
    if (ok && !S.scen[i]) { S.scen[i] = 1; save(); addXP(10, "Doğru seçim!"); }
    var nx = i + 1 < SCENARIOS.length ? '<a class="btn block" style="text-decoration:none;margin-top:10px" href="#/pratik/' + (i + 1) + '">Sonraki senaryo ›</a>' : '<a class="btn block" style="text-decoration:none;margin-top:10px" href="#/pratik">Listeye dön</a>';
    document.getElementById("ex").innerHTML = '<div class="expl">' + (ok ? "✅ <b>Doğru!</b> " : "❌ <b>En iyisi işaretlendi.</b> ") + esc(s.e) + "</div>" + nx;
  };
}

// ---------- SÖZLÜK ----------
var gMode = "liste", gIdx = 0, gFlip = false, gOrder = null;
function vGlossary() {
  var h = '<h1>Sözlük 📖</h1><div class="tabs"><button data-m="liste" class="' + (gMode === "liste" ? "on" : "") + '">Liste</button><button data-m="kart" class="' + (gMode === "kart" ? "on" : "") + '">Kartlar</button></div><div id="gb"></div>';
  $app.innerHTML = h;
  $app.querySelector(".tabs").onclick = function (e) { var b = e.target.closest("button"); if (b) { gMode = b.getAttribute("data-m"); vGlossary(); } };
  var gb = document.getElementById("gb");
  if (gMode === "liste") {
    gb.innerHTML = '<input type="search" id="gq" placeholder="Terim ara…"><div id="gl"></div>';
    var q = document.getElementById("gq"); q.oninput = lst; lst();
    function lst() { var ql = q.value.toLocaleLowerCase("tr"); document.getElementById("gl").innerHTML = GLOSSARY.filter(function (g) { return !ql || (g[0] + g[1]).toLocaleLowerCase("tr").indexOf(ql) >= 0; }).map(function (g) { return '<div class="card"><div style="font-weight:700">' + esc(g[0]) + (S.known[g[0]] ? ' <span class="badge ok">✓</span>' : "") + '</div><div class="muted">' + esc(g[1]) + "</div></div>"; }).join(""); }
  } else {
    if (!gOrder) gOrder = shuffle(GLOSSARY.map(function (_, i) { return i; }));
    var g = GLOSSARY[gOrder[gIdx % gOrder.length]];
    var kn = Object.keys(S.known).length;
    gb.innerHTML = '<p class="muted small center">Karta dokun, çevir. Bildiklerin: ' + kn + "/" + GLOSSARY.length + '</p><div class="card flash" id="fc">' + (gFlip ? '<div><div class="small muted">' + esc(g[0]) + '</div><div class="back" style="margin-top:8px">' + esc(g[1]) + "</div></div>" : "<div>" + esc(g[0]) + "</div>") + '</div><div class="grid2"><button class="btn sec" id="nk">Tekrar et</button><button class="btn" id="kk">Biliyorum ✓</button></div>';
    document.getElementById("fc").onclick = function () { gFlip = !gFlip; vGlossary(); };
    document.getElementById("nk").onclick = function () { gIdx++; gFlip = false; vGlossary(); };
    document.getElementById("kk").onclick = function () { if (!S.known[g[0]]) { S.known[g[0]] = 1; save(); addXP(2); } gIdx++; gFlip = false; vGlossary(); };
  }
}

// ---------- FİNAL SINAVI ----------
function vExam() {
  var pool = []; allLessons().forEach(function (x) { x.l.q.forEach(function (q) { pool.push(q); }); });
  var qs = shuffle(pool).slice(0, 20), i = 0, score = 0;
  var h = back("#/dersler", "Dersler") + '<h1>Final Sınavı 🏆</h1><p class="muted">' + pool.length + " soruluk havuzdan rastgele 20 soru. 16+ doğru: Sertifika! En iyi skorun: " + (S.exam.best || 0) + '/20</p><div id="ez"></div>';
  $app.innerHTML = h; show();
  function show() {
    var ez = document.getElementById("ez");
    if (i >= qs.length) {
      S.exam.runs = (S.exam.runs || 0) + 1; var first = score > (S.exam.best || 0); if (first) S.exam.best = score; save();
      if (score >= 16) addXP(first ? 100 : 20, "Sınavı geçtin!"); else addXP(10);
      ez.innerHTML = '<div class="card center"><div class="big">' + (score >= 16 ? "🏆" : "📘") + '</div><div style="font-size:22px;font-weight:800">' + score + "/20</div>" + (score >= 16 ? '<p><b>Tebrikler!</b> YZ Akademi sertifikasını hak ettin.</p><div class="card" style="border:2px solid var(--accent)"><div class="small muted">SERTİFİKA</div><div style="font-size:20px;font-weight:800">Emre</div><div>YZ Akademi Final Sınavı · ' + score + "/20</div><div class=\"small muted\">" + today() + "</div></div>" : '<p class="muted">16 doğru için tekrar dene. Zayıf olduğun modüllere göz at.</p>') + '<button class="btn block" id="again">Tekrar dene</button></div>';
      document.getElementById("again").onclick = vExam; return;
    }
    var q = qs[i];
    ez.innerHTML = '<div class="bar"><i style="width:' + (i / 20 * 100) + '%"></i></div><div class="card q"><div class="small muted">Soru ' + (i + 1) + '/20 · Doğru: ' + score + '</div><div style="font-weight:700;margin-top:4px">' + esc(q.q) + "</div>" + q.o.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + esc(o) + "</button>"; }).join("") + '<div class="expl" hidden></div></div>';
    ez.querySelector(".q").onclick = function (e) {
      var b = e.target.closest(".opt"); if (!b || b.disabled) return;
      var k = +b.getAttribute("data-k"), ok = k === q.a; if (ok) score++;
      this.querySelectorAll(".opt").forEach(function (x, kk) { x.disabled = true; if (kk === q.a) x.classList.add("right"); else if (kk === k) x.classList.add("wrong"); });
      var ex = this.querySelector(".expl"); ex.hidden = false; ex.innerHTML = esc(q.e) + '<div class="btns"><button class="btn sm" id="nq">' + (i === 19 ? "Sonucu gör" : "Sonraki ›") + "</button></div>";
      document.getElementById("nq").onclick = function () { i++; show(); };
    };
  }
}

// ---------- ARAÇLAR + GÜNCELLE ----------
function loadGuncel(force) {
  var url = "guncel.json" + (force ? "?t=" + Date.now() : "");
  return fetch(url, force ? { cache: "no-store" } : {}).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
}
function newItems(g, since) {
  var a = []; (g.araclar || []).forEach(function (t) { (t.yenilikler || []).forEach(function (y) { if (!since || y.tarih > since) a.push({ t: t, y: y }); }); });
  return a.sort(function (x, y) { return x.y.tarih < y.y.tarih ? 1 : -1; });
}
var toolOpen = null;
function vTools(id) {
  var g = S.guncel;
  var online = navigator.onLine;
  var h = '<h1>Araç Rehberi 🌐</h1><p class="muted">Hangi YZ aracı ne işe yarar, paketleri ve son yenilikleri. İnternetsiz de çalışır; güncel bilgi için Güncelle\'ye bas.</p>';
  h += '<div class="card"><div class="row"><div class="grow"><div style="font-weight:700">' + (online ? "🟢 Çevrimiçi" : "⚪ Çevrimdışı") + '</div><div class="small muted">Bilgi sürümü: ' + (g ? esc(g.surum) : "—") + (S.lastUpdate ? " · Son kontrol: " + esc(S.lastUpdate) : "") + '</div></div><button class="btn" id="upd" ' + (online ? "" : "disabled") + '>↻ Güncelle</button></div><div id="updmsg"></div></div>';
  if (!g) { h += '<p class="muted">Bilgiler yükleniyor…</p>'; $app.innerHTML = h; bindUpd(); loadGuncel(false).then(function (d) { S.guncel = d; if (!S.seenSurum) S.seenSurum = d.surum; save(); vTools(id); }).catch(function () {}); return; }
  var recent = newItems(g, "").slice(0, 6);
  if (recent.length) {
    h += "<h2>Son yenilikler</h2>";
    recent.forEach(function (x) {
      var isNew = S.prevSurum && x.y.tarih > S.prevSurum;
      h += '<div class="card"><div class="toolhead"><span class="tooldot" style="background:' + esc(x.t.renk) + '"></span><span class="small muted" style="font-weight:700">' + esc(x.t.ad) + " · " + esc(x.y.tarih) + "</span>" + (isNew ? ' <span class="badge new">YENİ</span>' : "") + '</div><div style="font-weight:700;margin-top:4px">' + esc(x.y.baslik) + '</div><div class="muted small">' + esc(x.y.aciklama) + '</div><div class="small" style="margin-top:6px">👉 <b>Sana faydası:</b> ' + esc(x.y.faydasi) + "</div></div>";
    });
  }
  h += "<h2>Araçlar</h2>";
  (g.araclar || []).forEach(function (t) {
    var open = toolOpen === t.id;
    h += '<div class="card"><div class="toolhead tap" data-tool="' + esc(t.id) + '" style="cursor:pointer"><span class="tooldot" style="background:' + esc(t.renk) + '"></span><div class="grow"><div style="font-weight:800">' + esc(t.ad) + '</div><div class="small muted">' + esc(t.firma) + '</div></div><div class="muted">' + (open ? "▴" : "▾") + '</div></div><p class="small" style="margin:8px 0 0">' + esc(t.ozet) + "</p>";
    if (open) {
      h += '<h3>En iyi olduğu işler</h3><div>' + (t.en_iyi || []).map(function (x) { return '<span class="pill">✓ ' + esc(x) + "</span>"; }).join("") + "</div>";
      if (t.dikkat && t.dikkat.length) h += '<h3>Dikkat</h3><ul class="l small">' + t.dikkat.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
      h += '<div class="blk tip"><div class="lbl"><span>👉 Sana faydası</span></div>' + esc(t.sana_faydasi) + "</div>";
      if (t.paketler && t.paketler.length) h += "<h3>Paketler</h3>" + t.paketler.map(function (p) { return '<div class="check"><div class="m y">•</div><div class="grow"><b>' + esc(p.ad) + '</b><div class="small muted">' + esc(p.aciklama) + "</div></div></div>"; }).join("");
      if (t.yenilikler && t.yenilikler.length) h += "<h3>Yenilikler</h3>" + t.yenilikler.map(function (y) { return '<div class="check"><div class="m y">★</div><div class="grow"><b>' + esc(y.baslik) + '</b> <span class="small muted">' + esc(y.tarih) + '</span><div class="small muted">' + esc(y.aciklama) + '</div><div class="small">👉 ' + esc(y.faydasi) + "</div></div></div>"; }).join("");
      if (t.link) h += '<div class="btns"><a class="btn sm sec" href="' + esc(t.link) + '" target="_blank" rel="noopener" style="text-decoration:none">Siteyi aç ↗</a></div>';
    }
    h += "</div>";
  });
  if (g.not) h += '<p class="small muted">' + esc(g.not) + "</p>";
  h += '<a href="#/ders/m11l2" class="btn sec block" style="text-decoration:none;text-align:center">📚 Ders: Hangi iş, hangi araç?</a>';
  $app.innerHTML = h;
  bindUpd();
  $app.querySelectorAll("[data-tool]").forEach(function (el) { el.onclick = function () { var id = el.getAttribute("data-tool"); toolOpen = toolOpen === id ? null : id; var y = window.scrollY; vTools(); window.scrollTo(0, y); }; });
}
function bindUpd() {
  var b = document.getElementById("upd"); if (!b) return;
  b.onclick = function () {
    b.disabled = true; b.textContent = "Kontrol ediliyor…";
    var msg = document.getElementById("updmsg");
    var swp = (navigator.serviceWorker && navigator.serviceWorker.getRegistration) ? navigator.serviceWorker.getRegistration().then(function (r) { if (r) return r.update(); }).catch(function () {}) : Promise.resolve();
    Promise.all([loadGuncel(true), swp]).then(function (res) {
      var d = res[0], old = S.guncel ? S.guncel.surum : "";
      var fresh = newItems(d, S.seenSurum || old);
      S.prevSurum = S.seenSurum || old; S.guncel = d; S.seenSurum = d.surum; S.lastUpdate = today(); save();
      vTools();
      var m = document.getElementById("updmsg");
      if (m) m.innerHTML = '<div class="expl" style="margin-top:10px">' + (d.surum !== old ? "✅ Yeni bilgiler geldi (sürüm " + esc(d.surum) + "). " + (fresh.length ? fresh.length + " yenilik eklendi, YENİ etiketiyle işaretlendi." : "") : "✅ Zaten en güncel bilgilere sahipsin (sürüm " + esc(d.surum) + ").") + "</div>";
    }).catch(function () { b.disabled = false; b.textContent = "↻ Güncelle"; msg.innerHTML = '<div class="expl" style="margin-top:10px">⚠️ Bağlantı kurulamadı. Kayıtlı bilgiler gösteriliyor.</div>'; });
  };
}

// ---------- SOR (iş → araç önerisi) ----------
function normTR(s) { return " " + String(s).toLocaleLowerCase("tr").replace(/[’'`]/g, " ").replace(/[^a-z0-9çğıöşüâî\s-]/g, " ").replace(/\s+/g, " ") + " "; }
function matchIntents(q) {
  var t = normTR(q), words = t.trim().split(" ");
  var out = INTENTS.map(function (it) {
    var sc = 0, hits = [];
    it.kw.forEach(function (k) {
      var kn = k.toLocaleLowerCase("tr"), ok = false;
      if (kn.indexOf(" ") >= 0 || kn.length > 4) ok = t.indexOf(kn) >= 0;
      else ok = words.some(function (w) { return w === kn || (w.indexOf(kn) === 0 && w.length - kn.length <= (kn.length <= 3 ? 2 : 3)); });
      if (ok) { sc += kn.length >= 7 ? 3 : 2; hits.push(k); }
    });
    return { it: it, sc: sc, hits: hits };
  }).filter(function (x) { return x.sc > 0; });
  out.sort(function (a, b) { return b.sc - a.sc; });
  return out;
}
function askMeta(q) { return "Şu işi yapmak istiyorum: " + q.trim() + "\n\nBen Alp Havacılık'ta stratejik satın alma lideriyim. Bu iş için hangi yapay zeka aracını (Claude, ChatGPT, Gemini, Microsoft 365 Copilot, Perplexity, NotebookLM vb.) nasıl kullanmalıyım? Dürüst ve dengeli öner: 1) En uygun araç(lar) ve nedeni 2) Adım adım nasıl yapacağım 3) Doğrudan kullanabileceğim hazır prompt 4) Dikkat etmem gereken riskler."; }
var askQ = "";
function vAsk() {
  var ex = ["Tedarikçi sözleşmesindeki riskleri bulmak istiyorum", "Üç teklifi karşılaştırıp puanlamak", "Kıdem ödülleri gecesi için davetiye tasarlamak", "Her hafta döviz ve akaryakıt değişimini takip etmek", "Kızım için solfej oyunu yaptırmak", "Teams toplantı kaydını özetlemek", "Fiyat artışı isteyen tedarikçiyle müzakereye hazırlanmak", "Harcama verimi Excel'de analiz etmek"];
  var h = '<h1>Sor 💬</h1><p class="muted">Ne yapmak istediğini yaz. Hangi yapay zekayı, nasıl kullanacağını ve hazır prompt\'u söyleyeyim.</p>';
  h += '<textarea id="aq" style="min-height:90px" placeholder="Örn: Yeni temizlik hizmeti ihalesi için şartname hazırlamak istiyorum">' + esc(askQ) + '</textarea><div class="btns"><button class="btn" id="ago">Öneri al</button>' + (askQ ? '<button class="btn sec" id="aclr">Temizle</button>' : "") + "</div>";
  h += '<div id="ares"></div>';
  h += '<h3>Örnek sorular</h3><div class="chips" style="flex-wrap:wrap">' + ex.map(function (e) { return '<button class="chip" data-ex="' + esc(e) + '">' + esc(e) + "</button>"; }).join("") + "</div>";
  if (S.askHist && S.askHist.length) h += '<h3>Son sorduğun</h3><div class="chips" style="flex-wrap:wrap">' + S.askHist.map(function (e) { return '<button class="chip" data-ex="' + esc(e) + '">🕘 ' + esc(e) + "</button>"; }).join("") + "</div>";
  $app.innerHTML = h;
  var ta = document.getElementById("aq");
  document.getElementById("ago").onclick = function () { askQ = ta.value; run(true); };
  var cl = document.getElementById("aclr"); if (cl) cl.onclick = function () { askQ = ""; vAsk(); };
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); askQ = ta.value; run(true); } });
  $app.querySelectorAll("[data-ex]").forEach(function (b) { b.onclick = function () { ta.value = askQ = b.getAttribute("data-ex"); run(true); }; });
  if (askQ) { var f0 = askFresh; askFresh = false; run(f0); }
  function run(fresh) {
    var q = askQ.trim(); if (!q) { toast("Önce ne yapmak istediğini yaz"); return; }
    if (fresh) { S.askHist = [q].concat((S.askHist || []).filter(function (x) { return x !== q; })).slice(0, 6); save(); }
    copyStore = [];
    var m = matchIntents(q), r = "";
    if (!m.length) {
      r += '<div class="card"><div style="font-weight:800">Bunu tam eşleştiremedim 🤔</div><p class="muted small">Genel kural: belge, yazı, analiz ve uygulama işleri için <b>Claude</b>; güncel ve kaynaklı bilgi için <b>Perplexity</b> veya web araması açık bir asistan; görsel ve sesli prova için <b>ChatGPT</b>; Google uygulamaların için <b>Gemini</b>; Outlook/Teams için <b>Copilot</b>; kendi belgelerinden öğrenmek için <b>NotebookLM</b>.</p><p class="small">İnternete bağlıysan sorunu doğrudan YZ\'ye sor:</p><div class="btns">' + openBtns(askMeta(q)) + copyBtn(askMeta(q)) + "</div></div>";
    } else {
      var top = m[0].it, prompt = top.prompt.replace("{IS}", q);
      r += '<div class="card" style="border:2px solid var(--accent)"><div class="small muted" style="font-weight:700">EN UYGUN EŞLEŞME</div><div style="font-weight:800;font-size:19px">' + esc(top.t) + "</div>";
      r += '<h3>Kullanacağın araç</h3>' + top.tools.map(function (x, i) { return '<div class="check"><div class="m y">' + (i === 0 ? "★" : i + 1) + '</div><div class="grow"><b>' + esc(x[0]) + '</b><div class="small muted">' + esc(x[1]) + "</div></div></div>"; }).join("");
      r += '<h3>Nasıl yapacaksın</h3><ol style="padding-left:20px;margin:6px 0">' + top.steps.map(function (s) { return "<li style=\"margin:4px 0\">" + esc(s) + "</li>"; }).join("") + "</ol>";
      r += '<div class="blk try"><div class="lbl"><span>✍️ Hazır prompt (senin işine göre)</span>' + copyBtn(prompt, "📋") + '</div><div class="pre">' + esc(prompt) + '</div><div class="btns">' + openBtns(prompt) + '</div><div class="small muted" style="margin-top:6px">[KÖŞELİ PARANTEZ] alanları doldur.</div></div>';
      if (top.lessons && top.lessons.length) r += '<div class="small"><b>İlgili dersler:</b> ' + top.lessons.map(function (id) { var x = findLesson(id); return x ? '<a href="#/ders/' + id + '">' + esc(x.l.t) + "</a>" : ""; }).join(" · ") + "</div>";
      r += "</div>";
      if (m.length > 1) {
        r += "<h3>Bunlar da işine yarayabilir</h3>";
        m.slice(1, 3).forEach(function (x) {
          var p2 = x.it.prompt.replace("{IS}", q);
          r += '<details class="card"><summary>' + esc(x.it.t) + ' <span class="small muted">· ' + esc(x.it.tools[0][0]) + '</span></summary><div class="small" style="margin-top:8px">' + x.it.tools.map(function (t) { return "<b>" + esc(t[0]) + ":</b> " + esc(t[1]); }).join("<br>") + '</div><div class="pre" style="margin-top:8px;background:var(--surface2);padding:10px;border-radius:10px">' + esc(p2) + '</div><div class="btns">' + copyBtn(p2) + openBtns(p2) + "</div></details>";
        });
      }
      r += '<div class="card"><div style="font-weight:700">Daha kişisel bir öneri ister misin?</div><p class="small muted">İnternete bağlıysan sorunu doğrudan Claude\'a veya ChatGPT\'ye sor; durumuna özel öneri versin.</p><div class="btns">' + openBtns(askMeta(q)) + "</div></div>";
    }
    document.getElementById("ares").innerHTML = r;
    if (fresh) document.getElementById("ares").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ---------- DAHA ----------
function vMore() {
  var items = [["#/sablonlar", "📋", "Şablon Kütüphanesi", TEMPLATES.length + " hazır prompt"], ["#/senaryolar", "🌍", "Gerçek Hayat", "Neler yapabilirsin + hazır prompt"], ["#/ipuclari", "⚡", "İpuçları & Hileler", TIPS.length + " tüyo"], ["#/pratik", "🎯", "Pratik", SCENARIOS.length + " senaryo"], ["#/sozluk", "📖", "Sözlük & Kartlar", GLOSSARY.length + " terim"], ["#/sinav", "🏆", "Final Sınavı", "20 soru, sertifika"], ["#/basarimlar", "🏅", "Başarımlar", "Rozetlerin"], ["#/ayarlar", "⚙️", "Ayarlar", "Tema, yedek, sıfırla"]];
  $app.innerHTML = "<h1>Daha fazla</h1>" + items.map(function (x) { return '<a href="' + x[0] + '" style="text-decoration:none;color:inherit"><div class="card tap row"><div class="icon">' + x[1] + '</div><div class="grow"><div style="font-weight:700">' + x[2] + '</div><div class="small muted">' + x[3] + '</div></div><div class="muted">›</div></div></a>'; }).join("") + '<p class="small muted center">YZ Akademi v' + APP_VERSION + "</p>";
}
function achievements() {
  var tp = totalProgress(), mods = MODULES.filter(function (m) { var p = modProgress(m); return p.d === p.t; }).length;
  return [
    ["🌱", "İlk adım", tp.d >= 1], ["📚", "10 ders", tp.d >= 10], ["🎓", "Tüm dersler", tp.d === tp.t],
    ["🧩", "İlk modül", mods >= 1], ["🏛️", "5 modül", mods >= 5], ["🧪", "Lab'da 5 analiz", (S.labRuns || 0) >= 5],
    ["🎯", "Pratik ustası", Object.keys(S.scen).length === SCENARIOS.length], ["📖", "20 terim", Object.keys(S.known).length >= 20],
    ["🏆", "Sertifika", (S.exam.best || 0) >= 16], ["💯", "Kusursuz sınav", (S.exam.best || 0) === 20],
    ["🔥", "3 gün seri", (S.streak.n || 0) >= 3], ["⚡", "7 gün seri", (S.streak.n || 0) >= 7], ["🚀", "YZ Mimarı", S.xp >= 2000]
  ];
}
function vAchievements() {
  var a = achievements(), n = a.filter(function (x) { return x[2]; }).length;
  $app.innerHTML = back("#/daha", "Daha") + '<h1>Başarımlar 🏅</h1><p class="muted">' + n + "/" + a.length + ' rozet</p><div class="card center">' + a.map(function (x) { return '<div class="ach ' + (x[2] ? "on" : "") + '"><b>' + x[0] + "</b>" + esc(x[1]) + "</div>"; }).join("") + "</div>";
}
function vSettings() {
  var h = back("#/daha", "Daha") + '<h1>Ayarlar</h1><div class="card"><label class="f">Tema</label><div class="tabs" id="th">' + [["auto", "Otomatik"], ["light", "Açık"], ["dark", "Koyu"]].map(function (x) { return '<button data-v="' + x[0] + '" class="' + (S.theme === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + "</div></div>";
  h += '<div class="card"><div style="font-weight:700">Yedekle / Geri yükle</div><p class="small muted">İlerlemen sadece bu cihazda saklanır. Başka cihaza taşımak için yedek kodunu kopyala.</p><div class="btns"><button class="btn sm sec" id="exp">Yedek kodunu kopyala</button><button class="btn sm sec" id="imp">Yedekten yükle</button></div><textarea id="impt" hidden placeholder="Yedek kodunu buraya yapıştır" style="margin-top:8px;min-height:80px"></textarea><button class="btn sm" id="impgo" hidden style="margin-top:8px">Yükle</button></div>';
  h += '<div class="card"><div style="font-weight:700">Sıfırla</div><p class="small muted">Tüm ilerleme, XP ve favoriler silinir.</p><button class="btn sm" style="background:var(--bad)" id="rst">İlerlemeyi sıfırla</button></div>';
  h += '<p class="small muted center">YZ Akademi v' + APP_VERSION + " · internetsiz çalışır</p>";
  $app.innerHTML = h;
  document.getElementById("th").onclick = function (e) { var b = e.target.closest("button"); if (b) { S.theme = b.getAttribute("data-v"); save(); applyTheme(); vSettings(); } };
  document.getElementById("exp").onclick = function () { var c = Object.assign({}, S); delete c.guncel; copyText(btoa(unescape(encodeURIComponent(JSON.stringify(c))))); };
  document.getElementById("imp").onclick = function () { document.getElementById("impt").hidden = false; document.getElementById("impgo").hidden = false; };
  document.getElementById("impgo").onclick = function () { try { var d = JSON.parse(decodeURIComponent(escape(atob(document.getElementById("impt").value.trim())))); var g = S.guncel; S = load(); for (var k in d) S[k] = d[k]; S.guncel = g; save(); toast("Yedek yüklendi ✓"); route(); } catch (e) { toast("Geçersiz yedek kodu"); } };
  var armed = false;
  document.getElementById("rst").onclick = function () { if (!armed) { armed = true; this.textContent = "Emin misin? Tekrar dokun"; return; } var g = S.guncel, th = S.theme; localStorage.removeItem(KEY); S = load(); S.guncel = g; S.theme = th; save(); toast("Sıfırlandı"); location.hash = "#/"; };
}

// ---------- başlat ----------
if (!S.guncel) loadGuncel(false).then(function (d) { S.guncel = d; S.seenSurum = d.surum; save(); }).catch(function () {});
route();
if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); }); }
window.addEventListener("online", function () { if (/araclar/.test(location.hash)) vTools(); });
window.addEventListener("offline", function () { if (/araclar/.test(location.hash)) vTools(); });
})();
