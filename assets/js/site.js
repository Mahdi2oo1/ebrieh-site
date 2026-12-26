/* ==========================================================
   Eabrih (عبريه) — Shared Site Script
   - Central config (APK URL, version, contact channels)
   - Unified AR/EN i18n engine
   - Mobile menu, scroll-to-top, fade-in observer
   - Interactive route preview switcher (index.html)
   - Live FAQ search & expand/collapse (faq.html)
   - Static zero-tracking Suggest/Report Route Modal
   ========================================================== */

const EABRIH_CONFIG = {
  version: "v1.0.0",
  downloadUrl: "https://github.com/Mahdi2oo1/ebrieh-site/releases/download/v1.0.0/-v1-release.apk",
  releaseUrl: "https://github.com/Mahdi2oo1/ebrieh-site/releases/latest",
  email: "mahdi.alkarbalai01@gmail.com",
  telegramDirect: "https://t.me/fdr_0"
};

/* ---------- Shared Translations ---------- */
const SHARED_I18N = {
  ar: {
    brand_name: "عبريه",
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_faq: "الأسئلة الشائعة",
    nav_privacy: "سياسة الخصوصية",
    nav_terms: "الشروط والأحكام",
    nav_report: "أبلغ عن خط",
    menu_label: "القائمة",
    lang_aria: "تغيير اللغة",
    top_aria: "العودة للأعلى",
    follow_head: "تابعنا على",
    follow_sub: "آخر التحديثات والخطوط المضافة عبر حساباتنا الرسمية.",
    contact_intro: "هل لديك اقتراح أو لاحظت خطأً في سعر أو مسار أحد الخطوط؟",
    contact_report_btn: "أرسل بلاغاً سريعاً",
    footer_rights: "عبريه — جميع الحقوق محفوظة.",

    /* Modal */
    modal_title: "اقترح خطاً أو أبلغ عن تعديل",
    modal_sub: "لا نجمع أي بيانات على الموقع — سيتم تجهيز الرسالة لتفتحها مباشرة في Telegram أو البريد الإلكتروني.",
    m_type: "نوع المشاركة",
    m_type_new: "إضافة خط جديد",
    m_type_fix: "تصحيح سعر أو مسار خط",
    m_type_feedback: "اقتراح أو ملاحظة عامة",
    m_city: "المدينة",
    m_route: "اسم الخط أو نقطة البداية ← النهاية",
    m_route_ph: "مثال: كراج الموحد ← مركز المدينة",
    m_fare: "الأجرة (اختياري)",
    m_fare_ph: "مثال: 500 دينار",
    m_vehicle: "نوع المركبة (اختياري)",
    m_vehicle_any: "غير محدد",
    m_vehicle_public: "نقل حكومي",
    m_vehicle_private: "نقل خاص",
    m_details: "تفاصيل إضافية / أبرز المحطات",
    m_details_ph: "اذكر أهم النقاط التي يمر بها الخط أو التعديل المطلوب...",
    m_btn_tg: "إرسال عبر Telegram",
    m_btn_mail: "إرسال عبر البريد",
    m_btn_copy: "نسخ الرسالة",
    m_note: "الرسالة لا تُرسل تلقائياً؛ يمكنك مراجعتها قبل الإرسال.",
    toast_copied: "تم نسخ الرسالة بنجاح",
    toast_empty: "يرجى كتابة اسم الخط أو التفاصيل أولاً",
    msg_header: "مشاركة لمشروع عبريه",
    msg_type: "النوع",
    msg_city: "المدينة",
    msg_route: "الخط",
    msg_fare: "الأجرة",
    msg_vehicle: "المركبة",
    msg_details: "التفاصيل",
    city_karbala: "كربلاء المقدسة",
    city_baghdad: "بغداد",
    city_najaf: "النجف الأشرف",
    city_babylon: "بابل",
    city_basra: "البصرة",
    city_other: "مدينة أخرى"
  },
  en: {
    brand_name: "Eabrih",
    nav_home: "Home",
    nav_about: "About",
    nav_faq: "FAQ",
    nav_privacy: "Privacy Policy",
    nav_terms: "Terms",
    nav_report: "Report Route",
    menu_label: "Menu",
    lang_aria: "Switch language",
    top_aria: "Back to top",
    follow_head: "Follow us",
    follow_sub: "Latest updates and newly added routes across our channels.",
    contact_intro: "Have a suggestion or spotted an outdated fare or route?",
    contact_report_btn: "Send a quick report",
    footer_rights: "Eabrih — All rights reserved.",

    /* Modal */
    modal_title: "Suggest a route or report a fix",
    modal_sub: "We collect zero data on this site — your details prepare a message to send via Telegram or email.",
    m_type: "Submission type",
    m_type_new: "Add a new route",
    m_type_fix: "Correct fare or stops",
    m_type_feedback: "General suggestion",
    m_city: "City",
    m_route: "Route name or Start → End",
    m_route_ph: "e.g., Main Garage → City Center",
    m_fare: "Fare (optional)",
    m_fare_ph: "e.g., 500 IQD",
    m_vehicle: "Vehicle type (optional)",
    m_vehicle_any: "Not specified",
    m_vehicle_public: "Public transport",
    m_vehicle_private: "Private transport",
    m_details: "Extra details / Key stops",
    m_details_ph: "List key landmarks, stops, or the correction needed...",
    m_btn_tg: "Send on Telegram",
    m_btn_mail: "Send via Email",
    m_btn_copy: "Copy message",
    m_note: "Nothing is sent automatically — you can review before sending.",
    toast_copied: "Message copied to clipboard",
    toast_empty: "Please enter a route name or details first",
    msg_header: "Eabrih Route Submission",
    msg_type: "Type",
    msg_city: "City",
    msg_route: "Route",
    msg_fare: "Fare",
    msg_vehicle: "Vehicle",
    msg_details: "Details",
    city_karbala: "Karbala",
    city_baghdad: "Baghdad",
    city_najaf: "Najaf",
    city_babylon: "Babylon",
    city_basra: "Basra",
    city_other: "Other city"
  }
};

