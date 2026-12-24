/* ============================================================
   라인,결 LINE.GYEOL — 동작 스크립트
   1) 6개 언어 전환 (브라우저 언어 감지 / ?lang= / localStorage)
   2) 모바일 메뉴 · 갤러리 확대 · 스크롤 등장
   3) 예약 문구 자동 생성 & 복사
   ============================================================ */
(function () {
  "use strict";

  var DICT = window.SITE_I18N || {};
  var LANGS = ["ko", "en", "zh-CN", "ja", "zh-TW", "vi"];
  var LANG_KEY = "linegyeol.lang";
  var current = "ko";

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) {
    var d = DICT[current] || DICT.ko || {};
    return d[key] != null ? d[key] : ((DICT.ko || {})[key] != null ? DICT.ko[key] : key);
  }

  /* ---------- language detection ---------- */
  function normalize(tag) {
    if (!tag) return null;
    var s = String(tag).toLowerCase();
    if (s.indexOf("ko") === 0) return "ko";
    if (s.indexOf("ja") === 0) return "ja";
    if (s.indexOf("vi") === 0) return "vi";
    if (s.indexOf("zh") === 0) {
      if (/hant|tw|hk|mo/.test(s)) return "zh-TW";
      return "zh-CN";
    }
    if (s.indexOf("en") === 0) return "en";
    return null;
  }

  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    var n = normalize(fromUrl);
    if (n) return n;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var m = normalize(list[i]);
      if (m) return m;
    }
    return "ko";
  }

  /* ---------- apply language ---------- */
  function applyLang(lang, opts) {
    opts = opts || {};
    if (LANGS.indexOf(lang) === -1) lang = "ko";
    current = lang;

    document.documentElement.lang = lang;

    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    $$(".g-zoom").forEach(function (b) { b.setAttribute("aria-label", t("a11y.zoom")); });
    var lbClose = $("#lbClose");
    if (lbClose) lbClose.setAttribute("aria-label", t("a11y.close"));

    document.title = t("meta.title");
    var md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    var mkw = $('meta[name="keywords"]');
    if (mkw && t("meta.keywords")) mkw.setAttribute("content", t("meta.keywords"));
    var ogt = $('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", t("meta.title"));
    var ogd = $('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", t("meta.desc"));
    var twt = $('meta[name="twitter:title"]');
    if (twt) twt.setAttribute("content", t("meta.title"));
    var twd = $('meta[name="twitter:description"]');
    if (twd) twd.setAttribute("content", t("meta.desc"));

    $$(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      if (on) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

    if (opts.updateUrl !== false) {
      try {
        var url = new URL(location.href);
        if (lang === "ko") url.searchParams.delete("lang");
        else url.searchParams.set("lang", lang);
        history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
      } catch (e) {}
    }

    buildMessage();
  }

  /* ---------- nav ---------- */
  var nav = $("#siteNav");
  var navToggle = $("#navToggle");
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
  }

  /* ---------- header shadow ---------- */
  var header = $(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbClose = $("#lbClose");
  function openLb(src, alt) {
    if (!lb) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }
  function closeLb() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
  }
  $$(".g-zoom").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = $("img", btn);
      openLb(btn.getAttribute("data-full"), img ? img.getAttribute("alt") : "");
    });
  });
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLb();
    });
  }
  if (lbClose) lbClose.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeLb(); closeNav(); }
  });

  /* ---------- scroll reveal ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = $$(".section-head, .card, .steps li, .channel, .helper, .g-lead, .g-item, .info > div, .open-strip, .price-cards, .price-extra, .portrait, .seal-img, .pull");
    targets.forEach(function (el) {
      el.classList.add("reveal");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
        var i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i * 70, 350) + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     간단 예약 문의 — 문의 문구 자동 생성 & 복사 / 카톡·인스타 열기
     ============================================================ */
  var SVC = {
    brows:    { ko: "초자연눈썹 (14P 머신 헤어스트록 · 남·여·시니어)", en: "Natural hairstroke brows (14-pin machine · women, men & seniors)" },
    eyeliner: { ko: "아이라인",                               en: "Eyeliner" },
    hairline: { ko: "얼굴형 맞춤 헤어라인",                   en: "Custom hairline" },
    residue:  { ko: "눈썹·아이라인 잔흔제거 (1회)",            en: "Eyebrow & eyeliner pigment residue removal (1 session)" },
    residue3: { ko: "눈썹·아이라인 잔흔제거 3회 패키지",        en: "Eyebrow & eyeliner pigment residue removal — 3-session package" },
    residue5: { ko: "눈썹·아이라인 잔흔제거 5회 패키지",        en: "Eyebrow & eyeliner pigment residue removal — 5-session package" },
    retouch:  { ko: "리터치",                                  en: "Touch-up" },
    consult:  { ko: "상담 후 결정",                            en: "Consultation first, then decide" }
  };

  var elName = $("#bkName"), elPhone = $("#bkPhone"), elSvc = $("#bkService"),
      elDate = $("#bkDate"), elTime = $("#bkTime"),
      kakaoGo = $("#kakaoGo"), instaGo = $("#instaGo"),
      copyBtn = $("#copyBtn"), status = $("#copyStatus");
  var currentMsg = "";

  /* 시간 옵션 11:00 ~ 20:00 (영업시간 11:00~21:00) */
  if (elTime && elTime.options.length <= 1) {
    for (var h = 11; h <= 20; h++) {
      var o = document.createElement("option");
      var hh = (h < 10 ? "0" : "") + h;
      o.value = hh + ":00";
      o.textContent = hh + ":00";
      elTime.appendChild(o);
    }
  }

  function fmtDateKo(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    try {
      var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
      var wd = new Intl.DateTimeFormat("ko-KR", { weekday: "short" }).format(d);
      return y + "년 " + m + "월 " + day + "일 (" + wd + ")";
    } catch (e) { return iso; }
  }
  function fmtDateEn(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    try {
      var date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
      var wd = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(d);
      return date + " (" + wd + ")";
    } catch (e) { return iso; }
  }

  function buildMessage() {
    var name = (elName && elName.value || "").trim();
    var phone = (elPhone && elPhone.value || "").trim();
    var dateIso = elDate && elDate.value;
    var timeVal = elTime && elTime.value;
    var svcKey = (elSvc && elSvc.value) || "brows";

    var koDate = fmtDateKo(dateIso) || "";
    var enDate = fmtDateEn(dateIso) || "";
    var koTime = timeVal || t("helper.anytime");
    var enTime = timeVal || "any time";

    var ko = ["안녕하세요, 라인,결 예약 문의드립니다."];
    if (name) ko.push("· 성함: " + name);
    ko.push("· 희망 시술: " + (SVC[svcKey] ? SVC[svcKey].ko : svcKey));
    if (koDate) ko.push("· 희망 날짜: " + koDate);
    ko.push("· 희망 시간: " + koTime);
    if (phone) ko.push("· 연락처: " + phone);
    ko.push("");
    ko.push("가능한 시간이 있으면 알려주세요. 감사합니다.");

    var en = ["Hello, I would like to book at LINE.GYEOL."];
    if (name) en.push("· Name: " + name);
    en.push("· Treatment: " + (SVC[svcKey] ? SVC[svcKey].en : svcKey));
    if (enDate) en.push("· Preferred date: " + enDate);
    en.push("· Preferred time: " + enTime);
    if (phone) en.push("· Contact: " + phone);
    en.push("");
    en.push("Please let me know what times are available. Thank you.");

    currentMsg = ko.join("\n") + "\n\n" + en.join("\n");
  }

  [elName, elPhone, elSvc, elDate, elTime].forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", buildMessage);
    el.addEventListener("change", buildMessage);
  });

  function setStatus(msg) {
    if (!status) return;
    status.textContent = msg;
    window.clearTimeout(setStatus._t);
    setStatus._t = window.setTimeout(function () { status.textContent = ""; }, 5200);
  }

  /* 동기 복사 — 클립보드 API가 막힌 환경이나 새 탭을 여는 클릭에서도 안전 */
  function copyTextSync(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) { return false; }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (copyTextSync(text)) return;
        throw new Error("copy failed");
      });
    }
    return new Promise(function (resolve, reject) {
      copyTextSync(text) ? resolve() : reject(new Error("copy failed"));
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      copyText(currentMsg).then(function () {
        setStatus(t("helper.copied"));
      }).catch(function () {
        setStatus(t("helper.copyFail"));
      });
    });
  }

  if (kakaoGo) {
    kakaoGo.addEventListener("click", function () {
      if (copyTextSync(currentMsg)) setStatus(t("helper.copiedKakao"));
      else setStatus(t("helper.openKakao"));
    });
  }
  if (instaGo) {
    instaGo.addEventListener("click", function () {
      if (copyTextSync(currentMsg)) setStatus(t("helper.copiedInsta"));
      else setStatus(t("helper.openInsta"));
    });
  }

  /* 주소 복사 */
  var copyAddr = $("#copyAddr");
  if (copyAddr) {
    copyAddr.addEventListener("click", function () {
      var addr = t("loc.addrKo") + "\n" + t("loc.addrEn");
      copyText(addr).then(function () {
        setStatus(t("loc.copied"));
        copyAddr.textContent = t("loc.copied");
        window.setTimeout(function () { copyAddr.textContent = t("loc.copyAddr"); }, 2600);
      }).catch(function () {
        setStatus(t("helper.copyFail"));
      });
    });
  }

  /* ---------- language buttons ---------- */
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-lang"));
    });
  });

  /* ---------- start ---------- */
  applyLang(initialLang());
  buildMessage();
})();
