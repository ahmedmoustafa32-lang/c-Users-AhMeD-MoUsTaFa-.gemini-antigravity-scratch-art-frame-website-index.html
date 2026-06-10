// Translations Dictionary
const translations = {
    ar: {
        // Meta & Site Title
        "site-title": "آرت فريم | إطار الإبداع والتوثيق الاحترافي",
        "logo-sub": "آرت فريم",

        // Navbar Links
        "nav-home": "الرئيسية",
        "nav-services": "الخدمات",
        "nav-academy": "برنامج رسمة وحكاية",
        "nav-games": "الترفيه والألعاب",
        "nav-gallery": "معرض الأعمال",
        "nav-booking": "احجز الآن",
        "btn-book": "احجز الآن",

        // Hero Section
        "hero-tag": "أهلاً بكم في آرت فريم",
        "hero-title": "نؤطر إبداعك، ونوثق لحظاتك المميزة بأعلى احترافية",
        "hero-desc": "شركة ذات مسؤولية محدودة مسجلة بهيئة الاستثمار تهدف إلى نشر ثقافة الفن وإنتاج أعمال فنية لتعزيز التواصل والمشاركة والتفكير النقدي لدى النشء والشباب، وتوثيق الفعاليات والمؤتمرات وتغطية الأفراح والمناسبات.",
        "hero-btn-services": "استكشف خدماتنا",
        "hero-btn-booking": "سجل في الأنشطة",

        // Services Section
        "services-tag": "خدمات الاحتراف",
        "services-title": "التصوير والتوثيق والإنتاج الفني",
        "services-desc": "نوفر تغطية بصرية شاملة للمؤسسات والجمعيات والأفراد بأحدث كاميرات السينما وعدسات التصوير.",
        
        "service-conf-title": "تصوير المؤتمرات وتوثيق الجمعيات",
        "service-conf-desc": "تغطية شاملة للمؤتمرات، ورش العمل، المبادرات والفعاليات الرسمية للجمعيات الأهلية والخيرية والمؤسسات. إنتاج تقارير مرئية وتوثيقية باحترافية تامة تناسب وسائل الإعلام والتقارير السنوية.",
        "service-conf-f1": "تغطية فوتوغرافية وفيديو بدقة 4K",
        "service-conf-f2": "إنتاج أفلام وثائقية وتلخيصية للفعالية",
        "service-conf-f3": "البث المباشر (Live Streaming) للمنصات",
        
        "service-wed-title": "تصوير الأفراح والمناسبات الخاصة",
        "service-wed-desc": "تخليد أجمل لحظات العمر بلمسة سينمائية وفنية. نصنع من تفاصيل زفافك قصة بصرية تروى مدى الحياة بأحدث تقنيات الإضاءة والتصوير والديكورات الفنية المبتكرة.",
        "service-wed-f1": "تصوير سينمائي للزفاف (Cinematography)",
        "service-wed-f2": "جلسات تصوير خارجية (Outdoor Sessions)",
        "service-wed-f3": "تصميم ألبومات صور رقمية وورقية فاخرة",
        "service-link-text": "طلب الخدمة ←",

        // Academy Section
        "academy-tag": "برنامج رسمة وحكاية",
        "academy-title": "ورش عمل رسمة وحكاية",
        "academy-desc": "برامج وأنشطة مميزة مصممة لتنمية مهارات الأطفال، الشباب، والكبار على أيدي أمهر المدربين المتخصصين لتعزيز التفكير النقدي والإبداع.",
        
        "badge-art": "رسم وفنون",
        "badge-music": "موسيقى",
        "badge-photo": "تصوير",
        "badge-editing": "مونتاج",
        
        "acad-draw-title": "تعليم الرسم والفنون التشكيلية",
        "acad-draw-desc": "تعلم أساسيات الرسم بالرصاص، الفحم، الألوان الزيتية والمائية. نساعدك على استكشاف إبداعك وصقل موهبتك الفنية.",
        
        "acad-music-title": "تعليم الموسيقى والعزف",
        "acad-music-desc": "دروس تفاعلية لتعلم العزف على البيانو، الجيتار، الكمان والعود، إلى جانب تدريبات الصوت والفوكاليز وتطوير الأذن الموسيقية.",
        
        "acad-photo-title": "التصوير الفوتوغرافي وصناعة الصورة",
        "acad-photo-desc": "ورش تفصيلية لتعلم كيفية استخدام الكاميرات الاحترافية والهواتف الذكية، ضبط الإضاءة، توزيع العناصر وتصوير البورتريه والشارع.",
        
        "acad-edit-title": "المونتاج وصناعة المحتوى المرئي",
        "acad-edit-desc": "تعلم مهارات المونتاج باستخدام أشهر البرامج الاحترافية، دمج الأصوات، المؤثرات البصرية وتعديل الألوان لإنتاج فيديوهات جذابة.",
        
        "acad-group-label": "الفئات:",
        "group-kids": "أطفال",
        "group-youth": "شباب",
        "group-adults": "كبار",

        // Games Section
        "games-tag": "عالم المرح والألعاب",
        "games-title": "أنشطة وألعاب ترفيهية للأطفال والكبار",
        "games-desc": "نوفر مساحة ترفيهية متكاملة مليئة بالأنشطة العقلية والبدنية والإلكترونية لجميع الفئات العمرية لقضاء وقت ممتع وبناء العلاقات وتنمية التفكير.",
        "game-kids-title": "ألعاب وأنشطة الأطفال",
        "game-kids-desc": "ألعاب تنمية المهارات، بازل وأحاجي، رسم على الوجه، ألعاب حركية تفاعلية، وأنشطة يدوية فنية آمنة.",
        "game-adults-title": "ألعاب وتحديات الشباب والكبار",
        "game-adults-desc": "بطولات الألعاب اللوحية (Board Games)، ألعاب الواقع الافتراضي (VR)، وتحديات ذهنية جماعية لبناء مهارات العمل الجماعي والذكاء.",
        "games-fun-stat": "مرح وتفاعل آمن وعائلي",

        // Gallery Section
        "gallery-tag": "معرض أعمالنا",
        "gallery-title": "نافذة على إبداعات آرت فريم",
        "gallery-desc": "شاهد لقطات من توثيق المؤتمرات، فعاليات الأفراح، وورش العمل الفنية وأنشطتنا المتنوعة.",
        "filter-all": "الكل",
        "filter-academy": "رسمة وحكاية",
        "filter-games": "الترفيه والألعاب",
        
        "cat-photo": "تصوير وتوثيق",
        "cat-academy": "رسمة وحكاية",
        "cat-games": "الترفيه والألعاب",
        
        "gallery-t1": "توثيق المؤتمر السنوي للتنمية",
        "gallery-t2": "ورشة الرسم بألوان الأكريليك للكبار",
        "gallery-t3": "لقطة سينمائية مميزة لعروسين",
        "gallery-t4": "حصة تعليم العزف على البيانو للأطفال",
        "gallery-t5": "بطولة الشطرنج والـ Board Games للأطفال",
        "gallery-t6": "ورشة مبادئ المونتاج وصناعة المحتوى",

        // Booking Section
        "book-title": "تواصل معنا واحجز موعدك الآن",
        "book-desc": "سواء كنت ترغب في توثيق مؤتمر، حجز مصور لزفافك، أو التسجيل في ورش الأكاديمية والأنشطة الترفيهية، تواصل معنا أو املأ النموذج وسيتصل بك فريقنا فوراً.",
        "contact-phone": "رقم الهاتف",
        "contact-email": "البريد الإلكتروني",
        "contact-address": "العنوان",
        "contact-address-val": "قنا، مصر (اضغط لفتح الخريطة) ↗",
        
        // Form Fields
        "form-name-label": "الاسم بالكامل",
        "form-phone-label": "رقم الهاتف",
        "form-email-label": "البريد الإلكتروني",
        "form-service-label": "الخدمة أو النشاط المطلوبة",
        "form-service-opt": "اختر الخدمة أو النشاط...",
        
        "grp-photography": "خدمات التصوير والتوثيق",
        "grp-academy": "برنامج رسمة وحكاية",
        "grp-games": "الترفيه والألعاب",
        
        "opt-conf": "تصوير مؤتمر وتوثيق جمعيات",
        "opt-wedding": "تصوير زفاف ومناسبة خاصة",
        "opt-drawing": "تعليم الرسم والفنون",
        "opt-music": "تعليم الموسيقى والعزف",
        "opt-photo-wk": "ورشة التصوير الفوتوغرافي",
        "opt-edit-wk": "ورشة المونتاج وصناعة الفيديو",
        "opt-kids-games": "ألعاب وأنشطة أطفال",
        "opt-adults-games": "تحديات وألعاب كبار وشباب",
        
        "form-age-label": "الفئة العمرية",
        "form-age-opt": "اختر الفئة...",
        "opt-kids": "أطفال (من سن 5 إلى 12)",
        "opt-youth": "شباب (من سن 13 إلى 20)",
        "opt-adults": "كبار (فوق 20 سنة)",
        "form-date-label": "التاريخ المقترح",
        "form-notes-label": "تفاصيل إضافية أو ملاحظات",
        "form-btn-submit": "إرسال الطلب الآن",
        
        // Errors
        "err-name": "يرجى إدخال اسمك بشكل صحيح.",
        "err-phone": "يرجى إدخال رقم هاتف صالح.",
        "err-email": "يرجى إدخال بريد إلكتروني صالح.",
        "err-service": "يرجى تحديد الخدمة المطلوبة.",
        "err-age": "يرجى اختيار الفئة العمرية.",
        "err-date": "يرجى اختيار تاريخ الحجز.",

        // Placeholders
        "placeholder-name": "أدخل اسمك الكامل",
        "placeholder-phone": "مثال: 01556662697",
        "placeholder-email": "example@mail.com",
        "placeholder-notes": "أدخل تفاصيل طلبك أو أسئلتك...",

        // Toast Messages
        "toast-success": "تم استلام طلبك بنجاح! سنتواصل معك قريباً.",
        
        // Footer Content
        "footer-desc": "آرت فريم | شركة ذات مسؤولية محدودة مسجلة بهيئة الاستثمار. نهدف لنشر ثقافة الفن، إنتاج أعمال فنية، وتعزيز التواصل والتفكير النقدي والمشاركة لدى النشء والشباب.",
        "footer-links-title": "روابط سريعة",
        "footer-contact-title": "مواعيد العمل وتواصلنا",
        "footer-hours-label": "ساعات العمل:",
        "footer-hours-val": "يومياً من الساعة 10:00 صباحاً وحتى 10:00 مساءً",
        "footer-copy": "&copy; 2026 آرت فريم. جميع الحقوق محفوظة."
    },
    en: {
        // Meta & Site Title
        "site-title": "Art Frame | Creative Framing & Professional Documentation",
        "logo-sub": "Art & Film",

        // Navbar Links
        "nav-home": "Home",
        "nav-services": "Services",
        "nav-academy": "Rasmat & Hikayat",
        "nav-games": "Fun & Games",
        "nav-gallery": "Our Gallery",
        "nav-booking": "Book Now",
        "btn-book": "Book Now",

        // Hero Section
        "hero-tag": "Welcome to Art Frame",
        "hero-title": "Framing your creativity, documenting your special moments",
        "hero-desc": "A limited liability company registered with the Investment Authority, aiming to spread artistic culture and produce artwork to enhance communication, participation, and critical thinking among children and youth, while providing professional event documentation and weddings coverage.",
        "hero-btn-services": "Explore Services",
        "hero-btn-booking": "Join Activities",

        // Services Section
        "services-tag": "Professional Services",
        "services-title": "Photography, Film & Production",
        "services-desc": "We provide comprehensive visual coverage for corporate organizations, non-profit associations, and individuals using state-of-the-art cinema equipment.",
        
        "service-conf-title": "Conference & Association Documentation",
        "service-conf-desc": "Comprehensive coverage of corporate events, workshops, initiatives, and official activities for non-profit and charitable associations. We produce high-quality video reports suitable for media and annual reviews.",
        "service-conf-f1": "4K Photography and Video Coverage",
        "service-conf-f2": "Documentary & Event Summary Film Production",
        "service-conf-f3": "Live Streaming on Digital Platforms",
        
        "service-wed-title": "Weddings & Special Events Photography",
        "service-wed-desc": "Immortalizing your life's best moments with a cinematic and artistic touch. We craft a visual story of your wedding details using advanced lighting, filming, and creative setups.",
        "service-wed-f1": "Cinematic Wedding Filming & Editing",
        "service-wed-f2": "Outdoor Creative Portrait Sessions",
        "service-wed-f3": "Premium Digital & Hardcover Album Designs",
        "service-link-text": "Request Service →",

        // Academy Section
        "academy-tag": "Rasmat & Hikayat Program",
        "academy-title": "Rasmat & Hikayat Workshops",
        "academy-desc": "Fun and educational programs designed to develop creative skills in children, youth, and adults, promoting critical thinking and cooperation.",
        
        "badge-art": "Art & Painting",
        "badge-music": "Music",
        "badge-photo": "Photography",
        "badge-editing": "Editing",
        
        "acad-draw-title": "Drawing & Fine Arts Lessons",
        "acad-draw-desc": "Learn drawing basics, pencil shading, charcoal, oil painting, and watercolors. Let us help you unleash and refine your artistic talent.",
        
        "acad-music-title": "Music & Instruments Training",
        "acad-music-desc": "Interactive lessons to learn piano, guitar, violin, or oud. Includes voice training, vocal exercises, and developing musical hearing.",
        
        "acad-photo-title": "Photography & Image Editing",
        "acad-photo-desc": "Detailed workshops on professional cameras and smartphones, lighting control, scene composition, portraits, and street photography.",
        
        "acad-edit-title": "Montage & Video Content Creation",
        "acad-edit-desc": "Learn editing skills on leading software, audio syncing, visual effects, and color grading to produce engaging content.",
        
        "acad-group-label": "Ages:",
        "group-kids": "Kids",
        "group-youth": "Youth",
        "group-adults": "Adults",

        // Games Section
        "games-tag": "World of Fun & Games",
        "games-title": "Interactive Activities for Kids & Adults",
        "games-desc": "We provide a fully integrated recreational zone packed with mental, physical, and digital gaming activities to build connections and sharpen minds.",
        "game-kids-title": "Kids Activities & Skill Games",
        "game-kids-desc": "Skill development games, puzzles, face painting, interactive physical activities, and safe arts & crafts workshops.",
        "game-adults-title": "Youth & Adults Challenges",
        "game-adults-desc": "Board game tournaments, Virtual Reality (VR) experience, and cooperative mental challenges designed for team building and cognitive growth.",
        "games-fun-stat": "100% safe, family-friendly fun",

        // Gallery Section
        "gallery-tag": "Our Gallery",
        "gallery-title": "Art Frame In Action",
        "gallery-desc": "Browse highlights from our conference documentation, wedding coverages, artistic classes, and recreational events.",
        "filter-all": "All Work",
        "filter-academy": "Rasmat & Hikayat",
        "filter-games": "Games & Fun",
        
        "cat-photo": "Photography & Film",
        "cat-academy": "Rasmat & Hikayat",
        "cat-games": "Games & Fun",
        
        "gallery-t1": "Annual Development Conference Documentation",
        "gallery-t2": "Acrylic Painting Workshop for Adults",
        "gallery-t3": "Cinematic Portrait Shoot for Newlyweds",
        "gallery-t4": "Kids Piano Training Session",
        "gallery-t5": "Chess & Board Games Kids Championship",
        "gallery-t6": "Montage Basics and Video Crafting Workshop",

        // Booking Section
        "book-title": "Connect & Book Your Spot Today",
        "book-desc": "Whether you want to document a conference, book a wedding photographer, or register for academy workshops and activities, contact us or fill in the form and we will call you back shortly.",
        "contact-phone": "Phone Number",
        "contact-email": "Email Address",
        "contact-address": "Address",
        "contact-address-val": "Qena, Egypt (Click to open map) ↗",
        
        // Form Fields
        "form-name-label": "Full Name",
        "form-phone-label": "Phone Number",
        "form-email-label": "Email Address",
        "form-service-label": "Requested Service or Activity",
        "form-service-opt": "Select service or activity...",
        
        "grp-photography": "Photography & Documentation Services",
        "grp-academy": "Rasmat & Hikayat Program",
        "grp-games": "Recreation & Games",
        
        "opt-conf": "Conference & Association Documentation",
        "opt-wedding": "Weddings & Special Events Shoot",
        "opt-drawing": "Fine Arts & Painting Lessons",
        "opt-music": "Music & Instruments Training",
        "opt-photo-wk": "Photography Workshop",
        "opt-edit-wk": "Montage & Video Production Workshop",
        "opt-kids-games": "Kids Games & Activities",
        "opt-adults-games": "Youth & Adults Challenges",
        
        "form-age-label": "Age Group",
        "form-age-opt": "Select age group...",
        "opt-kids": "Kids (Ages 5 to 12)",
        "opt-youth": "Youth (Ages 13 to 20)",
        "opt-adults": "Adults (Above 20)",
        "form-date-label": "Proposed Date",
        "form-notes-label": "Additional details or notes",
        "form-btn-submit": "Submit Request Now",
        
        // Errors
        "err-name": "Please enter your name correctly.",
        "err-phone": "Please enter a valid phone number.",
        "err-email": "Please enter a valid email address.",
        "err-service": "Please select a service.",
        "err-age": "Please select your age group.",
        "err-date": "Please select the booking date.",

        // Placeholders
        "placeholder-name": "Enter your full name",
        "placeholder-phone": "e.g., 01556662697",
        "placeholder-email": "example@mail.com",
        "placeholder-notes": "Tell us more about your request or questions...",

        // Toast Messages
        "toast-success": "Request received successfully! We will contact you soon.",
        
        // Footer Content
        "footer-desc": "Art Frame | A limited liability company registered with the Investment Authority. We aim to spread art culture, produce artistic creations, and promote communication & critical thinking among youth and children.",
        "footer-links-title": "Quick Links",
        "footer-contact-title": "Working Hours & Contacts",
        "footer-hours-label": "Business Hours:",
        "footer-hours-val": "Daily from 10:00 AM to 10:00 PM",
        "footer-copy": "&copy; 2026 Art Frame. All rights reserved."
    }
};

