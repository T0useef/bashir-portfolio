// ===== Translation System =====
const translations = {
    ar: {
        // Navbar
        nav_logo: "بشير أحمد",
        nav_home: "الرئيسية",
        nav_about: "عنّي",
        nav_routes: "الرحلات",
        nav_contact: "اتصل بي",
        nav_documents: "الوثائق",

        // Hero
        hero_badge: "سائق محترف",
        hero_title: "بشير أحمد",
        hero_subtitle: "سائق شاحنات ذو خبرة ومرخّص",
        hero_description: "سائق شاحنات محترف ذو خبرة واسعة في النقل البري لمسافات طويلة عبر الإمارات والسعودية ومنطقة الشرق الأوسط. ملتزم بالسلامة والالتزام بالمواعيد وتوصيل البضائع بأمان.",
        hero_btn_contact: "اتصل بي",
        hero_btn_docs: "وثائقي",

        // About
        about_tag: "عنّي",
        about_title: "سائق شاحنات محترف",
        about_subtitle: "موثوق، ذو خبرة، وملتزم بالسلامة",
        about_card1_title: "خبير الرحلات الطويلة",
        about_card1_text: "خبرة واسعة في النقل البري لمسافات طويلة وتوصيل البضائع عبر منطقة الشرق الأوسط.",
        about_card2_title: "السلامة أولاً",
        about_card2_text: "ملتزم بأعلى معايير السلامة. سجل قيادة نظيف مع التركيز على التعامل الآمن مع البضائع.",
        about_card3_title: "دائماً في الموعد",
        about_card3_text: "جدول تسليم منتظم وموثوق. تصل بضائعك إلى وجهتها في الوقت المحدد.",
        about_card4_title: "متعدد المناطق",
        about_card4_text: "مرخّص وذو خبرة في القيادة عبر الإمارات والسعودية والأردن وباكستان.",

        // Trips
        trips_tag: "رحلاتي",
        trips_title: "الطرق التي تم تغطيتها",
        trips_subtitle: "توصيل البضائع عبر الشرق الأوسط — مع حمولات العودة",
        legend_outbound: "ذهاب (الإمارات ← الوجهة)",
        legend_return: "حمولة العودة (الوجهة ← الإمارات)",

        // Map labels
        map_uae: "الإمارات",
        map_home_base: "القاعدة الرئيسية",
        map_saudi: "السعودية",
        map_jordan: "الأردن",
        map_syria: "سوريا",
        map_kuwait: "الكويت",
        map_oman: "عُمان",

        // Contact
        contact_tag: "تواصل معي",
        contact_title: "اتصل بي",
        contact_subtitle: "متاح عبر عدة دول",
        contact_uae: "الإمارات",
        contact_uae_full: "الإمارات العربية المتحدة",
        contact_ksa: "السعودية",
        contact_ksa_full: "المملكة العربية السعودية",
        contact_jordan: "الأردن",
        contact_jordan_full: "المملكة الأردنية الهاشمية",

        // Documents
        docs_tag: "التحقق",
        docs_title: "وثائقي",
        docs_subtitle: "جميع الوثائق الرسمية للتحقق",
        doc_driving_license: "رخصة القيادة",
        doc_emirates_id: "الهوية الإماراتية",
        doc_vehicle_license: "رخصة المركبة",
        doc_iqama: "الإقامة",
        doc_passport: "جواز السفر",
        doc_front: "الوجه الأمامي",
        doc_back: "الوجه الخلفي",
        doc_click_view: "اضغط للعرض",

        // Footer
        footer_text: "سائق شاحنات محترف — الإمارات • السعودية • الأردن • سوريا • الكويت • عُمان",
        footer_copyright: "© 2026 بشير أحمد. جميع الحقوق محفوظة.",

        // WhatsApp
        whatsapp_tooltip: "تحدث معي"
    }
};

// Store English defaults
const englishDefaults = {};

function collectEnglishDefaults() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (!englishDefaults[key]) {
            englishDefaults[key] = el.innerHTML;
        }
    });
}

let currentLang = localStorage.getItem('portfolio-lang') || 'en';

function applyLanguage(lang) {
    const html = document.documentElement;
    const langFlag = document.getElementById('langFlag');
    const langLabel = document.getElementById('langLabel');

    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        document.title = 'بشير أحمد - سائق شاحنات محترف';

        // Apply Arabic translations
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations.ar[key]) {
                el.innerHTML = translations.ar[key];
            }
        });

        // Update toggle to show "English" option
        langFlag.textContent = '🇬🇧';
        langLabel.textContent = 'English';

    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        document.title = 'Bashir Ahmad - Professional Truck Driver';

        // Restore English defaults
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (englishDefaults[key]) {
                el.innerHTML = englishDefaults[key];
            }
        });

        // Update toggle to show "عربي" option
        langFlag.textContent = '🇸🇦';
        langLabel.textContent = 'عربي';
    }

    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
}

// Initialize language system
document.addEventListener('DOMContentLoaded', () => {
    collectEnglishDefaults();
    if (currentLang === 'ar') {
        applyLanguage('ar');
    }
});

// Toggle handler
document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu Toggle =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(element) {
    const img = element.querySelector('img');
    if (img && img.src) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
        lightboxImg.src = '';
    }, 300);
}

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
        closeLightbox();
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// ===== Scroll Reveal Animation =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.doc-group, .about-card, .contact-card, .route-card');

    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('reveal', 'visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// ===== Animated Counter for Stats =====
let countersStarted = false;

function animateCounters() {
    if (countersStarted) return;

    const statsSection = document.querySelector('.trips-stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        countersStarted = true;
        const counters = document.querySelectorAll('.trips-stat-number[data-count]');

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                counter.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }
}

window.addEventListener('scroll', animateCounters);
window.addEventListener('DOMContentLoaded', animateCounters);

// ===== Smooth Scroll for Safari =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
