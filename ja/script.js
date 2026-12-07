// ==========================================
// 1. إعدادات الكافيه الأساسية
// ==========================================
const CAFE_CONFIG = {
  currency: { ar: "ج.م", en: "LE" }
};

// ==========================================
// 2. بيانات المنيو المعتمدة (مطابقة للمنيو المرفق 100%)
// ==========================================
const MENU_ITEMS = [
  // ترويقة على الماشي (TARWEEAA AL MASHI)
  {
    id: 1,
    category: "tarweea",
    featured: true,
    price: 90,
    image: "images/menu/fakhfakhina.jpg",
    name: { ar: "فخفخينا UP TOWN", en: "Fakhfakhina Up Town" },
    desc: { ar: "كوكتيل فواكه غني بطعم مميز ومنعش.", en: "Rich refreshing Up Town fruit cocktail." }
  },
  {
    id: 2,
    category: "tarweea",
    featured: false,
    price: 65,
    image: "images/menu/cocktail-bro.jpg",
    name: { ar: "كوكتيل BRO", en: "Cocktail Bro" },
    desc: { ar: "كوكتيل فواكه طازج.", en: "Fresh fruit cocktail." }
  },
  {
    id: 3,
    category: "tarweea",
    featured: false,
    price: 75,
    image: "images/menu/cocktail-bro-max.jpg",
    name: { ar: "كوكتيل BRO MAX", en: "Cocktail Bro Max" },
    desc: { ar: "كوكتيل فواكه مميز بحجم وإضافات أكثر.", en: "Special Bro Max fruit cocktail." }
  },
  {
    id: 4,
    category: "tarweea",
    featured: false,
    price: 75,
    image: "images/menu/fruit-salad.jpg",
    name: { ar: "فروت سلاط", en: "Fruit Salad" },
    desc: { ar: "تشكيلة فواكه طازجة.", en: "Fresh seasonal fruit salad." }
  },
  {
    id: 5,
    category: "tarweea",
    featured: false,
    price: 85,
    image: "images/menu/fruit-salad-icecream.jpg",
    name: { ar: "فروت سلاط أيس كريم", en: "Fruit Salad Ice Cream" },
    desc: { ar: "سلطة فواكه طازجة مع بولات أيس كريم.", en: "Fresh fruit salad topped with ice cream." }
  },
  {
    id: 6,
    category: "tarweea",
    featured: false,
    price: 50,
    image: "images/menu/ice-coffee.jpg",
    name: { ar: "أيس كوفي", en: "Ice Coffee" },
    desc: { ar: "قهوة مثلجة منعشة.", en: "Refreshing iced coffee." }
  },
  {
    id: 7,
    category: "tarweea",
    featured: false,
    price: 50,
    image: "images/menu/ice-latte.jpg",
    name: { ar: "أيس لاتيه", en: "Ice Latte" },
    desc: { ar: "إسبريسو بارد مع حليب وثلج.", en: "Chilled espresso with cold milk over ice." }
  },
  {
    id: 8,
    category: "tarweea",
    featured: true,
    price: 50,
    image: "images/menu/ice-mocha.jpg",
    name: { ar: "أيس موكا", en: "Ice Mocha" },
    desc: { ar: "قهوة باردة مع صوص شوكولاتة وكريمة.", en: "Iced coffee blended with chocolate and cream." }
  },
  {
    id: 9,
    category: "tarweea",
    featured: false,
    price: 50,
    image: "images/menu/frappe.jpg",
    name: { ar: "فرابيه", en: "Frappe" },
    desc: { ar: "مشروب قهوة مثلج بقوام كريمي.", en: "Blended iced coffee frappe." }
  },

  // ركن الشيشة (SHISHA CORNER)
  {
    id: 10,
    category: "shisha",
    featured: true,
    price: 65,
    image: "images/menu/shisha-deluxe.jpg",
    name: { ar: "شيشة فاخر", en: "Shisha Deluxe" },
    desc: { ar: "شيشة فاخر بنكهات مختارة.", en: "Deluxe shisha selection." }
  },
  {
    id: 11,
    category: "shisha",
    featured: false,
    price: 30,
    image: "images/menu/shisha-molasses.jpg",
    name: { ar: "شيشة معسل", en: "Shisha Molasses" },
    desc: { ar: "شيشة معسل كلاسيكية.", en: "Classic molasses shisha." }
  },
  {
    id: 12,
    category: "shisha",
    featured: false,
    price: 15,
    image: "images/menu/stone-molasses.jpg",
    name: { ar: "حجر معسل", en: "Stone Molasses" },
    desc: { ar: "تغيير أو إضافة حجر معسل.", en: "Extra or refill molasses stone." }
  },
  {
    id: 13,
    category: "shisha",
    featured: false,
    price: 70,
    image: "images/menu/shisha-mix.jpg",
    name: { ar: "شيشة ميكس", en: "Shisha Mix" },
    desc: { ar: "توليفة نكهات شيشة مميزة.", en: "Special mixed flavors shisha." }
  }
];

