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
            privacy_title: "سياسة خصوصية Washouse",
            privacy_content_html: `
                <p><strong>آخر تحديث: 2026</strong></p>

                <h2>1. المقدمة</h2>
                <p>تحترم شركة Washouse ("Washouse" أو "نحن" أو "نا") خصوصيتك وتلتزم بحماية بياناتك الشخصية وفقًا لقوانين المملكة العربية السعودية.</p>

                <h2>2. النطاق</h2>
                <p>تنطبق سياسة الخصوصية هذه على جميع مستخدمي تطبيق Washouse للهواتف المحمولة والموقع الإلكتروني وبائعي خدمات الغسيل وسائقي التوصيل والزوار.</p>

                <h2>3. البيانات الشخصية التي نجمعها</h2>
                <p>نجمع بيانات شخصية مثل الاسم وتفاصيل الاتصال وعنوان التوصيل ومعلومات الطلب وتفاصيل الدفع (التي تتم معالجتها من قبل أطراف ثالثة) وبيانات الجهاز وسجلات الاستخدام.</p>

                <h2>4. استخدام البيانات الشخصية</h2>
                <p>تُستخدم بياناتك لتشغيل المنصة ومعالجة الطلبات وتنسيق الاستلام والتوصيل وتقديم دعم العملاء وتحسين الخدمات والامتثال للالتزامات القانونية.</p>

                <h2>5. مشاركة البيانات</h2>
                <p>قد تتم مشاركة البيانات الشخصية مع بائعي خدمات الغسيل وسائقي التوصيل ومزودي خدمات الدفع ومزودي الخدمات والسلطات عند الاقتضاء قانونًا.</p>

                <h2>6. نماذج التوصيل</h2>
                <p>تعمل Washouse كوسيط تقني. قد يتم التوصيل بواسطة سائقي Washouse أو أساطيل البائعين، مع مشاركة البيانات بدقة لتنفيذ الطلب.</p>

                <h2>7. الاحتفاظ بالبيانات</h2>
                <p>نحتفظ بالبيانات الشخصية فقط طالما كان ذلك ضروريًا لتقديم الخدمات والوفاء بالالتزامات القانونية، وبعد ذلك يتم حذفها أو إخفاء هويتها بشكل آمن.</p>

                <h2>8. أمان البيانات</h2>
                <p>نطبق تدابير فنية وتنظيمية معقولة لحماية البيانات الشخصية، على الرغم من أنه لا يوجد نظام يمكنه ضمان الأمان المطلق.</p>

                <h2>9. حقوق المستخدم</h2>
                <p>يجوز للمستخدمين طلب الوصول إلى بياناتهم الشخصية أو تصحيحها أو حذفها أو تقييدها، وفقًا للقانون المعمول به.</p>

                <h2>10. ملفات تعريف الارتباط (Cookies)</h2>
                <p>قد يستخدم موقعنا ملفات تعريف الارتباط لتحسين تجربة المستخدم والتحليلات. يمكنك التحكم في ملفات تعريف الارتباط عبر إعدادات المتصفح.</p>

                <h2>11. خصوصية الأطفال</h2>
                <p>خدماتنا غير مخصصة للأفراد الذين تقل أعمارهم عن 18 عامًا.</p>

                <h2>12. عمليات النقل الدولية</h2>
                <p>عند نقل البيانات خارج المملكة العربية السعودية، يتم تطبيق الضمانات القانونية المناسبة.</p>

                <h2>13. التحديثات</h2>
                <p>قد نقوم بتحديث سياسة الخصوصية هذه بشكل دوري. يعتبر استمرار استخدام المنصة بمثابة قبول للتحديثات.</p>

                <h2>14. الاتصال</h2>
                <p>للاستفسارات المتعلقة بالخصوصية، اتصل بـ <a href="mailto:support@washouse.com">support@washouse.com</a>.</p>
            `,
            // Terms Page
            terms_title: "شروط وأحكام عملاء Washouse",
            terms_content_html: `
                <p><strong>1. المقدمة وقبول الشروط</strong></p>
                <p>1.1. تحكم هذه الشروط والأحكام ("الشروط") وصولك واستخدامك لتطبيق Washouse للجوال، والموقع الإلكتروني الموجود على [www.washouse.com أو نطاق التطبيق]، وأي خدمات ذات صلة (يشار إليها مجتمعة باسم "المنصة" أو "الخدمات") المقدمة من شركة Washouse، وهي شركة مسجلة في المملكة العربية السعودية ("Washouse" أو "نحن" أو "نا").</p>
                <p>1.2. عن طريق تنزيل أو تثبيت أو تسجيل حساب أو الوصول أو التصفح أو استخدام المنصة بأي شكل من الأشكال، أو عن طريق تقديم أي طلب، فإنك ("العميل" أو "أنت" أو "الخاص بك") توافق على الالتزام قانونًا بهذه الشروط، والتي تشكل اتفاقية ملزمة بينك وبين Washouse.</p>
                <p>1.3. إذا كنت لا توافق على هذه الشروط (كليًا أو جزئيًا)، فيجب عليك عدم الوصول إلى المنصة أو استخدامها.</p>
                <p>1.4. تشكل هذه الشروط عقدًا إلكترونيًا بموجب القوانين المعمول بها في المملكة العربية السعودية.</p>
                <p>1.5. يجوز لنا تعديل أو تحديث هذه الشروط في أي وقت. يشكل استمرارك في استخدام المنصة بعد هذه التغييرات قبولك للشروط المعدلة.</p>

                <p><strong>2. التعريفات</strong></p>
                <ul>
                    <li><strong>المنصة/Washouse:</strong> التطبيق الرقمي والموقع الإلكتروني والتكنولوجيا المرتبطة بها التي تربط العملاء ببائعي خدمات الغسيل المستقلين/المحليين، مما يوفر الراحة والخيارات الصديقة للبيئة وجداول توصيل واستلام مرنة.</li>
                    <li><strong>العميل:</strong> أي فرد يستخدم المنصة لطلب خدمات الغسيل.</li>
                    <li><strong>البائع/المغسلة:</strong> شركة غسيل مستقلة مسجلة وتقدم خدمات التنظيف من خلال المنصة.</li>
                    <li><strong>السائق:</strong> سائق توصيل مستقل أو سائق Washouse أو موظف تابع للبائع مسؤول عن استلام و/أو توصيل العناصر.</li>
                    <li><strong>الطلب:</strong> طلب يتم تقديمه عبر المنصة لخدمات الغسيل، بما في ذلك الاستلام والتنظيف والتوصيل.</li>
                    <li><strong>العناصر:</strong> الملابس أو المنسوجات أو البياضات المنزلية أو العناصر الأخرى التي يقدمها العميل للتنظيف.</li>
                </ul>

                <p><strong>3. طبيعة المنصة - قيود مهمة</strong></p>
                <p>3.1. تعمل Washouse فقط كمنصة تقنية وسيطة. نحن لا:</p>
                <ul>
                    <li>نمتلك أو ندير أي مرافق غسيل</li>
                    <li>نقوم بالتنظيف أو الكي أو الصباغة أو أي معالجة للعناصر</li>
                    <li>نوظف جميع السائقين أو نتحكم في أفعالهم كموظفين</li>
                    <li>نعمل كأصيل في عقود التنظيف أو التوصيل</li>
                </ul>
                <p>3.2. يتم تقديم جميع خدمات تنظيف الغسيل حصريًا من قبل البائع المستقل الذي تحدده.</p>
                <p>3.3. يتم تنفيذ جميع خدمات الاستلام والتوصيل من قبل سائقين مستقلين أو سائقي Washouse أو موظفي البائع.</p>
                <p>3.4. يقتصر دور Washouse بدقة على تسهيل المقدمات وإدارة الطلبات ومعالجة المدفوعات (كوكيل تجاري للبائع) وتوفير البنية التحتية الرقمية.</p>

                <p><strong>4. الأهلية وتسجيل الحساب</strong></p>
                <p>4.1. أنت تقر وتضمن أن عمرك لا يقل عن 18 عامًا وأن لديك الأهلية القانونية لإبرام هذه الشروط.</p>
                <p>4.2. يجب عليك تقديم معلومات دقيقة وحديثة وكاملة أثناء التسجيل ويجب تحديثها على الفور إذا تغيرت.</p>
                <p>4.3. أنت وحدك المسؤول عن الحفاظ على سرية بيانات اعتماد تسجيل الدخول إلى حسابك وعن جميع الأنشطة التي تحدث تحت حسابك.</p>
                <p>4.4. توافق على إخطارنا فورًا بأي وصول أو استخدام غير مصرح به لحسابك.</p>

                <p><strong>5. تقديم طلب</strong></p>
                <p>5.1. لتقديم طلب، يجب عليك اختيار بائع وتحديد الخدمات ووصف أو تصنيف العناصر وتحديد الكميات واختيار عناوين الاستلام والتوصيل والنوافذ الزمنية ومراجعة وتأكيد إجمالي السعر المعروض (بما في ذلك جميع الرسوم).</p>
                <p>5.2. يجب إكمال جميع المدفوعات عبر الإنترنت من خلال بوابة الدفع الآمنة للمنصة. الدفع عند الاستلام غير متاح.</p>
                <p>5.3. يشكل تقديم الطلب عرضًا للتعاقد مع البائع المختار. يجوز للبائع قبول أو رفض الطلب (كليًا أو جزئيًا) بناءً على السعة أو مقبولية العنصر أو القيود التشغيلية أو أي سبب آخر. يصبح الطلب ملزمًا فقط بمجرد قبول البائع الصريح (المرئي في التطبيق).</p>

                <p><strong>6. الأسعار والرسوم والدفع</strong></p>
                <p>6.1. يتم تحديد جميع أسعار خدمات التنظيف من قبل البائعين ويتم عرضها لك قبل تأكيد الطلب.</p>
                <p>6.2. قد تختلف الأسعار حسب نوع الملابس والقماش ومستوى الخدمة (قياسي/سريع/متميز) والوزن أو عدد القطع والمعالجات الخاصة وسياسات البائع المحددة.</p>
                <p>6.3. قد تفرض Washouse رسومًا منفصلة ومعروضة بشفافية بما في ذلك (على سبيل المثال لا الحصر):</p>
                <ul>
                    <li>رسوم المنصة/الخدمة</li>
                    <li>رسوم التوصيل/الاستلام</li>
                    <li>رسوم الراحة/الطلبات الصغيرة</li>
                    <li>رسوم وقت الذروة (إن وجدت)</li>
                    <li>التوصيل السريع</li>
                </ul>
                <p>6.4. جميع الرسوم نهائية عند تأكيد الطلب ما لم تنطبق حقوق الإلغاء أو الاسترداد بموجب هذه الشروط أو القانون السعودي الالزامي.</p>

                <p><strong>7. الإلغاء والتغييرات والاسترداد</strong></p>
                <p>7.1. يمكنك إلغاء الطلب مجانًا في أي وقت قبل قبول البائع له.</p>
                <p>7.2. بعد قبول البائع، يخضع الإلغاء لسياسة البائع وقد يكون غير متاح أو قد يترتب عليه رسوم إلغاء إذا بدأت المعالجة أو الاستلام أو التنظيف.</p>
                <p>7.3. سيتم إصدار أي استرداد (عند منحه):</p>
                <ul>
                    <li>حسب تقدير Washouse و/أو البائع</li>
                    <li>بعد خصم أي رسوم منصة غير قابلة للاسترداد أو رسوم توصيل أو رسوم طرف ثالث تم تكبدها بالفعل</li>
                    <li>عادة في غضون 5-14 يوم عمل إلى طريقة الدفع الأصلية</li>
                </ul>
                <p>7.4. تحتفظ Washouse بالحق في إصدار المبالغ المستردة حسب تقديرها.</p>

                <p><strong>8. الاستلام والتوصيل ومسؤولياتك</strong></p>
                <p>8.1. يجب عليك تقديم عناوين استلام وتوصيل كاملة ودقيقة وضمان الوصول الآمن وغير المعوق في الأوقات المحددة.</p>
                <p>8.2. يجب أن تكون (أو شخص مفوض يزيد عمره عن 18 عامًا) حاضرًا لتسليم العناصر عند الاستلام واستلامها عند التوصيل.</p>
                <p>8.3. أنت مسؤول عن تعبئة أو تغليف العناصر بشكل صحيح وإبلاغ أي تعليمات خاصة أو مخاطر بوضوح (مثل "تنظيف جاف فقط"، أزرار تنفصل بسهولة، إلخ).</p>
                <p>8.4. قد تحدث تأخيرات بسبب حركة المرور أو الطقس أو الأحداث العامة أو توفر البائع/السائق أو العناوين غير الصحيحة أو عوامل أخرى خارجة عن سيطرة Washouse المعقولة.</p>

                <p><strong>9. التفتيش والشكاوى والأضرار والخسارة والتعويض</strong></p>
                <p>9.1. يجب على البائعين فحص العناصر عند الاستلام وتوثيق أي ضرر واضح موجود مسبقًا (عبر الصور أو الملاحظات حيث توفر المنصة هذه الوظيفة).</p>
                <p>9.2. فور استلام العناصر الخاصة بك، يجب عليك فحصها بعناية والإبلاغ عن أي مشاكل (عناصر مفقودة، تلف، انكماش، تغير لون، تنظيف غير لائق، إلخ) إلى Washouse في غضون أربع وعشرين (24) ساعة من التسليم من خلال الدعم داخل التطبيق/الدردشة أو قناة الشكاوى المخصصة، بما في ذلك صور واضحة ووصف مفصل.</p>
                <p>9.3. قد يؤدي عدم الإبلاغ في غضون 24 ساعة إلى الإخلال بحقك في المطالبة أو إسقاطه.</p>
                <p>9.4. يتم التعامل مع جميع المطالبات وفقًا لسياسة المطالبات والتعويضات الخاصة بنا والتي تتبع بشكل عام معايير الغسيل التجارية المعقولة في المملكة العربية السعودية وأفضل الممارسات الدولية.</p>
                <p>9.5. يقتصر التعويض (عند الموافقة عليه) عادةً على:</p>
                <ul>
                    <li>تعويض نقدي لا يتجاوز قيمة 100 ريال سعودي للعنصر (العناصر) المتأثر، ويخضع لحد أقصى لكل عنصر ولكل طلب محدد في سياسة المطالبات.</li>
                </ul>
                <p>9.6. لا يتم تقديم أي تعويض عن التآكل العادي، أو تشغيل/نزيف اللون الناجم عن صبغ الشركة المصنعة، أو الفشل في اتباع ملصقات العناية، أو العناصر غير المناسبة للخدمة المختارة، أو الظروف الموجودة مسبقًا التي لم يتم الكشف عنها مسبقًا.</p>

                <p><strong>10. السلوك المحظور</strong></p>
                <p>لا يجوز لك:</p>
                <p>10.1 تقديم أي عناصر خطرة أو غير قانونية أو محظورة أو ملوثة أو ذات رائحة كريهة أو غير آمنة للتنظيف (بما في ذلك على سبيل المثال لا الحصر المواد البيولوجية الخطرة وأجزاء الأسلحة النارية والألعاب النارية والعناصر المبللة بالبنزين وما إلى ذلك).</p>
                <p>10.2 استخدام المنصة لأي غرض غير قانوني أو بأي طريقة قد تتلف أو تعطل أو تثقل كاهل أو تعيق المنصة.</p>
                <p>10.3 مضايقة أو تهديد أو إساءة استخدام أو انتحال شخصية أو ترهيب أي بائع أو سائق أو موظفي Washouse أو مستخدمين آخرين.</p>
                <p>10.4 محاولة التحايل على المدفوعات أو التلاعب بالأسعار أو الهندسة العكسية للتطبيق أو الانخراط في نشاط احتيالي.</p>

                <p><strong>11. حدود المسؤولية</strong></p>
                <p>11.1. إلى أقصى حد يسمح به القانون السعودي، لن تكون Washouse مسؤولة عن:</p>
                <ul>
                    <li>جودة أو نتيجة أو عيوب أو نتائج أي خدمة تنظيف</li>
                    <li>فقدان أو تلف أو سرقة أو انكماش أو تغير لون أو تأخير العناصر الناجم عن أي بائع أو سائق</li>
                    <li>أي فشل أو تأخير في الاستلام أو التوصيل</li>
                    <li>أي أضرار غير مباشرة أو خاصة أو عرضية أو تبعية أو عقابية أو نموذجية</li>
                </ul>
                <p>11.2. في أي حال، لن تتجاوز المسؤولية الإجمالية لشركة Washouse الناشئة عن أو فيما يتعلق بأي طلب إجمالي الرسوم التي دفعتها لشركة Washouse مقابل هذا الطلب المحدد.</p>
                <p>11.3. لن نكون مسؤولين عن أي فشل أو تأخير ناجم عن أحداث خارجة عن سيطرتنا المعقولة (القوة القاهرة)، بما في ذلك الكوارث الطبيعية أو الإجراءات الحكومية أو الأوبئة أو أعمال الشغب أو الإضرابات أو ظروف المرور أو فشل الإنترنت/الاتصالات.</p>

                <p><strong>12. الملكية الفكرية</strong></p>
                <p>جميع المحتويات والعلامات التجارية والشعارات والتصميمات والنصوص والرسومات والبرمجيات والمواد الأخرى الموجودة على المنصة أو المتاحة من خلالها مملوكة لشركة Washouse أو مرخصيها وهي محمية بموجب قوانين الملكية الفكرية السعودية والدولية. لا يجوز لك نسخ أو إعادة إنتاج أو تعديل أو توزيع أو عرض أو إنشاء أعمال مشتقة دون موافقتنا الخطية المسبقة.</p>

                <p><strong>13. الخصوصية</strong></p>
                <p>يتم جمع بياناتك الشخصية واستخدامها وتخزينها وحمايتها وفقًا لسياسة الخصوصية الخاصة بنا.</p>

                <p><strong>14. الإنهاء والتعليق</strong></p>
                <p>نحتفظ بالحق، وفقًا لتقديرنا الخاص ودون أي مسؤولية، في تعليق أو إنهاء حسابك أو وصولك إلى المنصة بشكل دائم إذا انتهكت هذه الشروط أو انخرطت في نشاط غير قانوني أو لأي سبب مشروع آخر.</p>

                <p><strong>15. القانون الحاكم وحل النزاعات</strong></p>
                <p>15.1. يخضع أي نزاع أو مطالبة أو جدل ينشأ عن أو يتعلق بهذه الشروط أو المنصة أو أي طلب أو العلاقة بينك وبين Washouse (بما في ذلك النزاعات غير التعاقدية) للاختصاص القضائي الحصري للمحاكم المختصة في مدينة الدمام، المملكة العربية السعودية (أو أي مدينة أخرى قد تحددها Washouse كمقر قانوني لها من وقت لآخر).</p>
                <p>15.2. أنت توافق على وجوب رفع أي إجراءات قانونية في المحاكم المحددة أعلاه. لا تخضع Washouse لاختصاص أي محاكم أخرى، وتتنازل عن أي اعتراض على هذا المكان أو الاختصاص القضائي.</p>
                <p>15.3. قبل بدء أي إجراءات قضائية، توافق على محاولة حل النزاع وديًا أولاً عن طريق الاتصال بدعم Washouse على support@washouse.com أو من خلال قناة الدعم داخل التطبيق، مع تقديم تفاصيل كاملة للشكوى.</p>
                <p>15.4. في حالة وجود أي نزاع يتعلق بهذه الشروط أو الخدمات، تتحمل التكاليف القانونية الخاصة بك أو الرسوم أو النفقات أو الخسائر ما لم يقتض القانون السعودي الإلزامي خلاف ذلك. لن تكون Washouse مسؤولة عن أي تكاليف تتكبدها.</p>
                <p>15.5. ستبذل Washouse جهودًا تجارية معقولة للتحقيق في إشعارك والرد عليه ومحاولة حل النزاع وديًا في غضون ثلاثين (30) يومًا تقويميًا من تاريخ تلقي Washouse لإشعارك الكتابي الكامل ("فترة الحل الودي").</p>
                <p>15.6. خلال فترة الحل الودي، توافق على عدم بدء أو متابعة أي إجراءات قضائية أو تحكيم أو إجراء قانوني رسمي آخر ضد Washouse (أو الشركات التابعة لها أو البائعين أو السائقين فيما يتعلق بالنزاع) ما لم يظل النزاع دون حل بعد انتهاء فترة 30 يومًا.</p>
                <p>15.7. إذا لم يتم حل النزاع بالكامل بما يرضيك في غضون فترة الحل الودي البالغة 30 يومًا (أو إذا لم ترد Washouse بشكل جوهري في غضون ذلك الوقت)، فيمكنك بعد ذلك الشروع في رفع دعوى في المحاكم المختصة كما هو مبين أدناه.</p>
                <p>15.8. تخضع هذه الشروط وأي نزاع (تعاقدي أو غير تعاقدي) حصريًا لقوانين المملكة العربية السعودية، دون النظر إلى مبادئ تنازع القوانين.</p>
                <p>15.9. مع مراعاة شرط الحل الودي أعلاه، يتم تقديم أي نزاع يظل دون حل حصريًا إلى اختصاص المحاكم المختصة في مدينة الدمام، المملكة العربية السعودية (أو أي مدينة أخرى قد تحددها Washouse كمقر قانوني مسجل لها وتحديثها في هذه الشروط من وقت لآخر). أنت تخضع بشكل لا رجعة فيه للاختصاص القضائي الحصري لهذه المحاكم وتتنازل عن أي اعتراض على المكان أو الاختصاص القضائي لأي سبب من الأسباب.</p>
                <p>15.10. أنت توافق على أن Washouse لن تخضع لاختصاص أي محاكم أو هيئات تحكيم أو منتديات أخرى. لا يوجد في هذا البند ما يمنع Washouse من السعي للحصول على انتصاف زجري أو إنصاف عادل آخر في أي محكمة ذات اختصاص قضائي مختص.</p>
                <p>15.11. يتحمل كل طرف تكاليفه الخاصة أو رسومه القانونية أو نفقاته أو خسائره فيما يتعلق بأي نزاع ما لم تقتض أحكام القانون السعودي الإلزامية أو حكم قضائي نهائي خلاف ذلك.</p>

                <p><strong>16. التعديلات على هذه الشروط</strong></p>
                <p>16.1. يجوز لشركة Washouse تعديل أو تحديث أو تعديل هذه الشروط (بما في ذلك أي سياسات مدمجة) في أي وقت وفقًا لتقديرها الخاص.</p>
                <p>16.2. ستكون أي تعديلات سارية عند نشر الشروط المعدلة على المنصة (التطبيق و/أو الموقع الإلكتروني).</p>
                <p>16.3. يشكل وصولك المستمر أو استخدامك للمنصة أو الخدمات بعد نشر الشروط المعدلة على المنصة قبولك للشروط المعدلة. إذا كنت لا توافق على الشروط المعدلة، فيجب عليك التوقف فورًا عن استخدام المنصة وحذف حسابك.</p>
                <p>16.4. تقع على عاتقك مسؤولية مراجعة هذه الشروط بانتظام لمعرفة أي تغييرات.</p>

                <p><strong>17. أحكام متنوعة</strong></p>
                <p>17.1. إذا إعتبر أي بند من هذه الشروط غير صالح أو غير قابل للتنفيذ، تظل الأحكام المتبقية سارية المفعول بالكامل.</p>
                <p>17.2. لا يشكل أي تنازل عن أي خرق تنازلاً عن أي خرق لاحق.</p>
                <p>17.3. تشكل هذه الشروط الاتفاقية الكاملة بينك وبين Washouse فيما يتعلق بالمنصة وتحل محل جميع التفاهمات السابقة.</p>

                <p><strong>18. الدعم</strong></p>
                <p>للدعم أو الأسئلة أو الشكاوى، يرجى الاتصال بنا على: <a href="mailto:support@washouse.com">support@washouse.com</a> أو من خلال مركز المساعدة داخل التطبيق.</p>

                <p>باستخدام منصة Washouse، فإنك تقر بأنك قرأت وفهمت وتوافق على الالتزام بهذه الشروط والأحكام.</p>
                <p>&copy; 2026 Washouse Company – جميع الحقوق محفوظة<br>المملكة العربية السعودية</p>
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
            privacy_title: "Washouse Privacy Policy",
            privacy_content_html: `
                <p><strong>Last Updated: 2026</strong></p>

                <h2>1. Introduction</h2>
                <p>Washouse Company (“Washouse”, “we”, “our”, or “us”) respects your privacy and is committed to protecting your personal data in accordance with the laws of the Kingdom of Saudi Arabia.</p>

                <h2>2. Scope</h2>
                <p>This Privacy Policy applies to all users of the Washouse mobile application, website, laundry vendors, delivery riders, and visitors.</p>

                <h2>3. Personal Data We Collect</h2>
                <p>We collect personal data such as name, contact details, delivery address, order information, payment details (processed by third parties), device data, and usage logs.</p>

                <h2>4. Use of Personal Data</h2>
                <p>Your data is used to operate the platform, process orders, coordinate pickup and delivery, provide customer support, improve services, and comply with legal obligations.</p>

                <h2>5. Data Sharing</h2>
                <p>Personal data may be shared with laundry vendors, delivery riders, payment providers, service providers, and authorities when legally required.</p>

                <h2>6. Delivery Models</h2>
                <p>Washouse operates as a technology intermediary. Delivery may be performed by Washouse riders or vendor fleets, with data shared strictly for order fulfillment.</p>

                <h2>7. Data Retention</h2>
                <p>We retain personal data only for as long as necessary to fulfill services and legal obligations, after which it is securely deleted or anonymized.</p>

                <h2>8. Data Security</h2>
                <p>We implement reasonable technical and organizational measures to protect personal data, though no system can guarantee absolute security.</p>

                <h2>9. User Rights</h2>
                <p>Users may request access, correction, deletion, or restriction of their personal data, subject to applicable law.</p>

                <h2>10. Cookies</h2>
                <p>Our website may use cookies to enhance user experience and analytics. You may control cookies via browser settings.</p>

                <h2>11. Children’s Privacy</h2>
                <p>Our services are not intended for individuals under 18 years of age.</p>

                <h2>12. International Transfers</h2>
                <p>Where data is transferred outside Saudi Arabia, appropriate legal safeguards are applied.</p>

                <h2>13. Updates</h2>
                <p>We may update this Privacy Policy periodically. Continued use of the Platform constitutes acceptance of updates.</p>

                <h2>14. Contact</h2>
                <p>For privacy-related inquiries, contact <a href="mailto:support@washouse.com">support@washouse.com</a>.</p>
            `,
            // Terms Page
            terms_title: "Washouse Customer Terms & Conditions",
            terms_content_html: `
                <p><strong>1. Introduction and Acceptance of Terms</strong></p>
                <p>1.1. These Terms and Conditions (“Terms”) govern your access to and use of the Washouse mobile application, website located at [www.washouse.com or app domain], and any related services (collectively, the “Platform” or “Services”) provided by Washouse Company, a company registered in the Kingdom of Saudi Arabia (“Washouse”, “we”, “us”, or “our”).</p>
                <p>1.2. By downloading, installing, registering an account, accessing, browsing, or using the Platform in any way, or by placing any order, you (the “Customer”, “you”, “your”) agree to be legally bound by these Terms, which form a binding agreement between you and Washouse.</p>
                <p>1.3. If you do not agree to these Terms (in whole or in part), you must not access or use the Platform.</p>
                <p>1.4. These Terms constitute an electronic contract under the applicable laws of the Kingdom of Saudi Arabia.</p>
                <p>1.5. We may amend or update these Terms at any time. Your continued use of the Platform after such changes constitutes your acceptance of the revised Terms.</p>

                <p><strong>2. Definitions</strong></p>
                <ul>
                    <li><strong>Platform/Washouse:</strong> The digital application, website and associated technology that connects Customers with independent/local Laundry Vendors, providing convenience, eco-friendly options, and flexible delivery and pickup schedules.</li>
                    <li><strong>Customer:</strong> Any individual using the Platform to request laundry services.</li>
                    <li><strong>Vendor/Laundry Shop:</strong> An independent laundry business registered on and providing cleaning services through the Platform.</li>
                    <li><strong>Rider:</strong> An independent delivery driver, Washouse Rider, or Vendor-affiliated personnel responsible for pickup and/or delivery of Items.</li>
                    <li><strong>Order:</strong> A request placed via the Platform for laundry services, including pickup, cleaning and delivery.</li>
                    <li><strong>Items:</strong> Garments, textiles, household linens or other articles submitted by the Customer for cleaning.</li>
                </ul>

                <p><strong>3. Nature of the Platform – Important Limitations</strong></p>
                <p>3.1. Washouse operates solely as an intermediary technology platform. We do not:</p>
                <ul>
                    <li>Own or operate any laundry facilities</li>
                    <li>Perform cleaning, pressing, dyeing or any treatment of Items</li>
                    <li>Employ all Riders or control their actions as employees</li>
                    <li>Act as principal in the cleaning or delivery contracts</li>
                </ul>
                <p>3.2. All laundry cleaning services are provided exclusively by the independent Vendor you select.</p>
                <p>3.3. All pickup and delivery services are performed by independent Riders, Washouse Riders, or the Vendor’s own personnel.</p>
                <p>3.4. Washouse’s role is strictly limited to facilitating introductions, order management, payment processing (as commercial agent for the Vendor), and providing the digital infrastructure.</p>

                <p><strong>4. Eligibility and Account Registration</strong></p>
                <p>4.1. You represent and warrant that you are at least 18 years old and have the legal capacity to enter into these Terms.</p>
                <p>4.2. You must provide accurate, current and complete information during registration and must update it promptly if it changes.</p>
                <p>4.3. You are solely responsible for maintaining the confidentiality of your account login credentials and for all activities that occur under your account.</p>
                <p>4.4. You agree to notify us immediately of any unauthorized access or use of your account.</p>

                <p><strong>5. Placing an Order</strong></p>
                <p>5.1. To submit an Order you must select a Vendor, specify the services, describe or categorize the Items, indicate quantities, choose pickup and delivery addresses and time windows, and review and confirm the total price displayed (including all fees).</p>
                <p>5.2. All payments must be completed online through the Platform’s secure payment gateway. Cash on delivery is not available.</p>
                <p>5.3. Submitting an Order constitutes an offer to contract with the selected Vendor. The Vendor may accept or reject the Order (in whole or in part) based on capacity, Item acceptability, operational constraints or any other reason. The Order becomes binding only upon the Vendor’s explicit acceptance (visible in the application).</p>

                <p><strong>6. Pricing, Fees and Payment</strong></p>
                <p>6.1. All prices for cleaning services are set solely by the Vendors and are displayed to you before Order confirmation.</p>
                <p>6.2. Prices may vary depending on garment type, fabric, service level (standard/express/premium), weight or piece count, special treatments, and Vendor-specific policies.</p>
                <p>6.3. Washouse may charge separate, transparently displayed fees including (but not limited to):</p>
                <ul>
                    <li>Platform/service fee</li>
                    <li>Delivery/pickup fee</li>
                    <li>Convenience/small-order fee</li>
                    <li>Surge/peak-time fee (if applicable)</li>
                    <li>Express Delivery</li>
                </ul>
                <p>6.4. All charges are final upon Order confirmation unless cancellation or refund rights apply under these Terms or mandatory Saudi law.</p>

                <p><strong>7. Cancellation, Changes and Refunds</strong></p>
                <p>7.1. You may cancel an Order free of charge at any time before the Vendor accepts it.</p>
                <p>7.2. After Vendor acceptance, cancellation is subject to the Vendor’s policy and may be unavailable or may incur cancellation charges if processing, pickup or cleaning has commenced.</p>
                <p>7.3. Any refund (where granted) will be issued:</p>
                <ul>
                    <li>At the discretion of Washouse and/or the Vendor</li>
                    <li>After deduction of any non-refundable platform fees, delivery fees or third-party charges already incurred</li>
                    <li>Usually within 5-14 working days to the original payment method</li>
                </ul>
                <p>7.4. Washouse reserves the right to issue refunds at its discretion.</p>

                <p><strong>8. Pickup, Delivery and Your Responsibilities</strong></p>
                <p>8.1. You must provide complete and accurate pickup and delivery addresses and ensure safe, unobstructed access at the scheduled times.</p>
                <p>8.2. You (or an authorized person over 18) must be present to hand over Items at pickup and receive them at delivery.</p>
                <p>8.3. You are responsible for properly bagging or packaging Items and clearly communicating any special instructions or hazards (e.g. “dry clean only”, buttons that detach easily, etc.).</p>
                <p>8.4. Delays may occur due to traffic, weather, public events, Vendor/Rider availability, incorrect addresses, or other factors outside Washouse’s reasonable control.</p>

                <p><strong>9. Inspection, Complaints, Damage, Loss and Compensation</strong></p>
                <p>9.1. Vendors should inspect Items upon receipt and document any visible pre-existing damage (via photographs or notes where the Platform provides such functionality).</p>
                <p>9.2. Immediately upon receiving your Items, you must carefully inspect them and report any issues (missing Items, damage, shrinkage, discoloration, improper cleaning, etc.) to Washouse within twenty-four (24) hours of delivery through the in-app support/chat or designated complaints channel, including clear photographs and a detailed description.</p>
                <p>9.3. Failure to report within 24 hours may prejudice or extinguish your right to claim.</p>
                <p>9.4. All claims are handled in accordance with our Claims & Compensation Policy which generally follows reasonable commercial laundry standards in the Kingdom of Saudi Arabia and international best practices.</p>
                <p>9.5. Compensation (when approved) is normally limited to:</p>
                <ul>
                    <li>Monetary compensation not exceeding the 100 SAR value of the affected Item(s), subject to per-Item and per-Order maximum limits set out in the Claims Policy.</li>
                </ul>
                <p>9.6. No compensation is provided for ordinary wear and tear, color running/bleeding caused by manufacturer dyeing, failure to follow care labels, Items unsuitable for the chosen service, or pre-existing conditions not previously disclosed.</p>

                <p><strong>10. Prohibited Conduct</strong></p>
                <p>You shall not:</p>
                <p>10.1 Submit for cleaning any hazardous, illegal, prohibited, contaminated, odorous, or unsafe Items (including but not limited to bio-hazardous materials, firearms parts, fireworks, petrol-soaked items, etc.).</p>
                <p>10.2 Use the Platform for any unlawful purpose or in any way that could damage, disable, overburden or impair the Platform.</p>
                <p>10.3 Harass, threaten, abuse, impersonate or intimidate any Vendor, Rider, Washouse staff or other users.</p>
                <p>10.4 Attempt to circumvent payments, manipulate pricing, reverse-engineer the application, or engage in fraudulent activity.</p>

                <p><strong>11. Limitation of Liability</strong></p>
                <p>11.1. To the fullest extent permitted by Saudi law, Washouse shall not be liable for:</p>
                <ul>
                    <li>The quality, outcome, defects, or results of any cleaning service</li>
                    <li>Loss, damage, theft, shrinkage, discoloration, or delay of Items caused by any Vendor or Rider</li>
                    <li>Any failure or delay in pickup or delivery</li>
                    <li>Any indirect, special, incidental, consequential, punitive, or exemplary damages</li>
                </ul>
                <p>11.2. In any event, Washouse’s total aggregate liability arising out of or in connection with any Order shall not exceed the total fees paid by you to Washouse for that specific Order.</p>
                <p>11.3. We shall not be liable for any failure or delay caused by events beyond our reasonable control (force majeure), including natural disasters, government actions, pandemics, riots, strikes, traffic conditions, or Internet/telecommunication failures.</p>

                <p><strong>12. Intellectual Property</strong></p>
                <p>All content, trademarks, logos, designs, text, graphics, software and other materials on or available through the Platform are owned by Washouse or its licensors and are protected by Saudi and international intellectual property laws. You may not copy, reproduce, modify, distribute, display or create derivative works without our prior written consent.</p>

                <p><strong>13. Privacy</strong></p>
                <p>Your personal data is collected, used, stored and protected in accordance with our Privacy Policy.</p>

                <p><strong>14. Termination and Suspension</strong></p>
                <p>We reserve the right, at our sole discretion and without liability, to suspend or permanently terminate your account or access to the Platform if you breach these Terms, engage in unlawful activity, or for any other legitimate reason.</p>

                <p><strong>15. Governing Law and Dispute Resolution</strong></p>
                <p>15.1. Any dispute, claim, or controversy arising out of or relating to these Terms, the Platform, any Order, or the relationship between you and Washouse (including non-contractual disputes) shall be subject to the exclusive jurisdiction of the competent courts in the city of Dammam, Kingdom of Saudi Arabia (or such other city as Washouse may designate as its legal headquarters from time to time).</p>
                <p>15.2. You agree that any legal proceedings must be brought in the courts specified above. Washouse shall not be subject to the jurisdiction of any other courts, and you waive any objection to such venue or jurisdiction.</p>
                <p>15.3. Before initiating any court proceedings, you agree to first attempt to resolve the dispute amicably by contacting Washouse support at support@washouse.com or through the in-app support channel, providing full details of the complaint.</p>
                <p>15.4. In the event of any dispute related to these Terms or the Services, you shall bear your own legal costs, fees, expenses, or losses unless otherwise required by mandatory Saudi law. Washouse shall not be liable for any such costs incurred by you.</p>
                <p>15.5. Washouse will use commercially reasonable efforts to investigate and respond to your notice and attempt to resolve the Dispute amicably within thirty (30) calendar days from the date Washouse receives your complete written notice (“Amicable Resolution Period”).</p>
                <p>15.6. During the Amicable Resolution Period, you agree not to initiate or pursue any court proceedings, arbitration, or other formal legal action against Washouse (or its affiliates, Vendors, or Riders in connection with the Dispute) unless the Dispute remains unresolved after the 30-day period expires.</p>
                <p>15.7. If the Dispute is not fully resolved to your satisfaction within the 30-day Amicable Resolution Period (or if Washouse does not respond substantively within that time), you may then proceed to file a claim in the competent courts as set out below.</p>
                <p>15.8. These Terms and any dispute (contractual or non-contractual) shall be governed exclusively by the laws of the Kingdom of Saudi Arabia, without regard to conflict of laws principles.</p>
                <p>15.9. Subject to the amicable resolution requirement above, any Dispute that remains unresolved shall be submitted exclusively to the jurisdiction of the competent courts in the city of Dammam, Kingdom of Saudi Arabia (or such other city as Washouse may designate as its registered legal headquarters and update in these Terms from time to time). You irrevocably submit to the exclusive jurisdiction of these courts and waive any objection to venue or jurisdiction on any grounds.</p>
                <p>15.10. You agree that Washouse shall not be subject to the jurisdiction of any other courts, tribunals, or forums. Nothing in this clause prevents Washouse from seeking injunctive or other equitable relief in any court of competent jurisdiction.</p>
                <p>15.11. Each party shall bear its own costs, legal fees, expenses, or losses in connection with any Dispute unless otherwise required by mandatory provisions of Saudi law or a final court judgment.</p>

                <p><strong>16. Amendments to these Terms</strong></p>
                <p>16.1. Washouse may amend, update, or modify these Terms (including any incorporated policies) at any time at its sole discretion.</p>
                <p>16.2. Any amendments will be effective upon posting the revised Terms on the Platform (app and/or website).</p>
                <p>16.3. Your continued access to or use of the Platform or Services after posting the revised Terms on the Platform constitutes your acceptance of the revised Terms. If you do not agree to the amended Terms, you must immediately cease using the Platform and delete your account.</p>
                <p>16.4. It is your responsibility to regularly review these Terms for any changes.</p>

                <p><strong>17. Miscellaneous</strong></p>
                <p>17.1. If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.</p>
                <p>17.2. No waiver of any breach shall constitute a waiver of any subsequent breach.</p>
                <p>17.3. These Terms constitute the entire agreement between you and Washouse regarding the Platform and supersede all prior understandings.</p>

                <p><strong>18. Support</strong></p>
                <p>For support, questions, or complaints please contact us at: <a href="mailto:support@washouse.com">support@washouse.com</a> or through the in-app help center.</p>

                <p>By using the Washouse Platform, you acknowledge that you have read, understood and agree to be bound by these Terms and Conditions.</p>
                <p>&copy; 2026 Washouse Company – All Rights Reserved<br>Kingdom of Saudi Arabia</p>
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