// State Variables
let currentLanguage = localStorage.getItem('artFrameLang') || 'ar';

// Document Elements
const langSwitchBtn = document.getElementById('langSwitchBtn');
const langLabel = document.getElementById('langLabel');
const mainHeader = document.getElementById('mainHeader');
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const cursorFrame = document.getElementById('cursorFrame');
const galleryFilters = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const closeLightbox = document.getElementById('closeLightbox');
const bookingForm = document.getElementById('bookingForm');
const toastMsg = document.getElementById('toastMsg');

// --- 1. Language Toggle Mechanism ---
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('artFrameLang', lang);

    // Set document properties
    if (lang === 'en') {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
        document.body.classList.add('lang-en');
        langLabel.textContent = 'العربية';
    } else {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
        document.body.classList.remove('lang-en');
        langLabel.textContent = 'English';
    }

    // Update Text Content of Elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Check if footer copy (to render raw HTML for copy symbol safely)
            if (key === 'footer-copy') {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update Input Placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(element => {
        const id = element.id;
        const key = `placeholder-${id === 'fullName' ? 'name' : id === 'phoneNumber' ? 'phone' : id === 'notes' ? 'notes' : 'email'}`;
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    // Update Select Dropdown optgroup labels
    document.querySelectorAll('optgroup[data-i18n-label]').forEach(group => {
        const key = group.getAttribute('data-i18n-label');
        if (translations[lang][key]) {
            group.label = translations[lang][key];
        }
    });
}

// Initial Call
setLanguage(currentLanguage);

// Listener for language switch
langSwitchBtn.addEventListener('click', () => {
    const nextLang = currentLanguage === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
});


// --- 2. Sticky Navbar and Active Links ---
window.addEventListener('scroll', () => {
    // Header background toggle
    if (window.scrollY > 50) {
        mainHeader.classList.add('scrolled');
    } else {
        mainHeader.classList.remove('scrolled');
    }

    // Update Active Nav link on scroll
    let currentSection = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});


// --- 3. Mobile Navigation Drawer ---
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


// --- 4. Custom Follower Cursor Frame ---
// Detect if device supports touch to avoid showing cursor frame
const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

if (!isTouchDevice) {
    cursorFrame.style.display = 'block';
    let cursorX = 0, cursorY = 0;
    let targetX = 0, targetY = 0;
    
    // Listen to mousemove
    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    // Lerp/interpolation loop for smooth trailing
    function updateCursor() {
        // Ease value: lower is slower/smoother (0.15 is perfect)
        const ease = 0.15;
        cursorX += (targetX - cursorX) * ease;
        cursorY += (targetY - cursorY) * ease;
        
        cursorFrame.style.left = `${cursorX}px`;
        cursorFrame.style.top = `${cursorY}px`;
        
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Hover classes for links/buttons
    const hoverables = document.querySelectorAll('a, button, select, input, textarea, .gallery-item');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering-link');
        });
        item.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering-link');
        });
    });
}


