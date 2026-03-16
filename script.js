// عناصر الصفحة
const settingsBtn = document.getElementById('settingsBtn');
const menuBtn = document.getElementById('menuBtn');
const settingsPanel = document.getElementById('settingsPanel');
const dropdownMenu = document.getElementById('dropdownMenu');
const themeBtns = document.querySelectorAll('.theme-btn');
const pages = {
    home: document.getElementById('homePage'),
    testimonials: document.getElementById('testimonialsPage'),
    writings: document.getElementById('writingsPage'),
    gift: document.getElementById('giftPage'),
    author: document.getElementById('authorPage')
};
const menuItems = {
    home: document.getElementById('goToHome'),
    testimonials: document.getElementById('goToTestimonials'),
    writings: document.getElementById('goToWritings'),
    gift: document.getElementById('goToGift'),
    author: document.getElementById('goToAuthor')
};

// متغيرات
let currentPage = 'home';

// تبديل إظهار/إخفاء لوحة الإعدادات
settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsPanel.classList.toggle('hidden');
    dropdownMenu.classList.add('hidden');
});

// تبديل إظهار/إخفاء قائمة الخيارات
menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('hidden');
    settingsPanel.classList.add('hidden');
});

// إغلاق القوائم إذا نقر المستخدم خارجها
document.addEventListener('click', (e) => {
    if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
        settingsPanel.classList.add('hidden');
    }
    if (!dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        dropdownMenu.classList.add('hidden');
    }
});

// التنقل بين الصفحات عبر القائمة
menuItems.home.addEventListener('click', () => showPage('home'));
menuItems.testimonials.addEventListener('click', () => showPage('testimonials'));
menuItems.writings.addEventListener('click', () => showPage('writings'));
menuItems.gift.addEventListener('click', () => showPage('gift'));
menuItems.author.addEventListener('click', () => showPage('author'));

// دالة عرض الصفحة المطلوبة وإخفاء الباقي
function showPage(pageName) {
    Object.values(pages).forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });
    if (pages[pageName]) {
        pages[pageName].classList.remove('hidden');
        pages[pageName].classList.add('active');
        currentPage = pageName;
    }
    dropdownMenu.classList.add('hidden');
}

// العودة للصفحة الرئيسية عند النقر على اللوغو
document.querySelector('.logo').addEventListener('click', () => {
    showPage('home');
});

// ===== نظام تغيير الألوان (أكثر من 4 ألوان) =====
const themes = {
    default: {
        '--bg': '#0a0a0a',
        '--primary': '#d4af37',
        '--text': '#f0e6d2',
        '--card-bg': 'rgba(255,255,255,0.03)'
    },
    light: {
        '--bg': '#faf3e0',
        '--primary': '#7a4e2e',
        '--text': '#2c1e0f',
        '--card-bg': 'rgba(0,0,0,0.03)'
    },
    emerald: {
        '--bg': '#0f2b1d',
        '--primary': '#2e8b57',
        '--text': '#e2f0d6',
        '--card-bg': 'rgba(255,255,255,0.03)'
    },
    sapphire: {
        '--bg': '#0b1f33',
        '--primary': '#3a6ea5',
        '--text': '#d4e3f0',
        '--card-bg': 'rgba(255,255,255,0.03)'
    },
    ruby: {
        '--bg': '#2a0f0f',
        '--primary': '#b3442c',
        '--text': '#f7d9d9',
        '--card-bg': 'rgba(255,255,255,0.03)'
    },
    amethyst: {
        '--bg': '#1e1528',
        '--primary': '#9b7bb5',
        '--text': '#ebd9ff',
        '--card-bg': 'rgba(255,255,255,0.03)'
    }
};

themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const themeName = btn.getAttribute('data-theme');
        applyTheme(themeName);
        settingsPanel.classList.add('hidden');
    });
});