const CATEGORY_LABELS = {
  tarweea: { ar: "ترويقة على الماشي", en: "Tarweeaa Al Mashi" },
  shisha: { ar: "ركن الشيشة", en: "Shisha Corner" }
};

// ==========================================
// 3. قاموس الترجمة (عربي / إنجليزي)
// ==========================================
const TRANSLATIONS = {
  ar: {
    brandName: "كافيه وسط البلد",
    navMenu: "المنيو",
    navFeatured: "الأكثر طلبًا",
    navLocation: "الموقع والخريطة",
    navAbout: "عن الكافيه",
    navContact: "تواصل معنا",
    navMapQuick: "خرائط Google",
    heroBadge: "المنيو الرقمي • عابدين • وسط البلد",
    heroTitle: "منيو كافيه وسط البلد",
    heroDesc: "تصفح قائمتنا الكاملة بالصور والأسعار المحدّثة من ترويقة على الماشي والمشروبات الباردة وركن الشيشة، أو افتح موقعنا مباشرة على خرائط Google.",
    heroBtnMenu: "تصفح المنيو الكامل",
    heroBtnMap: "الموقع على Google Maps",
    menuTitle: "قائمة المشروبات والشيشة",
    menuSubtitle: "ابحث عن صنف أو اختر القسم لاستعراض المنتجات والأسعار",
    searchPlaceholder: "ابحث في المنيو... (مثال: فخفخينا، كوكتيل، أيس كوفي، شيشة)",
    catAll: "الكل",
    catTarweea: "ترويقة على الماشي",
    catShisha: "ركن الشيشة",
    popularBadge: "الأكثر طلبًا",
    itemsCount: "عدد الأصناف المعروضة:",
    noResults: "لا توجد أصناف مطابقة لبحثك حاليًا.",
    featuredTitle: "الأكثر طلبًا في الكافيه",
    featuredSubtitle: "اختياراتنا المفضلة لدى ضيوف كافيه وسط البلد",
    locTitle: "موقعنا على خرائط Google ومواعيد العمل",
    locSubtitle: "تفضل بزيارتنا في قلب عابدين بوسط البلد — اضغط على الخريطة لبدء الاتجاهات",
    locAddressTitle: "العنوان",
    locMapBtn: "افتح في تطبيق Google Maps",
    locCopyBtn: "نسخ العنوان",
    locCopied: "تم نسخ العنوان بنجاح ✓",
    locHoursTitle: "مواعيد العمل",
    locHoursDays: "مفتوح طوال أيام الأسبوع",
    locHoursTime: "من الساعة 7 إلى الساعة 3",
    aboutTitle: "عن كافيه وسط البلد",
    aboutText1: "في قلب عابدين بوسط البلد، نقدم لك مساحة مريحة تجمع بين أشهى الكوكتيلات والمشروبات الباردة وركن الشيشة في أجواء هادئة وإطلالة مميزة على وسط البلد.",
    aboutText2: "نرحب بكم طوال أيام الأسبوع من الساعة 7 حتى الساعة 3 بأسعار واضحة وجودة ثابتة.",
    contactTitle: "تواصل معنا",
    contactSubtitle: "يسعدنا تواصلكم لأي استفسار",
    contactWhatsApp: "تواصل عبر واتساب",
    contactCall: "اتصل بنا: 01155997719",
    footerTagline: "منيو رقمي وموقع كافيه وسط البلد في قلب عابدين.",
    footerRights: "جميع الحقوق محفوظة."
  },
  en: {
    brandName: "Wust El Balad Café",
    navMenu: "Menu",
    navFeatured: "Popular",
    navLocation: "Location & Map",
    navAbout: "About",
    navContact: "Contact",
    navMapQuick: "Google Maps",
    heroBadge: "Digital Menu • Abdeen • Downtown Cairo",
    heroTitle: "Wust El Balad Café Menu",
    heroDesc: "Browse our full illustrated menu with updated prices across cold drinks, fruit cocktails, and shisha corner, or open our location directly on Google Maps.",
    heroBtnMenu: "Browse Full Menu",
    heroBtnMap: "Open Google Maps",
    menuTitle: "Drinks & Shisha Menu",
    menuSubtitle: "Search for any item or filter by category to view photos and prices",
    searchPlaceholder: "Search menu... (e.g. Fakhfakhina, Cocktail, Ice Coffee, Shisha)",
    catAll: "All",
    catTarweea: "Tarweeaa Al Mashi",
    catShisha: "Shisha Corner",
    popularBadge: "Popular",
    itemsCount: "Showing items:",
    noResults: "No menu items match your search.",
    featuredTitle: "Most Popular Picks",
    featuredSubtitle: "Our guests' favorite selections at Wust El Balad Café",
    locTitle: "Google Maps Location & Hours",
    locSubtitle: "Visit us in the heart of Abdeen, Downtown Cairo — tap the map for directions",
    locAddressTitle: "Address",
    locMapBtn: "Open in Google Maps App",
    locCopyBtn: "Copy Address",
    locCopied: "Address copied ✓",
    locHoursTitle: "Opening Hours",
    locHoursDays: "Open All Week",
    locHoursTime: "From 7 to 3",
    aboutTitle: "About Wust El Balad Café",
    aboutText1: "Located in the heart of Abdeen, Downtown Cairo, we offer a cozy space combining refreshing cold drinks, fresh fruit cocktails, and a shisha corner with a classic downtown view.",
    aboutText2: "We welcome you every day of the week from 7 to 3 with clear prices and consistent quality.",
    contactTitle: "Contact Us",
    contactSubtitle: "Reach out for any inquiries",
    contactWhatsApp: "Chat on WhatsApp",
    contactCall: "Call Us: 01155997719",
    footerTagline: "Digital Menu & Location of Wust El Balad Café in Abdeen.",
    footerRights: "All rights reserved."
  }
};