// --- 5. Gallery Filtering ---
galleryFilters.forEach(button => {
    button.addEventListener('click', () => {
        // Active button class
        galleryFilters.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            item.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                // Trigger reflow to apply scale transition smoothly
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 400); // match transition time
            }
        });
    });
});


// --- 6. Lightbox Zoom Modal ---
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const imgTitle = item.querySelector('.item-title').textContent;

        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = imgTitle;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // stop scroll
    });
});

function closeLightboxModal() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = ''; // restore scroll
}

closeLightbox.addEventListener('click', closeLightboxModal);
lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
        closeLightboxModal();
    }
});

// Close modal on Esc press
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightboxModal();
    }
});


// --- 7. Booking Form Validation and Toast ---
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Fields
    const fullName = document.getElementById('fullName');
    const phoneNumber = document.getElementById('phoneNumber');
    const email = document.getElementById('email');
    const serviceType = document.getElementById('serviceType');
    const ageGroup = document.getElementById('ageGroup');
    const bookingDate = document.getElementById('bookingDate');

    // Reset error states
    document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));

    // Validate Name
    if (fullName.value.trim().length < 3) {
        fullName.parentElement.classList.add('invalid');
        isValid = false;
    }

    // Validate Phone (Accept standard numbers, minimum 8 digits)
    const phoneRegex = /^[0-9+\s-]{8,15}$/;
    if (!phoneRegex.test(phoneNumber.value.trim())) {
        phoneNumber.parentElement.classList.add('invalid');
        isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.parentElement.classList.add('invalid');
        isValid = false;
    }

    // Validate Service
    if (serviceType.value === "") {
        serviceType.parentElement.classList.add('invalid');
        isValid = false;
    }

    // Validate Age Group
    if (ageGroup.value === "") {
        ageGroup.parentElement.classList.add('invalid');
        isValid = false;
    }

    // Validate Booking Date
    if (bookingDate.value === "") {
        bookingDate.parentElement.classList.add('invalid');
        isValid = false;
    }

    if (isValid) {
        // Prepare submit animation
        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = currentLanguage === 'ar' ? 'جاري الإرسال...' : 'Sending...';

        // Simulate API call
        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            // Trigger Success Toast
            const successText = translations[currentLanguage]["toast-success"];
            document.getElementById('toastText').textContent = successText;
            
            toastMsg.classList.add('show');
            
            // Reset Form
            bookingForm.reset();

            // Hide Toast after 4 seconds
            setTimeout(() => {
                toastMsg.classList.remove('show');
            }, 4000);
        }, 1500);
    }
});