function mergeI18n(lang) {
  const pageDict = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
  return Object.assign({}, SHARED_I18N[lang] || {}, pageDict);
}

function getLang() {
  const saved = localStorage.getItem("lang");
  if (saved === "ar" || saved === "en") return saved;
  return "ar";
}

function applyLanguage(lang) {
  const pageRoot = document.getElementById("pageRoot");
  const langLabel = document.getElementById("langLabel");
  const dict = mergeI18n(lang);

  if (pageRoot) pageRoot.classList.remove("show");

  setTimeout(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    if (dict.page_title) document.title = dict.page_title;

    const metaDesc = document.getElementById("metaDesc");
    if (metaDesc && dict.page_desc) metaDesc.setAttribute("content", dict.page_desc);

    const ogTitle = document.getElementById("ogTitle");
    if (ogTitle && (dict.og_title || dict.page_title)) {
      ogTitle.setAttribute("content", dict.og_title || dict.page_title);
    }

    const ogDesc = document.getElementById("ogDesc");
    if (ogDesc && (dict.og_desc || dict.page_desc)) {
      ogDesc.setAttribute("content", dict.og_desc || dict.page_desc);
    }

    if (langLabel) langLabel.textContent = lang === "ar" ? "EN" : "AR";

    if (typeof window.onEabrihLangChange === "function") {
      window.onEabrihLangChange(lang, dict);
    }

    if (pageRoot) pageRoot.classList.add("show");
  }, 60);
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(text) {
  let toast = document.getElementById("siteToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Report / Suggest Route Modal ---------- */
function injectReportModal() {
  if (document.getElementById("reportModal")) return;

  const html = `
  <div class="modal-backdrop" id="reportModal" role="dialog" aria-modal="true" aria-labelledby="reportModalTitle">
    <div class="modal-dialog">
      <div class="modal-head">
        <div>
          <h2 id="reportModalTitle" data-i18n="modal_title">اقترح خطاً أو أبلغ عن تعديل</h2>
          <p data-i18n="modal_sub">لا نجمع أي بيانات على الموقع — سيتم تجهيز الرسالة لتفتحها مباشرة في Telegram أو البريد الإلكتروني.</p>
        </div>
        <button type="button" class="modal-close" id="closeReportModal" aria-label="Close">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <form id="reportForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="rType" data-i18n="m_type">نوع المشاركة</label>
            <select id="rType">
              <option value="new" data-i18n="m_type_new">إضافة خط جديد</option>
              <option value="fix" data-i18n="m_type_fix">تصحيح سعر أو مسار خط</option>
              <option value="feedback" data-i18n="m_type_feedback">اقتراح أو ملاحظة عامة</option>
            </select>
          </div>

          <div class="form-field">
            <label for="rCity" data-i18n="m_city">المدينة</label>
            <select id="rCity">
              <option value="karbala" data-i18n="city_karbala">كربلاء المقدسة</option>
              <option value="baghdad" data-i18n="city_baghdad">بغداد</option>
              <option value="najaf" data-i18n="city_najaf">النجف الأشرف</option>
              <option value="babylon" data-i18n="city_babylon">بابل</option>
              <option value="basra" data-i18n="city_basra">البصرة</option>
              <option value="other" data-i18n="city_other">مدينة أخرى</option>
            </select>
          </div>

          <div class="form-field full">
            <label for="rRoute" data-i18n="m_route">اسم الخط أو نقطة البداية ← النهاية</label>
            <input type="text" id="rRoute" data-i18n-placeholder="m_route_ph" placeholder="مثال: كراج الموحد ← مركز المدينة" />
          </div>

          <div class="form-field">
            <label for="rFare" data-i18n="m_fare">الأجرة (اختياري)</label>
            <input type="text" id="rFare" data-i18n-placeholder="m_fare_ph" placeholder="مثال: 500 دينار" />
          </div>

          <div class="form-field">
            <label for="rVehicle" data-i18n="m_vehicle">نوع المركبة (اختياري)</label>
            <select id="rVehicle">
              <option value="any" data-i18n="m_vehicle_any">غير محدد</option>
              <option value="public" data-i18n="m_vehicle_public">نقل حكومي</option>
              <option value="private" data-i18n="m_vehicle_private">نقل خاص</option>
            </select>
          </div>

          <div class="form-field full">
            <label for="rDetails" data-i18n="m_details">تفاصيل إضافية / أبرز المحطات</label>
            <textarea id="rDetails" data-i18n-placeholder="m_details_ph" placeholder="اذكر أهم النقاط التي يمر بها الخط أو التعديل المطلوب..."></textarea>
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-dark" id="sendTelegramBtn">
            <i class="fa-brands fa-telegram"></i>
            <span data-i18n="m_btn_tg">إرسال عبر Telegram</span>
          </button>
          <button type="button" class="btn btn-secondary" id="sendEmailBtn">
            <i class="fa-solid fa-envelope"></i>
            <span data-i18n="m_btn_mail">إرسال عبر البريد</span>
          </button>
          <button type="button" class="btn btn-secondary" id="copyReportBtn">
            <i class="fa-regular fa-copy"></i>
            <span data-i18n="m_btn_copy">نسخ الرسالة</span>
          </button>
        </div>

        <p class="form-note" data-i18n="m_note">الرسالة لا تُرسل تلقائياً؛ يمكنك مراجعتها قبل الإرسال.</p>
      </form>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", html);

  const modal = document.getElementById("reportModal");
  const closeBtn = document.getElementById("closeReportModal");

  function openModal(cityKey) {
    if (cityKey) {
      const citySelect = document.getElementById("rCity");
      if (citySelect) citySelect.value = cityKey;
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    const firstInput = document.getElementById("rRoute");
    if (firstInput) setTimeout(() => firstInput.focus(), 80);
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-report]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const city = btn.getAttribute("data-city") || "";
      const navWrap = document.getElementById("navWrap");
      if (navWrap) navWrap.classList.remove("open");
      openModal(city);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  function buildMessage() {
    const lang = getLang();
    const dict = mergeI18n(lang);
    const typeEl = document.getElementById("rType");
    const cityEl = document.getElementById("rCity");
    const vehicleEl = document.getElementById("rVehicle");
    const route = document.getElementById("rRoute").value.trim();
    const fare = document.getElementById("rFare").value.trim();
    const details = document.getElementById("rDetails").value.trim();

    if (!route && !details) {
      showToast(dict.toast_empty);
      return null;
    }

    const lines = [
      `${dict.msg_header}:`,
      `${dict.msg_type}: ${typeEl.options[typeEl.selectedIndex].text}`,
      `${dict.msg_city}: ${cityEl.options[cityEl.selectedIndex].text}`
    ];
    if (route) lines.push(`${dict.msg_route}: ${route}`);
    if (fare) lines.push(`${dict.msg_fare}: ${fare}`);
    if (vehicleEl.value !== "any") {
      lines.push(`${dict.msg_vehicle}: ${vehicleEl.options[vehicleEl.selectedIndex].text}`);
    }
    if (details) lines.push(`${dict.msg_details}: ${details}`);
    return { text: lines.join("\n"), subject: `${dict.msg_header} — ${cityEl.options[cityEl.selectedIndex].text}` };
  }

  document.getElementById("sendTelegramBtn").addEventListener("click", () => {
    const msg = buildMessage();
    if (!msg) return;
    window.open(`${EABRIH_CONFIG.telegramDirect}?text=${encodeURIComponent(msg.text)}`, "_blank", "noopener");
  });

  document.getElementById("sendEmailBtn").addEventListener("click", () => {
    const msg = buildMessage();
    if (!msg) return;
    window.location.href = `mailto:${EABRIH_CONFIG.email}?subject=${encodeURIComponent(msg.subject)}&body=${encodeURIComponent(msg.text)}`;
  });

  document.getElementById("copyReportBtn").addEventListener("click", async () => {
    const msg = buildMessage();
    if (!msg) return;
    const dict = mergeI18n(getLang());
    try {
      await navigator.clipboard.writeText(msg.text);
      showToast(dict.toast_copied);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = msg.text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(dict.toast_copied);
    }
  });
}

/* ---------- Initialize Site ---------- */
document.addEventListener("DOMContentLoaded", () => {
  /* Download buttons & version labels */
  document.querySelectorAll("[data-download-link]").forEach((a) => {
    a.setAttribute("href", EABRIH_CONFIG.downloadUrl);
  });
  document.querySelectorAll("[data-app-version]").forEach((el) => {
    el.textContent = EABRIH_CONFIG.version;
  });

  /* Current year */
  document.querySelectorAll("#year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* Active navigation item */
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === current) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* Mobile menu toggle */
  const menuBtn = document.getElementById("menuBtn");
  const navWrap = document.getElementById("navWrap");
  if (menuBtn && navWrap) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navWrap.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }

  /* Scroll to top */
  const topBtn = document.getElementById("topBtn");
  if (topBtn) {
    const toggleTop = () => {
      topBtn.style.display = window.scrollY > 280 ? "inline-flex" : "none";
    };
    window.addEventListener("scroll", toggleTop, { passive: true });
    toggleTop();
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll reveal */
  const faders = document.querySelectorAll(".fade");
  if ("IntersectionObserver" in window && faders.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    faders.forEach((el) => io.observe(el));
  } else {
    faders.forEach((el) => el.classList.add("show"));
  }

  /* Inject report modal */
  injectReportModal();

  /* Language toggle */
  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = getLang() === "ar" ? "en" : "ar";
      applyLanguage(next);
    });
  }

  /* Apply initial language */
  applyLanguage(getLang());
});
