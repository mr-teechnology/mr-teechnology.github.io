(function () {
  /**
   * =========================================================================
   * CENTRALIZED LIVE WEBSITE & PROFILE URL CONFIGURATION
   * =========================================================================
   * Replace each placeholder with your actual deployed GitHub Pages URL
   * (see DEPLOYMENT-GUIDE.md). While a placeholder remains set, local
   * relative paths inside ./projects/ serve as an immediate local fallback.
   */
  const WEB_PROJECT_URLS = {
    cosmetics: "projects/cosmetics-store/index.html",
    technology: "projects/technology-store/index.html",
    perfume: "projects/perfume-store/index.html"
  };

  const LOCAL_PROJECT_FALLBACKS = {
    cosmetics: "projects/cosmetics-store/index.html",
    technology: "projects/technology-store/index.html",
    perfume: "projects/perfume-store/index.html"
  };

  // Replace with your actual GitHub profile URL (e.g. "https://github.com/<your-username>")
  const GITHUB_PROFILE_URL = "https://github.com/mr-teechnology";

  function resolveLiveProjectUrl(key) {
    const configured = WEB_PROJECT_URLS[key];
    if (configured && /^https?:\/\//i.test(configured)) {
      return configured;
    }
    return LOCAL_PROJECT_FALLBACKS[key] || "#projects";
  }

  const PORTFOLIO_I18N = {
    en: {
      brandName: "ARIYA ALIZADEH",
      brandSub: "M.Sc. Student in Software Engineering",
      navProjects: "Projects",
      navSkills: "Skills",
      navExperience: "Experience",
      navCertificates: "Certificates",
      navEducation: "Education",
      navContact: "Contact",
      heroEyebrow: "SOFTWARE ENGINEERING • IoT • ELECTRONICS",
      heroName: "Ariya Alizadeh",
      heroDegree: "M.Sc. Student in Software Engineering",
      heroRole: "Software Developer | IoT Developer | Electronics Specialist",
      heroBio: "Software Engineering postgraduate student with a strong technical background in electronics, programming, Linux, and the Internet of Things (IoT). Holding international and domestic certificates in Electronic Circuit Repair, specializing in Python, Raspberry Pi, MicroPython, and smart automated systems.",
      btnExplore: "Explore My Projects",
      btnDownloadCV: "Download Resume",
      btnDirectMsg: "Direct Message",
      telemetryTitle: "Live IoT & System Telemetry",
      tKey1: "Active Domain",
      tVal1: "AI, IoT & Web Design",
      tKey2: "Core Stack",
      tVal2: "Raspberry Pi & Python",
      tKey3: "Focus Area",
      tVal3: "AIoT • Smart Systems",
      statLbl1: "Certified Training",
      statLbl2: "System Status",
      statVal2: "Online",
      pageTitle: "Ariya Alizadeh | Software Engineering, Electronics & IoT Portfolio",
      pageDesc: "Portfolio of Ariya Alizadeh — M.Sc. Student in Software Engineering, IoT Developer, Python Instructor, Front-End Web Developer, and Electronic Circuit Repair Specialist.",
      statHoursNum: "220h",
      statHoursLabel: "Certified Electronics Training",
      statHoursSub: "QAL UK (120h) & Pishtaz Electronic (100h)",
      statEduNum: "M.Sc.",
      statEduLabel: "Software Engineering Student",
      statEduSub: "B.Sc. & A.Sc. in Computer Engineering",
      statShowcaseNum: "6",
      statShowcaseLabel: "Documented Portfolio Projects",
      statShowcaseSub: "3 Hardware / IoT & 3 E-Commerce Web Front-Ends",
      projEyebrow: "PORTFOLIO",
      projTitle: "Selected Projects",
      p1Badge: "Raspberry Pi • Smart IoT",
      p1Status: "Prototype / In Development",
      p1Title: "Smart Hydroponic Greenhouse & Irrigation System",
      p1Short: "Automated Raspberry Pi irrigation prototype with offline moisture-based pump control; Wi-Fi dashboard planned for next phase.",
      p2Badge: "Telemetry • Water IoT",
      p2Status: "R&D Proposal",
      p2Title: "Online Flow Rate Monitoring for Irrigation Canals",
      p2Short: "Pre-incubation R&D proposal for a solar-powered ultrasonic canal discharge telemetry node with wireless monitoring.",
      p3Badge: "ESP32 • Energy IoT",
      p3Status: "Personal Prototype",
      p3Title: "Smart Real-Time Energy Monitoring System (ESP32)",
      p3Short: "Non-invasive AC current & kWh monitoring prototype with zero-dependency offline embedded web dashboard.",
      webCatLabel: "E-Commerce / Front-End Development",
      webStatusLabel: "Completed Front-End Demo",
      w1Title: "mr.teechnology — Beauty & Cosmetics Store",
      w1Short: "A static Front-End cosmetics e-commerce demo (HTML/CSS/JS + LocalStorage; no backend or live payment gateway) featuring product collections, category navigation, interactive cart, and demo account views.",
      w1AriaLive: "Visit mr.teechnology Beauty and Cosmetics Store live website",
      w2Title: "mr.teechnology — Computer & Gaming Store",
      w2Short: "A static Front-End technology and gaming e-commerce demo (HTML/CSS/JS + LocalStorage; no backend or live payment gateway) featuring hardware catalogs, filtering, product details, and interactive cart.",
      w2AriaLive: "Visit mr.teechnology Computer and Gaming Store live website",
      w3Title: "mr.teechnology — Luxury Perfume Store",
      w3Short: "A static Front-End luxury fragrance e-commerce demo (HTML/CSS/JS + LocalStorage; no backend or live payment gateway) featuring perfume collections, interactive fragrance pyramids, and filtering.",
      w3AriaLive: "Visit mr.teechnology Luxury Perfume Store live website",
      btnVisitLive: "Visit Live Website",
      btnViewDetails: "View Details",
      btnClose: "Close",
      btnDownloadProjectPdf: "Download Project PDF",
      domEyebrow: "CORE ENGINEERING & TECHNICAL DOMAINS",
      dom1Title: "IoT & Embedded Systems",
      dom1Desc: "End-to-end smart hardware architectures built on Raspberry Pi, microcontrollers, MicroPython, relays, and automated sensor control loops.",
      dom2Title: "Electronics & Circuit Repair",
      dom2Desc: "Certified hardware diagnostics, component-level PCB troubleshooting, schematic tracing, and repair engineering for electronic boards.",
      dom3Title: "Python & Web Development",
      dom3Desc: "Developing clean Python backends with Flask, interactive WordPress websites, REST telemetry endpoints, and structured software workflows.",
      dom4Title: "Linux & Computer Networking",
      dom4Desc: "Linux system administration, SSH headless device deployment, and foundational networking principles aligned with Network+ and CCNA.",
      skillEyebrow: "TECHNICAL COMPETENCIES",
      skillTitle: "Programming, Electronics & Systems Skillset",
      skillCat1: "Programming & Web",
      skillCat2: "Hardware, Electronics & IoT",
      skillCat3: "Operating Systems & Networking",
      sk1: "Python Programming & Instruction",
      sk2: "MicroPython for Microcontrollers",
      sk3: "Flask Web Framework",
      sk4: "WordPress Development",
      sk5: "Raspberry Pi & Microcontroller Systems",
      sk6: "Internet of Things (IoT) & Smart Systems",
      sk7: "Electronic Circuit Repair & Troubleshooting",
      sk8: "Environmental Sensors & Actuators",
      sk9: "Linux Operating Systems",
      sk10: "Computer Networking (Network+)",
      sk11: "Routing & Switching (CCNA)",
      sk12: "Technical Teaching & Mentorship",
      lvlAdv: "Instructor",
      lvlExp: "Practical",
      lvlPro: "Proficient",
      lvlPro2: "Proficient",
      lvlExp2: "Hands-On",
      lvlExp3: "Developer",
      lvlCert: "Certified",
      lvlExp4: "Practical",
      lvlPro3: "Proficient",
      lvlBasic: "Foundational",
      lvlBasic2: "Foundational",
      lvlAct: "Active",
      expEyebrow: "CAREER & PRACTICAL EXPERIENCE",
      expTitle: "Development, Instruction & Engineering Experience",
      exp1Date: "ACTIVE ROLE",
      exp1Org: "Hardware & Software Integration",
      exp1Role: "IoT Developer",
      exp1B1: "Designed and built automated Raspberry Pi and microcontroller-based IoT prototypes, including a smart hydroponic greenhouse controller and an R&D proposal for canal water-flow telemetry.",
      exp1B2: "Built Python/Flask monitoring interfaces and sensor feedback loops combining environmental sensing, relay actuation, and remote logging.",
      exp2Date: "TEACHING & MENTORSHIP",
      exp2Org: "Programming Education",
      exp2Role: "Python Programming Instructor",
      exp2B1: "Teaching core Python syntax, problem-solving, and structured programming concepts to learners through practical exercises.",
      exp2B2: "Guiding students to transition from fundamentals into real-world scripting, web backends, and hardware automation.",
      exp3Date: "2023 — CERTIFIED",
      exp3Org: "Electronics & PCB Diagnostics",
      exp3Role: "Electronic Circuit Repair & Troubleshooting",
      exp3B1: "Completed 220 hours of combined international (QAL) and domestic (Pishtaz Electronic) practical training in Repair Engineering of Electronics.",
      exp3B2: "Hands-on fault diagnosis, multimeter/oscilloscope testing, and component-level circuit repair.",
      certEyebrow: "VERIFIED CREDENTIALS & TRAINING",
      certMainTitle: "Certificates & Courses (2)",
      certSubDesc: "International and domestic certifications in Electronic Circuit Repair Engineering. Click any certificate box below to inspect the full-resolution certificate image.",
      btnDownloadImg: "Download Image",
      btnDownloadFile: "Download Certificate",
      eduEyebrow: "ACADEMIC BACKGROUND",
      eduTitle: "Education",
      edu1Date: "2026 – Present",
      edu1Deg: "Master of Science (M.Sc.) in Software Engineering",
      edu1Uni: "Islamic Azad University",
      edu1Desc: "Currently pursuing postgraduate studies focused on software architecture, Linux environments, and smart IoT hardware-software integration.",
      edu2Date: "2023 – 2025",
      edu2Deg: "Bachelor of Science (B.Sc.) in Computer Engineering",
      edu2Uni: "Islamic Azad University",
      edu2Desc: "Completed undergraduate engineering studies covering software design, operating systems, computer networks, and embedded IoT systems.",
      edu3Date: "2021 – 2023",
      edu3Deg: "Associate Degree (A.Sc.) in Computer Engineering",
      edu3Uni: "Islamic Azad University",
      edu3Desc: "Foundational coursework in structured programming, digital logic, computer hardware fundamentals, and database systems.",
      langEyebrow: "COMMUNICATION",
      langTitle: "Languages",
      langFaName: "Persian",
      langFaLevel: "Native",
      langEnName: "English",
      langEnLevel: "Working & Academic Proficiency",
      collabTitle: "Open to IoT & Software Collaborations",
      collabDesc: "Available for smart IoT system development, Raspberry Pi & Python projects, custom web engineering, and technical instruction worldwide.",
      cntEyebrow: "GET IN TOUCH",
      cntTitle: "Direct Contact & Social Channels",
      cntDesc: "Open to professional opportunities, IoT & software collaborations, Python instruction, and connecting with engineers in software and electronics.",
      cntPhoneLabel: "Phone",
      cntEmailLabel: "Official Email",
      cntLinkedinLabel: "LinkedIn Profile",
      cntTgLabel: "Telegram",
      cntInstaLabel: "Instagram",
      cntGithubLabel: "GitHub",
      chatNamePlaceholder: "Your full name...",
      chatPhonePlaceholder: "Phone number (e.g. 09123456789)",
      footerCopy: "© 2026 Ariya Alizadeh — Software Engineering, Electronics & IoT Portfolio. All rights reserved.",
      backTop: "Back to Top ↑",
      chatName: "Ariya Alizadeh",
      chatDesk: "Direct Desk • Online",
      chatWelcome: "Hello! 👋 Enter your name and phone number, choose one of the 4 topics below, and send your message directly to Ariya.",
      chatNow: "Now",
      chip1: "🌱 IoT & Smart Greenhouse Project",
      chip2: "🐍 Python Programming Instruction",
      chip3: "🔧 Electronics & Circuit Repair",
      chatPlaceholder: "Write your message to Ariya...",
      chatBtnText: "Message Ariya"
    },
    fa: {
      brandName: "آریا علیزاده",
      brandSub: "دانشجوی ارشد مهندسی نرم‌افزار",
      navProjects: "پروژه‌ها",
      navSkills: "مهارت‌ها",
      navExperience: "سوابق",
      navCertificates: "گواهینامه‌ها",
      navEducation: "تحصیلات",
      navContact: "تماس",
      heroEyebrow: "SOFTWARE ENGINEERING • IoT • ELECTRONICS",
      heroName: "آریا علیزاده",
      heroDegree: "دانشجوی کارشناسی ارشد مهندسی نرم‌افزار",
      heroRole: "توسعه‌دهنده نرم‌افزار | توسعه‌دهنده IoT | متخصص الکترونیک",
      heroBio: "دانشجوی کارشناسی ارشد مهندسی نرم‌افزار با پیشینه فنی قوی در الکترونیک، برنامه‌نویسی، لینوکس و اینترنت اشیا (IoT). دارای گواهینامه‌های بین‌المللی و داخلی تعمیرات مدارهای الکترونیکی، متخصص در پایتون، رزبری پای، میکروپایتون و سیستم‌های هوشمند خودکار.",
      btnExplore: "مشاهده پروژه‌ها",
      btnDownloadCV: "دانلود رزومه",
      btnDirectMsg: "پیام مستقیم",
      telemetryTitle: "تله‌متری زنده سیستم و IoT",
      tKey1: "حوزه فعال",
      tVal1: "اینترنت اشیا، هوش مصنوعی و طراحی وب",
      tKey2: "هسته پردازشی",
      tVal2: "رزبری پای و پایتون",
      tKey3: "حوزه تمرکز",
      tVal3: "AIoT (هوش مصنوعی و اینترنت اشیا)",
      statLbl1: "آموزش تخصصی",
      statLbl2: "وضعیت سیستم",
      statVal2: "آنلاین",
      pageTitle: "آریا علیزاده | پورتفولیو مهندسی نرم‌افزار، الکترونیک، IoT و طراحی وب",
      pageDesc: "پورتفولیوی تخصصی آریا علیزاده — دانشجوی ارشد مهندسی نرم‌افزار، توسعه‌دهنده اینترنت اشیا، مدرس پایتون، توسعه‌دهنده فرانت‌اند و متخصص تعمیرات مدارهای الکترونیکی.",
      statHoursNum: "۲۲۰ ساعت",
      statHoursLabel: "آموزش تخصصی دارای مدرک",
      statHoursSub: "QAL انگلستان (۱۲۰ ساعت) و پیشتاز الکترونیک (۱۰۰ ساعت)",
      statEduNum: "ارشد",
      statEduLabel: "دانشجوی مهندسی نرم‌افزار",
      statEduSub: "دارای مدارک کارشناسی و کاردانی مهندسی کامپیوتر",
      statShowcaseNum: "۶",
      statShowcaseLabel: "پروژه مستندشده در پورتفولیو",
      statShowcaseSub: "۳ پروژه سخت‌افزار و IoT + ۳ فروشگاه اینترنتی",
      projEyebrow: "نمونه‌کارها",
      projTitle: "پروژه‌های منتخب",
      p1Badge: "رزبری پای • گلخانه و آبیاری هوشمند",
      p1Status: "نمونه اولیه / در حال توسعه",
      p1Title: "گلخانه هیدروپونیک و سامانه هوشمند آبیاری",
      p1Short: "نمونه اولیه آبیاری هوشمند مبتنی بر Raspberry Pi با عملکرد آفلاین؛ توسعه رابط تحت وب و Wi-Fi در فاز بعدی.",
      p2Badge: "تله‌متری • مدیریت آب",
      p2Status: "پروپوزال پژوهشی",
      p2Title: "سامانه پایش آنلاین دبی کانال‌های آبیاری",
      p2Short: "پروپوزال مرحله پیش‌رشد سامانه پایش آنلاین دبی کانال‌های آبیاری با سنسور التراسونیک و تغذیه خورشیدی.",
      p3Badge: "ESP32 • پایش هوشمند انرژی",
      p3Status: "نمونه اولیه شخصی",
      p3Title: "سیستم هوشمند مانیتورینگ مصرف انرژی (ESP32)",
      p3Short: "نمونه اولیه اندازه‌گیری غیرتماسی جریان AC و kWh همراه با داشبورد وب کاملاً آفلاین.",
      webCatLabel: "فروشگاه اینترنتی / توسعه فرانت‌اند",
      webStatusLabel: "دموی فرانت‌اند تکمیل‌شده",
      w1Title: "mr.teechnology — فروشگاه محصولات آرایشی و زیبایی",
      w1Short: "دموی استاتیک Front-End فروشگاه لوازم آرایشی (HTML/CSS/JS و LocalStorage؛ بدون بک‌اند و درگاه پرداخت واقعی) شامل دسته‌بندی محصولات، سبد خرید تعاملی و صفحات کاربری آزمایشی.",
      w1AriaLive: "مشاهده وب‌سایت فروشگاه محصولات آرایشی mr.teechnology",
      w2Title: "mr.teechnology — فروشگاه تجهیزات کامپیوتری و گیمینگ",
      w2Short: "دموی استاتیک Front-End فروشگاه تجهیزات دیجیتال و گیمینگ (HTML/CSS/JS و LocalStorage؛ بدون بک‌اند و درگاه پرداخت واقعی) شامل فیلتر محصولات، جزئیات کالا و سبد خرید آزمایشی.",
      w2AriaLive: "مشاهده وب‌سایت فروشگاه تجهیزات کامپیوتری و گیمینگ mr.teechnology",
      w3Title: "mr.teechnology — فروشگاه عطر و ادکلن لوکس",
      w3Short: "دموی استاتیک Front-End فروشگاه عطر و ادکلن لوکس (HTML/CSS/JS و LocalStorage؛ بدون بک‌اند و درگاه پرداخت واقعی) شامل هرم بویایی تعاملی، فیلتر محصولات و صفحات جزئیات عطر.",
      w3AriaLive: "مشاهده وب‌سایت فروشگاه عطر و ادکلن لوکس mr.teechnology",
      btnVisitLive: "مشاهده وب‌سایت",
      btnViewDetails: "مشاهده جزئیات",
      btnClose: "بستن",
      btnDownloadProjectPdf: "دانلود فایل PDF پروژه",
      domEyebrow: "حوزه‌های تخصصی مهندسی و فنی",
      dom1Title: "اینترنت اشیا و سیستم‌های توکار",
      dom1Desc: "طراحی معماری‌های هوشمند مبتنی بر رزبری پای، میکروکنترلرها، میکروپایتون، رله‌ها و حلقه‌های کنترل خودکار سنسورها.",
      dom2Title: "الکترونیک و تعمیرات مدار",
      dom2Desc: "عیب‌یابی تخصصی سخت‌افزار، تعمیرات بردهای الکترونیکی در سطح قطعه و تحلیل مدار با مدارک معتبر بین‌المللی و داخلی.",
      dom3Title: "توسعه پایتون و وب",
      dom3Desc: "توسعه سرویس‌های بک‌اند پایتون با فریم‌ورک Flask، طراحی سایت با وردپرس و پیاده‌سازی رابط‌های تله‌متری.",
      dom4Title: "لینوکس و شبکه‌های کامپیوتری",
      dom4Desc: "مدیریت سیستم‌عامل لینوکس، راه‌اندازی سرویس‌ها روی بردهای توکار و آشنایی با مفاهیم شبکه در سطح Network+ و CCNA.",
      skillEyebrow: "توانمندی‌های فنی",
      skillTitle: "مهارت‌های برنامه‌نویسی، الکترونیک و سیستم‌ها",
      skillCat1: "برنامه‌نویسی و توسعه وب",
      skillCat2: "سخت‌افزار، الکترونیک و IoT",
      skillCat3: "سیستم‌عامل و شبکه",
      sk1: "برنامه‌نویسی و تدریس پایتون (Python)",
      sk2: "میکروپایتون (MicroPython)",
      sk3: "فریم‌ورک وب فلسک (Flask)",
      sk4: "توسعه وب‌سایت با وردپرس (WordPress)",
      sk5: "رزبری پای و میکروکنترلرها",
      sk6: "اینترنت اشیا (IoT) و سیستم‌های هوشمند",
      sk7: "تعمیرات و عیب‌یابی مدارهای الکترونیکی",
      sk8: "سنسورهای محیطی و عملگرها",
      sk9: "سیستم‌عامل لینوکس (Linux)",
      sk10: "مبانی شبکه (+Network)",
      sk11: "مسیریابی و سوئیچینگ (CCNA)",
      sk12: "تدریس فنی و راهنمایی هنرجویان",
      lvlAdv: "مدرس",
      lvlExp: "عملی",
      lvlPro: "مسلط",
      lvlPro2: "مسلط",
      lvlExp2: "عملی",
      lvlExp3: "توسعه‌دهنده",
      lvlCert: "دارای مدرک",
      lvlExp4: "کاربردی",
      lvlPro3: "مسلط",
      lvlBasic: "مقدماتی",
      lvlBasic2: "مقدماتی",
      lvlAct: "فعال",
      expEyebrow: "سوابق کاری و اجرایی",
      expTitle: "تجربیات توسعه، تدریس و مهندسی",
      exp1Date: "فعالیت مستمر",
      exp1Org: "یکپارچه‌سازی سخت‌افزار و نرم‌افزار",
      exp1Role: "توسعه‌دهنده سیستم‌های IoT",
      exp1B1: "طراحی و ساخت نمونه‌های اولیه سیستم‌های IoT مبتنی بر رزبری پای و میکروکنترلر شامل گلخانه هیدروپونیک هوشمند و تدوین پروپوزال سامانه پایش دبی کانال‌های آبیاری.",
      exp1B2: "توسعه رابط‌های پایش تحت وب با Python/Flask و حلقه‌های کنترل سنسور و رله با قابلیت ثبت داده‌ها.",
      exp2Date: "آموزش و منتورینگ",
      exp2Org: "آموزش برنامه‌نویسی",
      exp2Role: "مدرس برنامه‌نویسی پایتون",
      exp2B1: "آموزش مفاهیم پایه تا پیشرفته پایتون، حل مسئله و تفکر الگوریتمی به هنرجویان با تمرین‌های عملی.",
      exp2B2: "هدایت دانشجویان برای ورود به پروژه‌های واقعی اسکریپت‌نویسی، بک‌اند وب و اتوماسیون سخت‌افزاری.",
      exp3Date: "۲۰۲۳ — دارای مدرک",
      exp3Org: "الکترونیک و عیب‌یابی PCB",
      exp3Role: "متخصص تعمیرات و عیب‌یابی مدارهای الکترونیکی",
      exp3B1: "گذراندن ۲۲۰ ساعت دوره تخصصی بین‌المللی (QAL) و داخلی (پیشتاز الکترونیک) در مهندسی تعمیرات مدارهای الکترونیکی.",
      exp3B2: "عیب‌یابی عملی بردها، تست قطعات و تعمیرات تخصصی مدارهای الکترونیکی.",
      certEyebrow: "مدارک معتبر و دوره‌های تخصصی",
      certMainTitle: "گواهینامه‌ها و دوره‌ها (۲)",
      certSubDesc: "گواهینامه‌های بین‌المللی و داخلی در زمینه مهندسی تعمیرات مدارهای الکترونیکی. برای مشاهده تصویر کامل مدرک روی هر باکس کلیک کنید.",
      btnDownloadImg: "دانلود تصویر",
      btnDownloadFile: "دانلود گواهینامه",
      eduEyebrow: "سوابق تحصیلی",
      eduTitle: "تحصیلات دانشگاهی",
      edu1Date: "۲۰۲۶ – تاکنون",
      edu1Deg: "کارشناسی ارشد مهندسی نرم‌افزار",
      edu1Uni: "دانشگاه آزاد اسلامی",
      edu1Desc: "در حال تحصیل در مقطع کارشناسی ارشد با تمرکز بر معماری نرم‌افزار، محیط‌های لینوکسی و یکپارچه‌سازی سیستم‌های هوشمند IoT.",
      edu2Date: "۲۰۲۳ – ۲۰۲۵",
      edu2Deg: "کارشناسی مهندسی کامپیوتر",
      edu2Uni: "دانشگاه آزاد اسلامی",
      edu2Desc: "اتمام مقطع کارشناسی مهندسی کامپیوتر شامل طراحی نرم‌افزار، سیستم‌های عامل، شبکه‌های کامپیوتری و سیستم‌های توکار.",
      edu3Date: "۲۰۲۱ – ۲۰۲۳",
      edu3Deg: "کاردانی مهندسی کامپیوتر",
      edu3Uni: "دانشگاه آزاد اسلامی",
      edu3Desc: "گذراندن دروس پایه برنامه‌نویسی ساخت‌یافته، مدارهای منطقی، مبانی سخت‌افزار کامپیوتر و پایگاه داده.",
      langEyebrow: "مهارت‌های ارتباطی",
      langTitle: "زبان‌ها",
      langFaName: "فارسی",
      langFaLevel: "زبان مادری",
      langEnName: "انگلیسی",
      langEnLevel: "تسلط کاری علمی",
      collabTitle: "آماده همکاری در پروژه‌های IoT و نرم‌افزار",
      collabDesc: "آماده همکاری در توسعه سیستم‌های هوشمند اینترنت اشیا، پروژه‌های رزبری پای و پایتون، طراحی سایت اختصاصی و تدریس فنی.",
      cntEyebrow: "ارتباط مستقیم",
      cntTitle: "راه‌های ارتباطی و شبکه‌های اجتماعی",
      cntDesc: "آماده همکاری در پروژه‌های نرم‌افزاری و IoT، آموزش پایتون و تبادل نظر فنی با متخصصین نرم‌افزار و الکترونیک.",
      cntPhoneLabel: "شماره تماس",
      cntEmailLabel: "ایمیل رسمی",
      cntLinkedinLabel: "پروفایل لینکدین",
      cntTgLabel: "تلگرام",
      cntInstaLabel: "اینستاگرام",
      cntGithubLabel: "گیت‌هاب",
      chatNamePlaceholder: "نام و نام خانوادگی شما...",
      chatPhonePlaceholder: "شماره تماس (مثلاً 09123456789)",
      footerCopy: "© ۲۰۲۶ آریا علیزاده — پورتفولیو مهندسی نرم‌افزار، الکترونیک و اینترنت اشیا. تمامی حقوق محفوظ است.",
      backTop: "بازگشت به بالا ↑",
      chatName: "آریا علیزاده",
      chatDesk: "پاسخگوی مستقیم • آنلاین",
      chatWelcome: "سلام! 👋 برای شروع گفت‌وگو، نام و شماره تماس خود را وارد کرده و یکی از ۴ موضوع زیر را انتخاب کنید.",
      chatNow: "هم‌اکنون",
      chip1: "🌱 پروژه IoT و گلخانه هوشمند",
      chip2: "🐍 آموزش برنامه‌نویسی پایتون",
      chip3: "🔧 تعمیرات مدارهای الکترونیکی",
      chatPlaceholder: "پیام خود را برای آریا بنویسید...",
      chatBtnText: "ارتباط با آریا"
    }
  };

  const PROJECTS_DATA = {
    greenhouse: {
      badgeEn: "Raspberry Pi • Smart Agriculture IoT (Prototype / In Development)",
      badgeFa: "رزبری پای • گلخانه و آبیاری هوشمند (نمونه اولیه / در حال توسعه)",
      titleEn: "Smart Hydroponic Greenhouse & Smart Irrigation System",
      titleFa: "گلخانه هیدروپونیک و سامانه هوشمند آبیاری (Smart Irrigation System)",
      descEn: "An automated indoor hydroponic greenhouse and smart irrigation controller built around a Raspberry Pi central processor. Continuously monitors soil moisture, ambient temperature, and humidity to automatically actuate water pumps, ultrasonic cold-mist humidifiers, grow lights, and exhaust cooling fans — operating reliably even without an internet connection.",
      descFa: "سامانه هوشمند آبیاری و گلخانه هیدروپونیک خودکار مبتنی بر کنترلر مرکزی Raspberry Pi که با پایش مداوم رطوبت خاک، دما و رطوبت هوا، عملیات آبیاری، بخارساز سرد التراسونیک، نورپردازی رشد و تهویه را به‌صورت هوشمند و کاملاً مستقل از اینترنت مدیریت می‌کند.",
      bulletsEn: [
        "<strong>Automated Soil Moisture Irrigation:</strong> Triggers the water pump via relay/driver circuitry whenever substrate moisture drops below the target threshold.",
        "<strong>Offline-Capable Operation:</strong> All core irrigation and climate control decisions execute locally on the Raspberry Pi without relying on cloud connectivity.",
        "<strong>Ultrasonic Cold-Mist &amp; Microclimate Control:</strong> Regulates canopy humidity, full-spectrum LED grow lights, and exhaust cooling fans in real time.",
        "<strong>Web Monitoring Interface:</strong> Provides Wi-Fi access and a Python/Flask dashboard for remote status inspection and future multi-zone solar expansion."
      ],
      bulletsFa: [
        "<strong>سیستم آبیاری خودکار مبتنی بر رطوبت خاک:</strong> فعال‌سازی و توقف خودکار پمپ آب از طریق مدار رله/درایور بر اساس میزان رطوبت بستر گیاه.",
        "<strong>عملکرد کاملاً مستقل از اینترنت:</strong> پردازش داده‌ها و تصمیم‌گیری آبیاری به‌صورت محلی روی Raspberry Pi انجام شده و با قطع اینترنت متوقف نمی‌شود.",
        "<strong>تولید رطوبت سرد و کنترل اقلیم:</strong> مدیریت بخارساز سرد التراسونیک، نورپردازی رشد و فن‌های تهویه بر اساس حسگرهای دما و رطوبت هوا.",
        "<strong>رابط کاربری تحت وب و قابلیت توسعه:</strong> امکان نظارت از طریق Wi-Fi و داشبورد Python/Flask با معماری آماده ارتقا به چندین گلدان و تغذیه خورشیدی."
      ],
      tagsEn: ["Raspberry Pi", "Python / Flask", "Soil Moisture Sensor", "Ultrasonic Mist", "Relay Control", "Smart Agriculture"],
      tagsFa: ["Raspberry Pi", "Python / Flask", "حسگر رطوبت خاک", "بخارساز التراسونیک", "مدار رله", "کشاورزی هوشمند"],
      images: [
        "assets/img/smart-greenhouse-irrigation.jpg",
        "assets/img/greenhouse-1.jpg",
        "assets/img/greenhouse-2.jpg",
        "assets/img/greenhouse-3.jpg"
      ],
      pdf: "assets/docs/smart-greenhouse-irrigation-system.pdf"
    },
    irrigation: {
      badgeEn: "Telemetry • Water Resources IoT (Pre-Incubation R&D Proposal)",
      badgeFa: "تله‌متری • مدیریت منابع آب (پروپوزال پژوهشی پیش‌رشد)",
      titleEn: "Online Flow Rate Monitoring System for Small Irrigation Canals",
      titleFa: "سامانه پایش آنلاین دبی در کانال‌های آبیاری با سنسور سطح و ارتباط بی‌سیم",
      descEn: "A solar-powered IoT hydrological telemetry node designed for real-time discharge (flow rate) and water-level monitoring in agricultural irrigation canals. Combines an industrial waterproof ultrasonic transducer (JSN-SR04T) with ambient temperature speed-of-sound compensation and calibrated throatless flume hydraulics.",
      descFa: "سامانه بومی و کم‌هزینه پایش برخط دبی و ارتفاع آب در کانال‌های آبیاری کشاورزی مبتنی بر اینترنت اشیا، سنسور التراسونیک ضدآب صنعتی (JSN-SR04T)، جبران‌سازی دمایی سرعت صوت و مقطع هیدرولیکی کالیبره‌شده.",
      bulletsEn: [
        "<strong>Non-Contact Ultrasonic Level &amp; Discharge (Q):</strong> Applies calibrated hydraulic rating curves (Q = a·H^b) with digital moving-average and outlier filtering.",
        "<strong>Real-Time Thermal Compensation:</strong> Adjusts acoustic velocity dynamically via DHT11/DS18B20 temperature sensing for high field accuracy.",
        "<strong>Off-Grid Solar Autonomy:</strong> Powered by a 5–10W photovoltaic panel, 18650 Li-Ion battery pack, MOSFET sensor switching, and ESP32 Deep Sleep (>48h autonomy).",
        "<strong>Wireless Telemetry &amp; Dashboards:</strong> Transmits live flow rate, depth, cumulative volume, and battery status via Wi-Fi/GSM (MQTT/HTTP) to ThingsBoard and mobile apps."
      ],
      bulletsFa: [
        "<strong>اندازه‌گیری غیرتماسی دبی و ارتفاع آب:</strong> محاسبه لحظه‌ای دبی (Q = a·H^b) روی میکروکنترلر همراه با فیلتر میانگین متحرک و حذف مقادیر پرت.",
        "<strong>جبران‌سازی دمایی سرعت صوت:</strong> تصحیح لحظه‌ای سرعت صوت در هوا با سنسور دما (DHT11 / DS18B20) جهت حذف خطای تغییرات دمای محیط.",
        "<strong>تغذیه خورشیدی خودکفا (بیش از ۴۸ ساعت):</strong> مجهز به پنل خورشیدی، باتری لیتیومی ۱۸۶۵۰، سوئیچ ماسفت تغذیه سنسور و حالت خواب عمیق (Deep Sleep).",
        "<strong>تله‌متری بی‌سیم و داشبورد پایش:</strong> ارسال لحظه‌ای دبی، عمق و حجم تجمعی از طریق Wi-Fi / GSM (پروتکل MQTT/HTTP) به داشبورد تحت وب و اپلیکیشن اندروید."
      ],
      tagsEn: ["ESP32", "JSN-SR04T Ultrasonic", "Solar & Li-Ion", "MQTT / HTTP", "SIM800L / Wi-Fi", "AgriTech"],
      tagsFa: ["ESP32", "سنسور JSN-SR04T", "تغذیه خورشیدی", "MQTT / HTTP", "SIM800L / Wi-Fi", "هیدرولیک و IoT"],
      images: [
        "assets/img/irrigation-flow-monitor.png"
      ],
      pdf: "assets/docs/irrigation-canal-flow-monitoring-proposal.pdf"
    },
    energy: {
      badgeEn: "ESP32 • Embedded Energy IoT (Personal Prototype)",
      badgeFa: "ESP32 • پایش هوشمند مصرف انرژی (نمونه اولیه شخصی)",
      titleEn: "Smart Real-Time Energy Consumption Monitoring System (ESP32)",
      titleFa: "سیستم هوشمند مانیتورینگ و پایش لحظه‌ای مصرف انرژی (ESP32)",
      descEn: "A safe, low-cost, completely offline AC electrical energy monitoring prototype engineered around an ESP32 DevKit and a non-invasive SCT-013-000 (100A/50mA) clamp current transformer. Samples 10 full 50Hz AC cycles every second to compute accurate RMS current, apparent power, cumulative kWh, and live electricity costs.",
      descFa: "سیستم ایمن، کم‌هزینه و کاملاً مستقل (آفلاین) برای اندازه‌گیری غیرتماسی جریان برق ۲۲۰ ولت و پایش لحظه‌ای مصرف انرژی با میکروکنترلر ESP32 و سنسور کلمپی SCT-013-000 بدون نیاز به قطع یا دستکاری سیم‌کشی.",
      bulletsEn: [
        "<strong>Full Galvanic Isolation &amp; Safety:</strong> Non-invasive inductive clamp sensing with precision burden resistor and 1.65V DC offset analog signal conditioning.",
        "<strong>Zero-Dependency Local Web Dashboard:</strong> Hosted directly on ESP32 internal memory via mDNS (http://energy.local) with live charts — zero internet required.",
        "<strong>Persistent Storage &amp; CSV Export:</strong> Logs minute-average history to LittleFS (downloadable log.csv) and preserves cumulative kWh in NVS across power cuts.",
        "<strong>Flexible Calibration &amp; Live Tariff:</strong> Eliminates near-zero noise floor and supports reference-load calibration and real-time electricity tariff updates."
      ],
      bulletsFa: [
        "<strong>ایمنی و ایزولاسیون کامل:</strong> اندازه‌گیری القایی غیرتماسی با مدار تطبیق سیگنال آنالوگ و بایاس ۱.۶۵ ولت بدون تماس مستقیم با برق شهری.",
        "<strong>داشبورد تحلیلی کاملاً آفلاین:</strong> میزبانی کامل رابط گرافیکی و نمودارهای زنده جریان، توان و هزینه روی حافظه داخلی ESP32 با دسترسی mDNS.",
        "<strong>ذخیره‌سازی پایدار و خروجی اکسل:</strong> ثبت تاریخچه در سیستم فایل LittleFS با امکان دانلود مستقیم log.csv و حفظ انرژی تجمعی (kWh) در حافظه NVS پس از قطع برق.",
        "<strong>کالیبراسیون منعطف و تعرفه زنده:</strong> حذف نویز جریان‌های نزدیک به صفر، قابلیت تنظیم تعرفه برق در لحظه و معماری ماژولار آماده ارتقا به سه‌فاز و MQTT."
      ],
      tagsEn: ["ESP32 DevKit", "Embedded Firmware", "SCT-013-000", "LittleFS & NVS", "mDNS Embedded Web", "RMS DSP"],
      tagsFa: ["ESP32 DevKit", "فریمور توکار", "SCT-013-000", "LittleFS & NVS", "وب‌سرور داخلی", "پردازش سیگنال RMS"],
      images: [
        "assets/img/esp32-energy-monitor.png"
      ],
      pdf: "assets/docs/esp32-energy-monitoring-case-study.pdf"
    },
    cosmetics: {
      badgeEn: "E-Commerce / Front-End Development • Completed Front-End Demo",
      badgeFa: "فروشگاه اینترنتی / توسعه فرانت‌اند • دموی تکمیل‌شده",
      titleEn: "mr.teechnology — Beauty & Cosmetics Store",
      titleFa: "mr.teechnology — فروشگاه محصولات آرایشی و زیبایی",
      descEn: "A modern cosmetics e-commerce website featuring product collections, category navigation, interactive shopping cart, user account interfaces, and a responsive shopping experience. All shopping cart, wishlist, demo checkout, and account interactions operate locally in the browser as a static front-end showcase.",
      descFa: "طراحی و توسعه فروشگاه اینترنتی محصولات آرایشی با دسته‌بندی محصولات، صفحات اختصاصی کالا، سبد خرید تعاملی و رابط کاربری واکنش‌گرا. تمامی فرآیندهای سبد خرید، لیست علاقه‌مندی‌ها، حساب کاربری و تسویه حساب به‌صورت نمایشی و محلی در مرورگر اجرا می‌شوند.",
      bulletsEn: [
        "<strong>Multi-Page Storefront Architecture:</strong> 11 responsive Persian RTL pages including homepage, product catalog, dedicated product detail pages, wishlist, cart, demo checkout, login/register, and user profile.",
        "<strong>Persistent Browser State:</strong> Modular vanilla JavaScript state layer (localStorage + sessionStorage + window.name) preserving cart, wishlist, and demo sessions across page reloads.",
        "<strong>Transparent Static Scope:</strong> Front-end e-commerce demonstration without server-side authentication or live bank payment processing."
      ],
      bulletsFa: [
        "<strong>معماری چندصفحه‌ای فروشگاه:</strong> ۱۱ صفحه راست‌به‌چپ و واکنش‌گرا شامل صفحه اصلی، کاتالوگ و فیلتر محصولات، جزئیات کالا، علاقه‌مندی‌ها، سبد خرید، تسویه آزمایشی و پروفایل کاربری.",
        "<strong>ذخیره‌سازی پایدار سمت کاربر:</strong> معماری ماژولار جاوااسکریپت با نگهداری وضعیت سبد خرید و علاقه‌مندی‌ها در حافظه مرورگر پس از رفرش صفحه.",
        "<strong>شفافیت عملکرد استاتیک:</strong> دموی کامل فرانت‌اند بدون بک‌اند سمت سرور یا درگاه پرداخت بانکی واقعی."
      ],
      tagsEn: ["HTML5", "CSS3", "Vanilla JavaScript", "E-Commerce UI", "RTL Responsive", "Static Front-End"],
      tagsFa: ["HTML5", "CSS3", "Vanilla JavaScript", "رابط فروشگاهی", "راست‌به‌چپ واکنش‌گرا", "فرانت‌اند استاتیک"],
      images: ["assets/projects/project-cosmetics.jpg"],
      liveKey: "cosmetics",
      pdf: ""
    },
    technology: {
      badgeEn: "E-Commerce / Front-End Development • Completed Front-End Demo",
      badgeFa: "فروشگاه اینترنتی / توسعه فرانت‌اند • دموی تکمیل‌شده",
      titleEn: "mr.teechnology — Computer & Gaming Store",
      titleFa: "mr.teechnology — فروشگاه تجهیزات کامپیوتری و گیمینگ",
      descEn: "A modern technology and gaming e-commerce interface featuring computer hardware, gaming accessories, product categories, product details, shopping cart, and interactive user account functionality. Built purely with static HTML5, CSS3, and JavaScript for independent deployment.",
      descFa: "طراحی و توسعه فروشگاه اینترنتی تجهیزات کامپیوتری و گیمینگ با دسته‌بندی محصولات، صفحات جزئیات کالا، جست‌وجو و فیلتر محصولات و سبد خرید تعاملی. این پروژه به‌صورت کاملاً استاتیک و مستقل پیاده‌سازی شده است.",
      bulletsEn: [
        "<strong>Comprehensive Hardware &amp; Gaming Catalog:</strong> 19 responsive Persian RTL pages spanning laptops, monitors, mechanical keyboards, gaming mice, headsets, coolers, power supplies, and NVMe storage.",
        "<strong>Real-Time Search, Filtering &amp; Cart Drawer:</strong> Live Persian/Arabic text normalization in search, multi-filter category pages, synchronized slide-out cart drawer, wishlist, and demo order tracking.",
        "<strong>Transparent Static Scope:</strong> All user account, checkout, and order tracking actions run locally in browser storage with no live server or payment gateway."
      ],
      bulletsFa: [
        "<strong>کاتالوگ جامع سخت‌افزار و گیمینگ:</strong> ۱۹ صفحه واکنش‌گرا شامل لپ‌تاپ، مانیتور، کیبورد مکانیکال، ماوس، هدست و قطعات کامپیوتری با جزئیات کامل کالا.",
        "<strong>جست‌وجو، فیلتر و سبد خرید کشویی:</strong> جست‌وجوی هوشمند با نرمال‌سازی حروف فارسی/عربی، فیلتر دسته‌بندی‌ها، سبد خرید کشویی همگام و پیگیری سفارش نمایشی.",
        "<strong>شفافیت عملکرد استاتیک:</strong> تمامی فرآیندهای ورود، سبد خرید و ثبت سفارش صرفاً به‌صورت محلی و آزمایشی در مرورگر اجرا می‌شوند."
      ],
      tagsEn: ["HTML5", "CSS3", "JavaScript", "Product Filtering", "Cart Drawer", "Static Front-End"],
      tagsFa: ["HTML5", "CSS3", "JavaScript", "جست‌وجو و فیلتر", "سبد خرید کشویی", "فرانت‌اند استاتیک"],
      images: ["assets/projects/project-technology.jpg"],
      liveKey: "technology",
      pdf: ""
    },
    perfume: {
      badgeEn: "E-Commerce / Front-End Development • Completed Front-End Demo",
      badgeFa: "فروشگاه اینترنتی / توسعه فرانت‌اند • دموی تکمیل‌شده",
      titleEn: "mr.teechnology — Luxury Perfume Store",
      titleFa: "mr.teechnology — فروشگاه عطر و ادکلن لوکس",
      descEn: "A luxury fragrance e-commerce website featuring premium perfume collections, interactive fragrance pyramids, product filtering, detailed product pages, and an elegant shopping experience. Designed as an independently deployable static front-end application.",
      descFa: "طراحی و توسعه فروشگاه اینترنتی عطر و ادکلن لوکس با رابط کاربری اختصاصی، هرم بویایی تعاملی، فیلتر محصولات و صفحات جزئیات عطر. این پروژه به‌صورت استاتیک و آماده میزبانی مستقل طراحی شده است.",
      bulletsEn: [
        "<strong>Interactive Fragrance Pyramid &amp; Filters:</strong> Top, heart, and base scent note breakdowns, volume selector, brand/scent/budget filters, and curated luxury perfume detail pages.",
        "<strong>Luxury Persian RTL Storefront:</strong> 7 custom pages covering hero showcase carousel, shop catalog, product details, cart with demo discount codes, account/wishlist, about, and consultation contact.",
        "<strong>Transparent Static Scope:</strong> Browser-local persistence for cart, wishlist, and demo checkout without external backend or live payment integration."
      ],
      bulletsFa: [
        "<strong>هرم بویایی تعاملی و فیلتر پیشرفته:</strong> نمایش نت‌های آغازین، میانی و پایه، انتخاب حجم، فیلتر بر اساس برند، طبع رایحه و سقف بودجه در صفحات اختصاصی عطر.",
        "<strong>رابط کاربری لوکس و راست‌به‌چپ:</strong> ۷ صفحه اختصاصی شامل اسلایدر اصلی، فروشگاه، جزئیات عطر، سبد خرید با کد تخفیف نمایشی، حساب کاربری و مشاوره خرید.",
        "<strong>شفافیت عملکرد استاتیک:</strong> ذخیره‌سازی محلی سبد خرید و علاقه‌مندی‌ها در مرورگر بدون احراز هویت سمت سرور یا درگاه پرداخت واقعی."
      ],
      tagsEn: ["HTML5", "CSS3", "Vanilla JavaScript", "Fragrance Pyramid", "Luxury UI", "Static Front-End"],
      tagsFa: ["HTML5", "CSS3", "Vanilla JavaScript", "هرم بویایی تعاملی", "طراحی لوکس", "فرانت‌اند استاتیک"],
      images: ["assets/projects/project-perfume.jpg"],
      liveKey: "perfume",
      pdf: ""
    }
  };

  const CERT_GROUPS = [
    {
      id: "all",
      tabEn: "All Credentials (2)",
      tabFa: "همه مدارک (۲)",
      bannerTitleEn: "Repair Engineering of Electronics — International & Domestic",
      bannerTitleFa: "مهندسی تعمیرات مدارهای الکترونیکی — بین‌المللی و داخلی",
      bannerDescEn: "Certified practical training across hardware diagnostics, PCB troubleshooting, and electronic circuit repair.",
      bannerDescFa: "آموزش‌های عملی و تایید شده در زمینه عیب‌یابی سخت‌افزار، تحلیل بردها و مهندسی تعمیرات مدارهای الکترونیکی.",
      pillsEn: ["2 Certificates", "220 Total Hours", "2023"],
      pillsFa: ["۲ گواهینامه", "مجموعاً ۲۲۰ ساعت", "۱۴۰۱ / ۲۰۲۳"]
    },
    {
      id: "qal",
      tabEn: "QAL UK (1)",
      tabFa: "نهاد بین‌المللی QAL (۱)",
      bannerTitleEn: "Quality Assessment Liaison (QAL) — United Kingdom / Tehran",
      bannerTitleFa: "نهاد بین‌المللی ارزیابی کیفیت QAL انگلستان",
      bannerDescEn: "International training certificate issued upon completion of 120 hours of theoretical and practical coursework. Online verification available at qalcert.co.uk.",
      bannerDescFa: "گواهینامه بین‌المللی صادر شده پس از گذراندن ۱۲۰ ساعت آموزش تخصصی و عملی؛ قابل استعلام آنلاین در سایت رسمی qalcert.co.uk.",
      pillsEn: ["120 Hours", "ID: QAL-285485-23-29849"],
      pillsFa: ["۱۲۰ ساعت", "کد استعلام: QAL-285485-23-29849"]
    },
    {
      id: "pishtaz",
      tabEn: "Pishtaz Electronic (1)",
      tabFa: "پیشتاز الکترونیک (۱)",
      bannerTitleEn: "Pishtaz Electronic Academy (P.E)",
      bannerTitleFa: "آموزشگاه تخصصی پیشتاز الکترونیک (P.E)",
      bannerDescEn: "Domestic internship completion certificate verifying 100 hours of hands-on electronic circuit repair engineering.",
      bannerDescFa: "گواهینامه پایان دوره کارورزی به مدت ۱۰۰ ساعت در مهندسی تعمیرات مدارهای الکترونیکی.",
      pillsEn: ["100 Hours", "Internship Verified"],
      pillsFa: ["۱۰۰ ساعت", "تاییدیه کارورزی"]
    }
  ];

  const CERTIFICATES_DATA = [
    {
      id: "cert-qal-2023",
      group: "qal",
      orgEn: "Quality Assessment Liaison (QAL)",
      orgFa: "نهاد بین‌المللی QAL انگلستان",
      titleEn: "Repair Engineering of Electronics (International)",
      titleFa: "مهندسی تعمیرات مدارهای الکترونیکی (بین‌المللی)",
      descEn: "120-hour international training course held in Tehran, Iran (March 2023) covering electronic troubleshooting and repair engineering.",
      descFa: "دوره بین‌المللی ۱۲۰ ساعته برگزار شده در تهران (مارس ۲۰۲۳) شامل مباحث تئوری و عملی مهندسی تعمیرات الکترونیک.",
      verifyUrl: "https://www.qalcert.co.uk",
      verifyDisplay: "www.qalcert.co.uk",
      regCode: "QAL-285485-23-29849",
      date: "March 2023",
      duration: "120 Hours",
      img: "assets/img/cert-qal.jpg",
      file: "assets/img/cert-qal.jpg",
      tagsEn: ["QAL UK", "120 Hours", "Electronics Repair", "ID: QAL-285485-23-29849"],
      tagsFa: ["QAL انگلستان", "۱۲۰ ساعت", "تعمیرات الکترونیک", "کد: QAL-285485-23-29849"]
    },
    {
      id: "cert-pe-2023",
      group: "pishtaz",
      orgEn: "Pishtaz Electronic Academy (P.E)",
      orgFa: "پیشتاز الکترونیک (P.E)",
      titleEn: "Repair Engineering of Electronics (Internship)",
      titleFa: "دوره کارورزی مهندسی تعمیرات مدارهای الکترونیکی",
      descEn: "100-hour practical internship certificate completed on February 28, 2023 (1401/12/10) with Pishtaz Electronic Academy.",
      descFa: "گواهینامه ۱۰۰ ساعته پایان دوره کارورزی مهندسی تعمیرات مدارهای الکترونیکی، صادر شده در تاریخ ۱۴۰۱/۱۲/۱۰ توسط آموزشگاه پیشتاز الکترونیک.",
      verifyUrl: "",
      verifyDisplay: "",
      regCode: "",
      date: "Feb 28, 2023",
      duration: "100 Hours",
      img: "assets/img/cert-pishtaz.jpg",
      file: "assets/img/cert-pishtaz.jpg",
      tagsEn: ["Pishtaz Electronic", "100 Hours", "Internship", "Circuit Diagnostics"],
      tagsFa: ["پیشتاز الکترونیک", "۱۰۰ ساعت", "دوره کارورزی", "عیب‌یابی مدار"]
    }
  ];

  let currentLang = "en";
  let activeGroup = "all";

  document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;
    const langToggleBtn = document.getElementById("langToggle");
    const langLabelEl = document.getElementById("langLabel");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");

    // 1. Language Switcher
    function applyLanguage(lang) {
      currentLang = lang;
      htmlEl.lang = lang;
      htmlEl.dir = lang === "fa" ? "rtl" : "ltr";
      langLabelEl.textContent = lang === "fa" ? "English" : "فارسی";

      const dict = PORTFOLIO_I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
          el.innerHTML = dict[key];
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) {
          el.setAttribute("placeholder", dict[key]);
        }
      });

      const resumeBtn = document.getElementById("heroResumeBtn");
      if (resumeBtn) {
        if (lang === "fa") {
          resumeBtn.setAttribute("href", "assets/Ariya-Alizadeh-CV-FA.pdf");
          resumeBtn.setAttribute("download", "Ariya-Alizadeh-CV-FA.pdf");
        } else {
          resumeBtn.setAttribute("href", "assets/Ariya-Alizadeh-CV.pdf");
          resumeBtn.setAttribute("download", "Ariya-Alizadeh-CV.pdf");
        }
      }

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        if (dict[key]) el.setAttribute("aria-label", dict[key]);
      });

      if (dict.pageTitle) document.title = dict.pageTitle;
      const metaDescEl = document.querySelector('meta[name="description"]');
      if (metaDescEl && dict.pageDesc) metaDescEl.setAttribute("content", dict.pageDesc);

      syncGithubLinks();
      syncWebProjectLinks();

      renderCertTabs();
      renderOrgBanner();
      renderCertificates();
      if (activeProjectId && projectModal && projectModal.classList.contains("open")) {
        openProjectModal(activeProjectId);
      }
    }

    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "fa" : "en");
    });

    // Mobile Menu
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Centralized URL Synchronization
    function syncWebProjectLinks() {
      document.querySelectorAll(".project-live-btn").forEach((link) => {
        const key = link.getAttribute("data-live-project");
        link.href = resolveLiveProjectUrl(key);
      });
    }

    function syncGithubLinks() {
      const hasValidGithub = GITHUB_PROFILE_URL && /^https?:\/\//i.test(GITHUB_PROFILE_URL);
      document.querySelectorAll("[data-github-link]").forEach((el) => {
        el.href = hasValidGithub ? GITHUB_PROFILE_URL : "https://github.com/";
      });
      const displayEl = document.getElementById("cntGithubDisplay");
      if (displayEl && hasValidGithub) {
        displayEl.textContent = GITHUB_PROFILE_URL.replace(/^https?:\/\//i, "").replace(/\/$/, "");
      }
    }

    // 2. Mini Silver Telemetry Wave Canvas (Inside Telemetry Card Only)
    const waveCanvas = document.getElementById("miniWaveCanvas");
    if (waveCanvas) {
      const wCtx = waveCanvas.getContext("2d");
      let waveTick = 0;

      function drawMiniWave() {
        const w = waveCanvas.width;
        const h = waveCanvas.height;
        wCtx.clearRect(0, 0, w, h);

        wCtx.strokeStyle = "rgba(174, 184, 196, 0.14)";
        wCtx.lineWidth = 1;
        wCtx.beginPath();
        wCtx.moveTo(0, h / 2);
        wCtx.lineTo(w, h / 2);
        wCtx.stroke();

        wCtx.beginPath();
        for (let x = 0; x < w; x++) {
          const y =
            h / 2 +
            Math.sin(x * 0.055 + waveTick) * 12 * Math.sin(x * 0.015 + waveTick * 0.4) +
            Math.cos(x * 0.11 - waveTick * 1.3) * 3.5;
          if (x === 0) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
        }
        wCtx.strokeStyle = "#E8EDF2";
        wCtx.lineWidth = 2;
        wCtx.stroke();

        waveTick += 0.05;
        requestAnimationFrame(drawMiniWave);
      }
      drawMiniWave();
    }

    // 3. Project Details Modal & Interactive Gallery
    let activeProjectId = null;
    const projectModal = document.getElementById("projectModal");
    const projModalBadge = document.getElementById("projModalBadge");
    const projModalTitle = document.getElementById("projModalTitle");
    const projModalImg = document.getElementById("projModalImg");
    const projModalThumbs = document.getElementById("projModalThumbs");
    const projModalDesc = document.getElementById("projModalDesc");
    const projModalBullets = document.getElementById("projModalBullets");
    const projModalTags = document.getElementById("projModalTags");
    const projModalDownloadPdf = document.getElementById("projModalDownloadPdf");
    const projModalLiveLink = document.getElementById("projModalLiveLink");

    function openProjectModal(projId) {
      const proj = PROJECTS_DATA[projId];
      if (!proj || !projectModal) return;
      activeProjectId = projId;

      projModalBadge.textContent = currentLang === "fa" ? proj.badgeFa : proj.badgeEn;
      projModalTitle.textContent = currentLang === "fa" ? proj.titleFa : proj.titleEn;
      projModalDesc.textContent = currentLang === "fa" ? proj.descFa : proj.descEn;

      const bullets = currentLang === "fa" ? proj.bulletsFa : proj.bulletsEn;
      projModalBullets.innerHTML = bullets.map((b) => `<li>${b}</li>`).join("");

      const tags = currentLang === "fa" ? proj.tagsFa : proj.tagsEn;
      projModalTags.innerHTML = tags.map((t) => `<span>${t}</span>`).join("");

      projModalImg.src = proj.images[0];
      projModalThumbs.innerHTML = "";
      if (proj.images.length > 1) {
        proj.images.forEach((src, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `gh-thumb ${idx === 0 ? "active" : ""}`;
          btn.innerHTML = `<img src="${src}" alt="Project view ${idx + 1}" />`;
          btn.addEventListener("click", () => {
            projModalImg.src = src;
            projModalThumbs.querySelectorAll(".gh-thumb").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
          });
          projModalThumbs.appendChild(btn);
        });
      }

      if (proj.liveKey && projModalLiveLink) {
        projModalLiveLink.href = resolveLiveProjectUrl(proj.liveKey);
        projModalLiveLink.hidden = false;
      } else if (projModalLiveLink) {
        projModalLiveLink.hidden = true;
      }

      if (proj.pdf && projModalDownloadPdf) {
        projModalDownloadPdf.href = proj.pdf;
        projModalDownloadPdf.hidden = false;
      } else if (projModalDownloadPdf) {
        projModalDownloadPdf.hidden = true;
      }

      projectModal.classList.add("open");
      projectModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeProjectModal() {
      if (!projectModal) return;
      projectModal.classList.remove("open");
      projectModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      activeProjectId = null;
    }

    document.querySelectorAll(".project-details-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectModal(btn.getAttribute("data-project-id"));
      });
    });

    document.querySelectorAll(".project-live-btn").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    });

    document.querySelectorAll(".project-card-web").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        const url = resolveLiveProjectUrl(card.getAttribute("data-live-key"));
        window.open(url, "_blank", "noopener,noreferrer");
      });
    });

    const projCloseX = document.getElementById("projModalClose");
    const projCloseBtn = document.getElementById("projModalCloseBtn");
    if (projCloseX) projCloseX.addEventListener("click", closeProjectModal);
    if (projCloseBtn) projCloseBtn.addEventListener("click", closeProjectModal);
    if (projectModal) {
      projectModal.addEventListener("click", (e) => {
        if (e.target === projectModal) closeProjectModal();
      });
    }

    // 4. Certificates Tabs, Banner, Text-Only Boxes & Lightbox Modal
    const certTabsEl = document.getElementById("certTabs");
    const orgBannerEl = document.getElementById("orgBanner");
    const certsGridEl = document.getElementById("certsGrid");

    function renderCertTabs() {
      certTabsEl.innerHTML = "";
      CERT_GROUPS.forEach((grp) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cert-tab ${grp.id === activeGroup ? "active" : ""}`;
        btn.textContent = currentLang === "fa" ? grp.tabFa : grp.tabEn;
        btn.addEventListener("click", () => {
          activeGroup = grp.id;
          renderCertTabs();
          renderOrgBanner();
          renderCertificates();
        });
        certTabsEl.appendChild(btn);
      });
    }

    function renderOrgBanner() {
      const grp = CERT_GROUPS.find((g) => g.id === activeGroup) || CERT_GROUPS[0];
      const title = currentLang === "fa" ? grp.bannerTitleFa : grp.bannerTitleEn;
      const desc = currentLang === "fa" ? grp.bannerDescFa : grp.bannerDescEn;
      const pills = currentLang === "fa" ? grp.pillsFa : grp.pillsEn;

      orgBannerEl.innerHTML = `
        <div class="org-banner-info">
          <h3>${title}</h3>
          <p>${desc}</p>
        </div>
        <div class="org-badges">
          ${pills.map((p) => `<span class="org-pill">${p}</span>`).join("")}
        </div>
      `;
    }

    function renderCertificates() {
      const filtered =
        activeGroup === "all"
          ? CERTIFICATES_DATA
          : CERTIFICATES_DATA.filter((c) => c.group === activeGroup);

      certsGridEl.innerHTML = "";
      filtered.forEach((cert) => {
        const card = document.createElement("article");
        card.className = "glass-card cert-card-textonly";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        const title = currentLang === "fa" ? cert.titleFa : cert.titleEn;
        const desc = currentLang === "fa" ? cert.descFa : cert.descEn;
        const org = currentLang === "fa" ? cert.orgFa : cert.orgEn;
        const inspectBtnTxt = currentLang === "fa" ? "مشاهده تصویر مدرک ←" : "Inspect Certificate →";

        let verifyHtml = "";
        if (cert.verifyUrl) {
          const verifyLabel =
            currentLang === "fa"
              ? "سایت رسمی استعلام مدرک بین‌المللی و کد پیگیری:"
              : "Online Credential Verification Portal & Registration ID:";
          verifyHtml = `
            <div class="cert-verify-box" onclick="event.stopPropagation()">
              <div>${verifyLabel}</div>
              <div><strong>ID: ${cert.regCode}</strong></div>
              <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">
                ${cert.verifyDisplay} ↗
              </a>
            </div>
          `;
        }

        card.innerHTML = `
          <div>
            <div class="cert-card-top">
              <div class="cert-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <circle cx="12" cy="8" r="6"></circle>
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
                </svg>
              </div>
              <h3 class="cert-card-title">${title}</h3>
            </div>

            <div class="cert-meta-line">
              <span class="cert-meta-item">⏱ ${cert.duration}</span>
              <span>|</span>
              <span class="cert-meta-item">🏛 ${org}</span>
            </div>

            <p class="cert-card-desc">${desc}</p>
            ${verifyHtml}
          </div>

          <div class="cert-inspect-btn">${inspectBtnTxt}</div>
        `;
        card.addEventListener("click", () => openCertModal(cert));
        card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCertModal(cert); } });
        certsGridEl.appendChild(card);
      });
    }

    // Lightbox Modal
    const certModal = document.getElementById("certModal");
    const modalOrg = document.getElementById("modalOrg");
    const modalTitle = document.getElementById("modalTitle");
    const modalImg = document.getElementById("modalImg");
    const modalDesc = document.getElementById("modalDesc");
    const modalVerifyBox = document.getElementById("modalVerifyBox");
    const modalTags = document.getElementById("modalTags");
    const modalDownloadImg = document.getElementById("modalDownloadImg");
    const modalDownloadPdf = document.getElementById("modalDownloadPdf");

    function openCertModal(cert) {
      modalOrg.textContent = currentLang === "fa" ? cert.orgFa : cert.orgEn;
      modalTitle.textContent = currentLang === "fa" ? cert.titleFa : cert.titleEn;
      modalImg.src = cert.img;
      modalDesc.textContent = currentLang === "fa" ? cert.descFa : cert.descEn;

      if (cert.verifyUrl) {
        const lbl =
          currentLang === "fa"
            ? "استعلام آنلاین کد مدرک در سایت رسمی:"
            : "Verify Credential Online at Official Portal:";
        modalVerifyBox.innerHTML = `
          <div class="cert-verify-box">
            <span>${lbl}</span>
            <strong>${cert.regCode}</strong> —
            <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">${cert.verifyDisplay} ↗</a>
          </div>
        `;
      } else {
        modalVerifyBox.innerHTML = "";
      }

      const tags = currentLang === "fa" ? cert.tagsFa : cert.tagsEn;
      modalTags.innerHTML = tags.map((t) => `<span>${t}</span>`).join("");
      modalDownloadImg.href = cert.img;
      modalDownloadPdf.href = cert.file;
      certModal.classList.add("open");
      certModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeCertModal() {
      certModal.classList.remove("open");
      certModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    document.getElementById("modalClose").addEventListener("click", closeCertModal);
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeCertModal(); closeProjectModal(); }
    });

    // 5. Floating Support Chat Widget (Cloudflare Worker + D1 Live Backend, Same Visual Design)
    const API_BASE = (window.MRTECH_CHAT_API_BASE || "").replace(/\/$/, "");
    const CHAT_STORAGE_KEY = "mrtech_chat_session_v1";
    const chatWindow = document.getElementById("chatWindow");
    const chatLauncher = document.getElementById("chatLauncher");
    const chatClose = document.getElementById("chatClose");
    const heroChatBtn = document.getElementById("heroChatBtn");
    const chatMessages = document.getElementById("chatMessages");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatPreform = document.getElementById("chatPreform");
    const chatUserName = document.getElementById("chatUserName");
    const chatUserPhone = document.getElementById("chatUserPhone");
    const chatPreformErr = document.getElementById("chatPreformErr");
    const chatChips = document.getElementById("chatChips");
    const chatUnreadBadge = document.getElementById("chatUnreadBadge");
    const chatSoundToggle = document.getElementById("chatSoundToggle");
    const chatOnlineDot = document.getElementById("chatOnlineDot");
    const chatStatusText = document.getElementById("chatStatusText");

    let chatSession = null;
    try { chatSession = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || "null"); } catch (_) {}
    let selectedTopic = chatSession && chatSession.topic ? chatSession.topic : "";
    let lastMessageId = 0;
    const renderedMsgIds = new Set();
    let soundEnabled = true;
    let typingDebounce = null;
    let clientUnread = 0;
    const basePageTitle = document.title;

    function toEnDigits(str) {
      return String(str || "")
        .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
        .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);
    }

    function normalizeIranPhone(raw) {
      let p = toEnDigits(raw).replace(/[\s\-()]/g, "");
      if (p.startsWith("+98")) p = "0" + p.slice(3);
      else if (p.startsWith("0098")) p = "0" + p.slice(4);
      else if (p.startsWith("98") && p.length === 12) p = "0" + p.slice(2);
      else if (p.startsWith("9") && p.length === 10) p = "0" + p;
      return /^09\d{9}$/.test(p) ? p : null;
    }

    function playSoftChime() {
      if (!soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 640;
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.19);
      } catch (_) {}
    }

    function updateUnreadBadge(count) {
      clientUnread = Math.max(0, count);
      if (chatUnreadBadge) {
        chatUnreadBadge.textContent = String(clientUnread);
        chatUnreadBadge.hidden = clientUnread === 0;
      }
      if (clientUnread > 0) {
        document.title = `(${clientUnread}) پیام جدید از آریا — ${basePageTitle}`;
      } else {
        const t = PORTFOLIO_I18N[currentLang];
        document.title = (t && t.pageTitle) ? t.pageTitle : basePageTitle;
      }
    }

    function addChatMessage(msgObj) {
      if (msgObj.id && renderedMsgIds.has(msgObj.id)) return;
      if (msgObj.id) {
        renderedMsgIds.add(msgObj.id);
        lastMessageId = Math.max(lastMessageId, Number(msgObj.id));
      }
      const msg = document.createElement("div");
      const cls = msgObj.sender === "client" ? "msg-user" : msgObj.sender === "auto" ? "msg-auto" : "msg-bot";
      msg.className = `msg ${cls}`;

      const p = document.createElement("p");
      p.textContent = String(msgObj.body || "");
      msg.appendChild(p);

      const time = document.createElement("span");
      time.className = "msg-time";
      const dt = msgObj.created_at ? new Date(msgObj.created_at) : new Date();
      time.textContent = dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      msg.appendChild(time);

      chatMessages.appendChild(msg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function markSessionActiveUI() {
      if (chatPreform) chatPreform.hidden = true;
      if (chatChips) chatChips.hidden = true;
    }

    function toggleChat(forceState) {
      const isOpen = typeof forceState === "boolean" ? forceState : !chatWindow.classList.contains("open");
      chatWindow.classList.toggle("open", isOpen);
      chatWindow.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) {
        updateUnreadBadge(0);
        if (chatSession && chatSession.threadId) pollChatMessages(true);
      }
    }

    chatLauncher.addEventListener("click", () => toggleChat());
    chatClose.addEventListener("click", () => toggleChat(false));
    if (heroChatBtn) heroChatBtn.addEventListener("click", () => toggleChat(true));
    if (chatSoundToggle) {
      chatSoundToggle.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        chatSoundToggle.textContent = soundEnabled ? "🔔" : "🔕";
      });
    }

    document.querySelectorAll("#chatChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#chatChips .chip").forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
        selectedTopic = chip.getAttribute("data-topic") || chip.textContent.trim();
        if (chatPreformErr) chatPreformErr.textContent = "";
        chatInput.focus();
      });
    });

    async function chatApi(path, method = "GET", body = null) {
      if (!API_BASE || API_BASE.includes("YOUR-SUBDOMAIN")) {
        throw new Error("API_NOT_CONFIGURED");
      }
      const headers = { "Content-Type": "application/json" };
      if (chatSession && chatSession.clientToken) {
        headers["X-Client-Token"] = chatSession.clientToken;
      }
      const res = await fetch(`${API_BASE}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP_${res.status}`);
      return data;
    }

    async function ensureChatSession() {
      if (chatSession && chatSession.threadId && chatSession.clientToken) return true;
      const name = (chatUserName ? chatUserName.value : "").trim();
      const phone = normalizeIranPhone(chatUserPhone ? chatUserPhone.value : "");
      if (name.length < 2) {
        if (chatPreformErr) chatPreformErr.textContent = currentLang === "fa" ? "لطفاً نام خود را وارد کنید." : "Please enter your name.";
        if (chatUserName) chatUserName.focus();
        return false;
      }
      if (!phone) {
        if (chatPreformErr) chatPreformErr.textContent = currentLang === "fa" ? "لطفاً شماره موبایل معتبر وارد کنید (مثلاً 09123456789)." : "Please enter a valid Iranian mobile number (e.g. 09123456789).";
        if (chatUserPhone) chatUserPhone.focus();
        return false;
      }
      if (!selectedTopic) {
        if (chatPreformErr) chatPreformErr.textContent = currentLang === "fa" ? "لطفاً یکی از ۴ موضوع پیشنهادی را انتخاب کنید." : "Please select one of the 4 topics below.";
        return false;
      }
      if (chatPreformErr) chatPreformErr.textContent = "";
      const data = await chatApi("/api/public/start", "POST", {
        name,
        phone,
        topic: selectedTopic,
        source: document.title || window.location.pathname,
        lang: currentLang || "fa",
        device: window.innerWidth <= 768 ? "موبایل" : "دسکتاپ"
      });
      chatSession = {
        threadId: data.threadId,
        clientToken: data.clientToken,
        name,
        phone,
        topic: selectedTopic
      };
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatSession));
      markSessionActiveUI();
      return true;
    }

    async function pollChatMessages(markRead = false) {
      if (!chatSession || !chatSession.threadId) return;
      try {
        const q = `/api/public/messages?threadId=${encodeURIComponent(chatSession.threadId)}&after=${lastMessageId}${markRead ? "&markRead=1" : ""}`;
        const data = await chatApi(q, "GET");
        if (chatOnlineDot && chatStatusText) {
          chatOnlineDot.style.background = data.adminOnline ? "#22C55E" : "#94A0B2";
          if (data.adminTyping) {
            chatStatusText.textContent = currentLang === "fa" ? "در حال تایپ..." : "Typing...";
          } else if (data.adminOnline) {
            chatStatusText.textContent = currentLang === "fa" ? "پاسخگوی مستقیم • آنلاین" : "Direct Desk • Online";
          } else {
            chatStatusText.textContent = currentLang === "fa" ? "آفلاین" : "Offline";
          }
        }
        let incomingCount = 0;
        (data.messages || []).forEach((m) => {
          if (!renderedMsgIds.has(m.id)) {
            addChatMessage(m);
            if (m.sender === "admin" || m.sender === "auto") incomingCount++;
          }
        });
        if (incomingCount > 0) {
          playSoftChime();
          if (!chatWindow.classList.contains("open") || document.hidden) {
            updateUnreadBadge(clientUnread + incomingCount);
          }
        }
      } catch (_) {}
    }

    async function sendClientHeartbeat(typing = false) {
      if (!chatSession || !chatSession.threadId || document.hidden) return;
      try {
        await chatApi("/api/public/heartbeat", "POST", { threadId: chatSession.threadId, typing });
      } catch (_) {}
    }

    chatInput.addEventListener("input", () => {
      if (!chatSession || !chatSession.threadId) return;
      clearTimeout(typingDebounce);
      typingDebounce = setTimeout(() => sendClientHeartbeat(true), 450);
    });

    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      try {
        const ready = await ensureChatSession();
        if (!ready) return;
        chatInput.value = "";
        const data = await chatApi("/api/public/messages", "POST", {
          threadId: chatSession.threadId,
          body: val
        });
        if (data.message) addChatMessage(data.message);
        if (data.autoReply) addChatMessage(data.autoReply);
      } catch (_) {
        // حفظ پیام کاربر در صورت خطای شبکه + نمایش راهنمای تماس
        chatInput.value = val;
        addChatMessage({
          sender: "auto",
          body: "ارتباط موقتاً برقرار نشد و پیام شما در کادر حفظ شده است. لطفاً کمی بعد دوباره تلاش کنید یا با شماره 09032562558 تماس بگیرید یا به آیدی تلگرام @mr_a13x پیام بدید."
        });
      }
    });

    if (chatSession && chatSession.threadId) {
      markSessionActiveUI();
      pollChatMessages(false);
    }

    // Polling سبک: هنگام باز بودن باکس هر ۴ ثانیه، هنگام بسته بودن هر ۱۵ ثانیه (در پس‌زمینه تب کاهش‌یافته)
    let pollTick = 0;
    setInterval(() => {
      pollTick++;
      const isOpen = chatWindow.classList.contains("open");
      if (isOpen && !document.hidden) {
        pollChatMessages(true);
      } else if (pollTick % 4 === 0) {
        pollChatMessages(false);
      }
    }, 4000);

    setInterval(() => sendClientHeartbeat(false), 18000);


    // Full-Viewport Scroll-Driven 3D Background Frame Sequence (96 Frames)
    const bgCanvas = document.getElementById("bgCanvas");
    if (bgCanvas) {
      const ctx = bgCanvas.getContext("2d");
      const FRAME_COUNT = 96;
      const frames = new Array(FRAME_COUNT);
      let loadedCount = 0;
      let targetFrame = 0;
      let currentFrame = 0;
      let lastDrawnIdx = -1;

      function pad3(n) {
        return String(n).padStart(3, "0");
      }

      function drawImageCover(img) {
        if (!img || !img.complete || img.naturalWidth === 0) return;
        const cw = bgCanvas.width;
        const ch = bgCanvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (cw - dw) * 0.5;
        const dy = (ch - dh) * 0.5;
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      function resizeBgCanvas() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
        lastDrawnIdx = -1;
        const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(currentFrame)));
        if (frames[idx] && frames[idx].complete) {
          drawImageCover(frames[idx]);
          lastDrawnIdx = idx;
        }
      }

      function updateScrollTarget() {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        targetFrame = progress * (FRAME_COUNT - 1);
      }

      function renderLoop() {
        currentFrame += (targetFrame - currentFrame) * 0.14;
        const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(currentFrame)));
        if (idx !== lastDrawnIdx && frames[idx] && frames[idx].complete && frames[idx].naturalWidth > 0) {
          drawImageCover(frames[idx]);
          lastDrawnIdx = idx;
        }
        requestAnimationFrame(renderLoop);
      }

      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = `assets/frames/frame_${pad3(i)}.jpg`;
        img.onload = () => {
          loadedCount++;
          if (i === 0 || (loadedCount === 1 && lastDrawnIdx === -1)) {
            resizeBgCanvas();
          }
        };
        frames[i] = img;
      }

      window.addEventListener("resize", resizeBgCanvas);
      window.addEventListener("scroll", updateScrollTarget, { passive: true });
      resizeBgCanvas();
      updateScrollTarget();
      renderLoop();
    }

    // Initialize Site
    applyLanguage("en");
  });
})();