// ==========================================
// 4. حالة التطبيق والعناصر
// ==========================================
let currentLang = "ar";
let currentCategory = "all";
let searchQuery = "";

const featuredGrid = document.getElementById("featuredGrid");
const menuGrid = document.getElementById("menuGrid");
const menuStatus = document.getElementById("menuStatus");
const menuSearch = document.getElementById("menuSearch");
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const backToTop = document.getElementById("backToTop");
const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");
const copyAddressBtn = document.getElementById("copyAddressBtn");
const copyStatus = document.getElementById("copyStatus");

// ==========================================
// 5. عرض المنتجات (المنيو + الأكثر طلبًا)
// ==========================================
function createProductCard(item) {
  const card = document.createElement("article");
  card.className = "product-card";
  const catName = CATEGORY_LABELS[item.category][currentLang];
  const popularTag = item.featured
    ? `<span class="product-popular-badge">${TRANSLATIONS[currentLang].popularBadge}</span>`
    : "";

  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${item.image}" alt="${item.name[currentLang]}" class="product-img" loading="lazy" />
      <span class="product-cat-badge">${catName}</span>
      ${popularTag}
    </div>
    <div class="product-body">
      <div class="product-top">
        <h3 class="product-name">${item.name[currentLang]}</h3>
        <span class="product-price">${item.price} ${CAFE_CONFIG.currency[currentLang]}</span>
      </div>
      <p class="product-desc">${item.desc[currentLang]}</p>
    </div>
  `;

  card.addEventListener("click", () => openProductModal(item));
  return card;
}

function renderProducts() {
  featuredGrid.innerHTML = "";
  MENU_ITEMS.filter(item => item.featured).forEach(item => {
    featuredGrid.appendChild(createProductCard(item));
  });

  menuGrid.innerHTML = "";
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter(item => {
    const matchesCat = currentCategory === "all" || item.category === currentCategory;
    const matchesQuery = !normalizedQuery ||
      item.name.ar.toLowerCase().includes(normalizedQuery) ||
      item.name.en.toLowerCase().includes(normalizedQuery) ||
      item.desc.ar.toLowerCase().includes(normalizedQuery) ||
      item.desc.en.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    menuStatus.textContent = TRANSLATIONS[currentLang].noResults;
  } else {
    menuStatus.textContent = `${TRANSLATIONS[currentLang].itemsCount} ${filtered.length}`;
    filtered.forEach(item => {
      menuGrid.appendChild(createProductCard(item));
    });
  }
}

// ==========================================
// 6. تبديل اللغة وضبط RTL / LTR
// ==========================================
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  langToggle.textContent = lang === "ar" ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute("placeholder", TRANSLATIONS[lang][key]);
    }
  });

  renderProducts();
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

// ==========================================
// 7. قائمة الموبايل وتصفية المنيو والبحث
// ==========================================
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.getAttribute("data-category");
    renderProducts();
  });
});

menuSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// ==========================================
// 8. النافذة المنبثقة (تفاصيل المنتج) ونسخ العنوان
// ==========================================
function openProductModal(item) {
  const catName = CATEGORY_LABELS[item.category][currentLang];
  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name[currentLang]}" style="width:100%;max-height:270px;object-fit:cover;border-radius:10px;margin-bottom:14px;" />
    <span style="display:inline-block;background:#EFE7DC;color:#2C1E18;padding:4px 12px;border-radius:999px;font-size:0.8rem;font-weight:700;margin-bottom:8px;">${catName}</span>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
      <h3 style="font-size:1.25rem;">${item.name[currentLang]}</h3>
      <span style="color:#8B5E3C;font-weight:800;font-size:1.15rem;">${item.price} ${CAFE_CONFIG.currency[currentLang]}</span>
    </div>
    <p style="color:#5C4E46;">${item.desc[currentLang]}</p>
  `;
  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

copyAddressBtn.addEventListener("click", async () => {
  const addr = document.getElementById("cafeAddressText").textContent.trim();
  try {
    await navigator.clipboard.writeText(addr);
    copyStatus.textContent = TRANSLATIONS[currentLang].locCopied;
    setTimeout(() => { copyStatus.textContent = ""; }, 3000);
  } catch (err) {
    copyStatus.textContent = addr;
  }
});

// ==========================================
// 9. زر العودة للأعلى وسنة الحقوق
// ==========================================
window.addEventListener("scroll", () => {
  if (window.scrollY > 350) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// التشغيل المبدئي
applyLanguage("ar");
