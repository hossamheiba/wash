document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle icon
            const icon = menuToggle.querySelector('ion-icon');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('name', 'close-outline');
            } else {
                icon.setAttribute('name', 'menu-outline');
            }
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('ion-icon');
            if (icon) icon.setAttribute('name', 'menu-outline');
        });
    });

    // 2. Scroll Animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Dynamic Bubbles Background
    const bubblesContainer = document.getElementById('bubbles');
    const bubbleCount = 15;

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        // Random Position & Size
        const size = Math.random() * 60 + 20; // 20px to 80px
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const delay = Math.random() * 5;

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${delay}s`;

        bubblesContainer.appendChild(bubble);
    }

    if (bubblesContainer) {
        for (let i = 0; i < bubbleCount; i++) {
            createBubble();
        }
    }

    // 4. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 5. Interactive Mouse Cursor Bubble Trail
    let lastBubbleTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        // Limit bubble creation rate (throttle)
        if (now - lastBubbleTime > 50) {
            const x = e.clientX;
            const y = e.clientY;

            const bubble = document.createElement('div');
            bubble.classList.add('mouse-bubble');
            bubble.style.left = `${x}px`;
            bubble.style.top = `${y}px`;

            document.body.appendChild(bubble);

            // Cleanup after animation
            setTimeout(() => {
                bubble.remove();
            }, 1000);

            lastBubbleTime = now;
        }
    });

    // 6. Preloader Handler
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            // Keep it visible for at least 1.5 seconds to show off the animation
            setTimeout(() => {
                preloader.classList.add('loaded');
                // Remove from DOM after fade out to free resources
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1500);
        });
    }

    // 7. Bilingual Support (Arabic/English)
    const translations = {
        ar: {
            loading: "جاري الغسيل...",
            download_app: "حمل التطبيق",
            hero_badge: "غسيلك علينا 🧺",
            hero_title: `اجعل ملابسك <br> <span class="highlight">أنظف وأعطر</span> بلمسة واحدة`,
            hero_desc: "تطبيق Wash House يوفر لك خدمة غسيل وكوي الملابس توصيل من وإلى باب بيتك. استمتع بوقتك واترك الغسيل علينا.",
            stat_clients: "عميل سعيد",
            stat_service: "خدمة متواصلة",
            badge_clean: "غسيل ممتاز",
            badge_fresh: "رائحة منعشة",
            features_title: "لماذا تختار Wash House؟",
            features_desc: "نقدم لك تجربة غسيل لا مثيل لها بمميزات صممت لراحتك",
            feat_time_title: "توفير الوقت",
            feat_time_desc: "لا داعي للذهاب للمغسلة والانتظار، سنقوم بكل شيء نيابة عنك.",
            feat_pickup_title: "استلام وتوصيل",
            feat_pickup_desc: "فريقنا يصل إلى باب منزلك لاستلام الملابس وإعادتها نظيفة.",
            feat_price_title: "أسعار تنافسية",
            feat_price_desc: "باقات متنوعة وأسعار تناسب الجميع مع جودة عالية مضمونة.",
            feat_easy_title: "سهولة الاستخدام",
            feat_easy_desc: "واجهة تطبيق بسيطة وسلسة تمكنك من طلب الخدمة في ثوانٍ.",
            showcase1_title: "ابدأ رحلة النظافة بسهولة",
            showcase1_desc: "خطوات بسيطة تفصلك عن ملابس نظيفة ومعطرة. سجل دخولك، حدد موقعك، واختر الخدمات التي تناسبك.",
            check_register: "تسجيل سريع وآمن",
            check_location: "تحديد دقيق للموقع",
            check_ui: "واجهة مستخدم عصرية",
            showcase2_title: "تتبع طلبك لحظة بلحظة",
            showcase2_desc: "كن على اطلاع دائم بحالة ملابسك من لحظة الاستلام وحتى التوصيل. شفافية كاملة في كل خطوة.",
            check_notify: "إشعارات فورية",
            check_track: "تتبع مباشر للسائق",
            check_support: "دعم فني متواصل",
            download_title: "حمل التطبيق الآن!",
            download_desc: "استمتع بملابس نظيفة ووقت فراغ أكثر. انضم لآلاف العملاء السعداء اليوم.",
            footer_brand: "خيارك الأول لغسيل وعناية فائقة بملابسك.",
            follow_us: "تابعنا",
            copyright: "&copy; 2026 Wash House. جميع الحقوق محفوظة."
        },
        en: {
            loading: "Washing...",
            download_app: "Download App",
            hero_badge: "Laundry on Us 🧺",
            hero_title: `Make your clothes <br> <span class="highlight">Cleaner & Fresher</span> with one touch`,
            hero_desc: "Wash House provides door-to-door laundry and ironing services. Enjoy your time and let us handle your laundry.",
            stat_clients: "Happy Clients",
            stat_service: "24/7 Service",
            badge_clean: "Premium Wash",
            badge_fresh: "Fresh Scent",
            features_title: "Why Choose Wash House?",
            features_desc: "We offer an unmatched laundry experience with features designed for your comfort.",
            feat_time_title: "Save Time",
            feat_time_desc: "No need to visit the laundry and wait. We'll handle everything for you.",
            feat_pickup_title: "Pickup & Delivery",
            feat_pickup_desc: "Our team comes to your doorstep to pick up and return your clothes clean.",
            feat_price_title: "Competitive Prices",
            feat_price_desc: "Various packages and affordable prices with guaranteed high quality.",
            feat_easy_title: "Easy to Use",
            feat_easy_desc: "A simple and smooth app interface lets you order in seconds.",
            showcase1_title: "Start Your Journey Easily",
            showcase1_desc: "Simple steps separate you from clean, scented clothes. Sign up, set your location, and choose your services.",
            check_register: "Fast & Secure Sign-up",
            check_location: "Precise Location Pin",
            check_ui: "Modern User Interface",
            showcase2_title: "Track Your Order Real-time",
            showcase2_desc: "Stay updated on your clothes' status from pickup to delivery. Complete transparency at every step.",
            check_notify: "Instant Notifications",
            check_track: "Live Driver Tracking",
            check_support: "24/7 Support",
            download_title: "Download Now!",
            download_desc: "Enjoy clean clothes and more free time. Join thousands of happy customers today.",
            footer_brand: "Your #1 choice for premium laundry care.",
            follow_us: "Follow Us",
            copyright: "&copy; 2026 Wash House. All rights reserved."
        }
    };

    const langToggleBtn = document.getElementById('lang-toggle');
    let currentLang = 'ar'; // Default

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            updateLanguage(currentLang);
        });
    }

    function updateLanguage(lang) {
        // Toggle HTML dir and lang attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update Text Content
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                // If it contains HTML tags (like hero title), use innerHTML
                if (key === 'hero_title') {
                    element.innerHTML = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });

        // Update Button Text
        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
        }
    }

});