function applyTheme(themeName) {
    const theme = themes[themeName] || themes.default;
    const root = document.documentElement;
    for (let [key, value] of Object.entries(theme)) {
        root.style.setProperty(key, value);
    }
    document.body.style.backgroundColor = theme['--bg'];
    document.body.style.color = theme['--text'];
    updateDynamicColors(theme);
}

function updateDynamicColors(theme) {
    const primary = theme['--primary'];
    const buttons = document.querySelectorAll('.btn-glass');
    buttons.forEach(btn => {
        btn.style.color = primary;
        btn.style.borderColor = primary;
    });
}

// ===== ميزات إضافية =====
const reduceMotionCheck = document.getElementById('reduceMotion');
const showShadowsCheck = document.getElementById('showShadows');
const nightModeCheck = document.getElementById('nightMode');
const fontSizeRange = document.getElementById('fontSize');
const fontSizeSpan = document.getElementById('fontSizeValue');
const hideBackgroundsCheck = document.getElementById('hideBackgrounds');

reduceMotionCheck.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('reduce-motion');
    } else {
        document.body.classList.remove('reduce-motion');
    }
});

showShadowsCheck.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('show-shadows');
    } else {
        document.body.classList.remove('show-shadows');
    }
});

nightModeCheck.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('night-mode');
    } else {
        document.body.classList.remove('night-mode');
    }
});

fontSizeRange.addEventListener('input', (e) => {
    const size = e.target.value;
    document.body.style.fontSize = size + 'rem';
    fontSizeSpan.textContent = Math.round(size * 100) + '%';
});

hideBackgroundsCheck.addEventListener('change', (e) => {
    const floatingElements = document.querySelectorAll('.floating-elements');
    floatingElements.forEach(el => {
        if (e.target.checked) {
            el.style.opacity = '0';
        } else {
            el.style.opacity = '1';
        }
    });
});

// ===== صفحة الهدية النثرية =====
const userNameInput = document.getElementById('userName');
const generateBtn = document.getElementById('generateGift');
const giftResult = document.getElementById('giftResult');
const giftText = document.getElementById('giftText');
const downloadBtn = document.getElementById('downloadGift');

// نصوص هدايا متنوعة
const giftMessages = [
    "يا {name}، الحرف لك وحدك، والقصيدة تنتظر أن تقرأها عيناك.",
    "{name}، أكتب لك اليوم كي لا تنسى أن هناك من يفكر بك في زحام العالم.",
    "إلى {name}، الكلمات لا تكفي، لكنها كل ما أملك لأقول لك أنك مميز.",
    "{name}، في زمن السراب، كن أنت اليقين.",
    "لـ {name}، القمر اليوم يراك أجمل من كل النجوم.",
    "يا {name}، عيناك تقرآن الآن، وهذا يكفيني سعادة.",
    "{name}، أنت نجمتي التي تضيء ليلي الحالك.",
    "إليك يا {name}، خذ هذه الكلمات معك أينما ذهبت، فهي جزء مني."
];

generateBtn.addEventListener('click', () => {
    let name = userNameInput.value.trim();
    if (name === '') {
        name = 'صديقي';
    }
    const randomIndex = Math.floor(Math.random() * giftMessages.length);
    const message = giftMessages[randomIndex].replace('{name}', name);
    giftText.textContent = message;
    giftResult.classList.remove('hidden');
});

downloadBtn.addEventListener('click', () => {
    const element = document.querySelector('.gift-card');
    html2canvas(element, {
        backgroundColor: null,
        scale: 2
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'هدية-نثرية.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});

// تحسين تجربة اللمس على الجوال: إغلاق القوائم عند التمرير
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY;
    const deltaY = Math.abs(touchY - touchStartY);
    
    // إذا كان التمرير عمودي لأكثر من 20 بكسل، أغلق القوائم
    if (deltaY > 20) {
        if (!settingsPanel.classList.contains('hidden')) {
            settingsPanel.classList.add('hidden');
        }
        if (!dropdownMenu.classList.contains('hidden')) {
            dropdownMenu.classList.add('hidden');
        }
    }
}, { passive: true });

// البداية بالثيم الافتراضي
applyTheme('default');