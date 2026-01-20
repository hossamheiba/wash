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
            copyright: "&copy; 2026 Wash House. جميع الحقوق محفوظة.",
            // Footer Links
            link_about: "من نحن",
            link_privacy: "سياسة الخصوصية",
            link_terms: "الشروط والأحكام",
            // About Us Page
            about_title: "من نحن",
            about_content_html: `
                <p><strong>ملتزمون بحياة نظيفة</strong></p>
                <p>Washouse هو تطبيق خدمة غسيل عصري مصمم لجعل حياتك أسهل. بلمسات قليلة، يمكنك جدولة استلام، تتبع طلبك في الوقت الفعلي، واستلام ملابسك نظيفة وجديدة مباشرة عند باب منزلك.</p>
                <p>نقدم مجموعة من الخدمات تشمل الغسيل والطي، التنظيف الجاف، التوصيل السريع، والعناية بالملابس بطريقة صديقة للبيئة. مهمتنا هي توفير وقتك، العناية بملابسك، وجلب الراحة لروتين الغسيل الخاص بك - لا انتظار، ولا متاعب.</p>
                <p>انضم للآلاف الذين جعلوا يوم الغسيل خالياً من التعب مع Washouse.</p>
            `,
            // Privacy Page
            privacy_title: "سياسة الخصوصية",
            privacy_content_html: `
                <p><strong>نحافظ على أمان معلوماتك</strong></p>
                <p>آخر تحديث: 24 يونيو 2025</p>

                <h2>1. كيف نستخدم معلوماتك</h2>
                <p>نستخدم البيانات المجمعة لـ:</p>
                <ul>
                    <li>تقديم وإدارة خدمات الغسيل.</li>
                    <li>جدولة الاستلام والتوصيل.</li>
                    <li>إرسال تحديثات الطلب والعروض الترويجية.</li>
                    <li>تخصيص تجربتك في التطبيق.</li>
                    <li>تحسين خدماتنا وأداء التطبيق.</li>
                </ul>

                <h2>2. مشاركة المعلومات</h2>
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية. قد نشارك بياناتك فقط مع:</p>
                <ul>
                    <li>موطفي التوصيل والشركاء لأغراض لوجستية.</li>
                    <li>بوابات الدفع لمعالجة المعاملات.</li>
                    <li>مقدمي الخدمات الذين يساعدوننا في تشغيل التطبيق (مثل الاستضافة، التحليلات).</li>
                    <li>السلطات القانونية إذا كان ذلك مطلوباً بموجب القانون.</li>
                </ul>

                <h2>3. أمان البيانات</h2>
                <p>نستخدم معايير أمان صناعية لحماية بياناتك من الوصول غير المصرح به، الفقدان، أو سوء الاستخدام. على الرغم من جهودنا، لا توجد طريقة نقل عبر الإنترنت آمنة بنسبة 100%.</p>

                <h2 id="contact">4. اتصل بنا</h2>
                <p>إذا كان لديك أي أسئلة أو استفسارات بخصوص سياسة الخصوصية هذه، لا تتردد في التواصل معنا عبر:</p>
                <p><a href="mailto:support@washouse.com">support@washouse.com</a></p>
                <p><a href="tel:+97488811234">(+974) 8881 1234</a></p>
            `,
            // Terms Page
            terms_title: "الشروط والأحكام",
            terms_content_html: `
                <p><strong>شروط المستخدم لخدمة غسيل Washouse</strong></p>
                <p>آخر تحديث: 24 يونيو 2025</p>

                <h2>1. قبول الشروط</h2>
                <p>باستخدام Washouse، فإنك تؤكد أنك قرأت، فهمت، ووافقت على هذه الشروط والأحكام. إذا كنت لا توافق، يرجى عدم استخدام خدماتنا.</p>

                <h2>2. الخدمات المقدمة</h2>
                <p>نحن نقدم خدمات الغسيل، التنظيف الجاف، الكي، وخدمات أخرى ذات صلة.</p>
                <ul>
                    <li>قد يختلف توفر الخدمة بناءً على الموقع.</li>
                    <li>أوقات التسليم تقديرية وقد تتغير بسبب ظروف غير متوقعة.</li>
                </ul>

                <h2>3. الاستلام والتوصيل</h2>
                <ul>
                    <li>يجب على المستخدمين تقديم عناوين استلام وتوصيل دقيقة.</li>
                    <li>إذا فشلت محاولة التوصيل بسبب تفاصيل غير صحيحة، قد تطبق رسوم إضافية.</li>
                    <li>يجب استلام العناصر خلال يومين من إشعار التوصيل.</li>
                </ul>

                <h2>4. الأسعار والمدفوعات</h2>
                <ul>
                    <li>يتم عرض أسعار الخدمات في التطبيق وهي عرضة للتغيير.</li>
                    <li>يجب الدفع من خلال التطبيق باستخدام طرق الدفع المقبولة.</li>
                    <li>لا يتم إصدار المبالغ المستردة بمجرد بدء الخدمة.</li>
                </ul>
            `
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
            footer_brand: `Washouse is a modern laundry service app designed to make your life easier.`,
            follow_us: "Follow Us",
            copyright: "&copy; 2026 Wash House. All rights reserved.",
            // Footer Links
            link_about: "About Us",
            link_privacy: "Privacy Policy",
            link_terms: "Terms & Conditions",
            // About Us Page
            about_title: "About Us",
            about_content_html: `
                <p><strong>Committed to Clean Living</strong></p>
                <p>Washouse is a modern laundry service app designed to make your life easier. With just a few taps, you can schedule a pickup, track your order in real-time, and get your freshly cleaned clothes delivered right to your doorstep.</p>
                <p>We offer a range of services including wash & fold, dry cleaning, express delivery, and eco-friendly garment care. Our mission is to save your time, care for your clothes, and bring convenience to your laundry routine—no waiting, no hassle.</p>
                <p>Join thousands who’ve made laundry day stress-free with Washouse.</p>
            `,
            // Privacy Page
            privacy_title: "Privacy Policy",
            privacy_content_html: `
                <p><strong>Keeping Your Info Safe</strong></p>
                <p>Last Update : June 24, 2025</p>

                <h2>1. How We Use Your Information</h2>
                <p>We use the collected data to:</p>
                <ul>
                    <li>Provide and manage laundry services.</li>
                    <li>Schedule pickups and deliveries.</li>
                    <li>Communicate order updates and promotional offers.</li>
                    <li>Personalize your app experience.</li>
                    <li>Improve our services and app performance.</li>
                </ul>

                <h2>2. Sharing of Information</h2>
                <p>We do not sell or rent your personal information. We may share your data only with:</p>
                <ul>
                    <li>Delivery personnel and partners for logistics.</li>
                    <li>Payment gateways for processing transactions.</li>
                    <li>Service providers who help us operate the app (e.g., hosting, analytics).</li>
                    <li>Legal authorities if required by law.</li>
                </ul>

                <h2>3. Data Security</h2>
                <p>We use industry-standard security measures to protect your data from unauthorized access, loss, or misuse. Despite our efforts, no method of transmission over the internet is 100% secure.</p>

                <h2 id="contact">4. Contact Us</h2>
                <p>If you have any questions or concerns regarding this Privacy Policy, feel free to reach out to:</p>
                <p><a href="mailto:support@washouse.com">support@washouse.com</a></p>
                <p><a href="tel:+97488811234">(+974) 8881 1234</a></p>
            `,
            // Terms Page
            terms_title: "Terms & Conditions",
            terms_content_html: `
                <p><strong>User Terms for Washouse Laundry Service</strong></p>
                <p>Last Update : June 24, 2025</p>

                <h2>1. Acceptance of Terms</h2>
                <p>By using Washouse, you confirm that you have read, understood, and agree to these Terms and Conditions. If you do not agree, please do not use our services.</p>

                <h2>2. Services Offered</h2>
                <p>We provide laundry, dry cleaning, ironing, and other related services.</p>
                <ul>
                    <li>Service availability may vary based on location.</li>
                    <li>Turnaround times are estimated and may change due to unforeseen circumstances.</li>
                </ul>

                <h2>3. Pickup & Delivery</h2>
                <ul>
                    <li>Users must provide accurate pickup and delivery addresses.</li>
                    <li>If a delivery attempt fails due to incorrect details, additional charges may apply.</li>
                    <li>Items must be collected within 2 days of delivery notification.</li>
                </ul>

                <h2>4. Pricing & Payments</h2>
                <ul>
                    <li>Prices for services are displayed in the app and are subject to change.</li>
                    <li>Payments must be made through the app using accepted payment methods.</li>
                    <li>No refunds will be issued once the service has started.</li>
                </ul>
            `
        }
    };

    const langToggleBtn = document.getElementById('lang-toggle');
    // Check LocalStorage for saved language, default to 'ar'
    let currentLang = localStorage.getItem('washouse_lang') || 'ar';

    // Initialize Language
    updateLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            localStorage.setItem('washouse_lang', currentLang); // Save preference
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
                // Check if the key ends with _html or is a known html content key to use innerHTML
                if (key.endsWith('html') || key === 'hero_title') {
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