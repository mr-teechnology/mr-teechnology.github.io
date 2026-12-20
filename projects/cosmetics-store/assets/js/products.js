/**
 * mr.teechnology — Central Product Catalog, Categories, Brands & Content Data (products.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var CATEGORIES = [
    {
      id: 'lipstick',
      title: 'رژ لب',
      enTitle: 'Lipstick',
      image: 'assets/images/categories/card_lipstick.png',
      description: 'انواع رژ لب جامد، مایع مات و مخملی با رنگدانه‌های غنی و ماندگاری طولانی'
    },
    {
      id: 'foundation',
      title: 'کرم پودر',
      enTitle: 'Foundation',
      image: 'assets/images/categories/card_foundation.png',
      description: 'کرم پودرهای سبک و فول کاور با بافت ابریشمی و سازگار با انواع پوست'
    },
    {
      id: 'mascara',
      title: 'ریمل',
      enTitle: 'Mascara',
      image: 'assets/images/categories/card_rimel.png',
      description: 'ریمل‌های حجم‌دهنده و بلندکننده مژه بدون ایجاد چسبندگی و ریزش'
    },
    {
      id: 'powder',
      title: 'پنکیک',
      enTitle: 'Compact & Setting Powder',
      image: 'assets/images/categories/card_pancake.png',
      description: 'پنکیک‌های فشرده و پودرهای فیکس مات‌کننده برای تثبیت بی‌نقص آرایش'
    }
  ];

  var BRANDS = [
    { id: 'Golden Rose', name: 'Golden Rose', faName: 'گلدن رز', country: 'ترکیه' },
    { id: 'NYX', name: 'NYX', faName: 'نیکس', country: 'آمریکا' },
    { id: 'MAC', name: 'MAC', faName: 'مک', country: 'کانادا / آمریکا' },
    { id: 'Maybelline New York', name: 'Maybelline New York', faName: 'میبلین نیویورک', country: 'آمریکا' },
    { id: "L'Oréal Paris", name: "L'Oréal Paris", faName: 'لورآل پاریس', country: 'فرانسه' }
  ];

  var HERO_SLIDES = [
    {
      id: 'slide-1',
      ctaText: 'مشاهده محصولات',
      ctaLink: 'products.html',
      image: 'assets/images/banners/header_01.png',
      alt: 'بنر معرفی محصولات آرایشی mr.teechnology',
      placement: 'hero-cta--slide-1'
    },
    {
      id: 'slide-2',
      ctaText: 'مشاهده محصولات',
      ctaLink: 'products.html?sort=newest',
      image: 'assets/images/banners/header_02.png',
      alt: 'بنر کلکسیون لوکس محصولات آرایشی mr.teechnology',
      placement: 'hero-cta--slide-2'
    },
    {
      id: 'slide-3',
      ctaText: 'مشاهده محصولات',
      ctaLink: 'products.html?category=mascara',
      image: 'assets/images/banners/header_03.png',
      alt: 'بنر جلوه چشم و ابرو در فروشگاه mr.teechnology',
      placement: 'hero-cta--slide-3'
    },
    {
      id: 'slide-4',
      ctaText: 'مشاهده محصولات',
      ctaLink: 'products.html?category=lipstick',
      image: 'assets/images/banners/header_04.png',
      alt: 'بنر کلکسیون رنگ‌های ماندگار در فروشگاه mr.teechnology',
      placement: 'hero-cta--slide-4'
    },
    {
      id: 'slide-5',
      ctaText: 'مشاهده محصولات',
      ctaLink: 'products.html',
      image: 'assets/images/banners/header_05.png',
      alt: 'بنر مجموعه منتخب محصولات آرایشی mr.teechnology',
      placement: 'hero-cta--slide-5'
    }
  ];

  var BEAUTY_TIPS = [
    {
      id: 'tip-1',
      title: 'راز لب‌های زیبا و خوش‌رنگ',
      summary: 'چگونه با لایه‌برداری ملایم، پرایمر لب و انتخاب تناژ مناسب، ماندگاری رژ لب مات را دو برابر کنیم.',
      image: 'assets/images/blog/lab_ziba.png',
      readTime: '۴ دقیقه مطالعه',
      content: [
        'برای داشتن لب‌هایی صاف و خوش‌رنگ، پیش از زدن رژ لب حتماً از بالم مرطوب‌کننده استفاده کنید و پس از ۵ دقیقه اضافی آن را با دستمال بگیرید.',
        'استفاده از مداد لب هم‌رنگ یا یک درجه تیره‌تر از رژ لب، علاوه بر فرم‌دهی دقیق به خطوط لب، مانع پخش شدن رنگ در طول روز می‌شود.',
        'رژ لب‌های مخملی و مایع مات با فرمولاسیون غنی از ویتامین E بهترین گزینه برای جلوگیری از خشکی و ترک‌خوردگی لب هستند.'
      ]
    },
    {
      id: 'tip-2',
      title: '۵ ترفند برای آرایش چشم جذاب',
      summary: 'تکنیک‌های حرفه‌ای فرم‌دهی به مژه‌ها با ریمل‌های حجم‌دهنده و بلندکننده بدون ایجاد سنگینی.',
      image: 'assets/images/blog/5tarfand.png',
      readTime: '۵ دقیقه مطالعه',
      content: [
        'برس ریمل را از ریشه مژه‌ها به صورت زیگزاگی به سمت نوک حرکت دهید تا تک‌تک مژه‌ها پوشیده شوند.',
        'برای جلوگیری از تجمع مواد روی مژه‌ها، پیش از زدن لایه دوم حدود ۲۰ ثانیه صبر کنید تا لایه اول نیمه‌خشک شود.',
        'استفاده از ریمل‌های دارای برس سیلیکونی ظریف برای مژه‌های کوتاه و برس‌های پرپشت برای حجم‌دهی حداکثری توصیه می‌شود.'
      ]
    },
    {
      id: 'tip-3',
      title: 'چگونه آرایش ماندگار داشته باشیم؟',
      summary: 'راز تثبیت کرم پودر با پنکیک و پودر فیکس ابریشمی برای داشتن پوستی مات و مخملی در تمام روز.',
      image: 'assets/images/blog/arayesh_mandegar.png',
      readTime: '۶ دقیقه مطالعه',
      content: [
        'آماده‌سازی پوست با شوینده ملایم و مرطوب‌کننده فاقد چربی نخستین گام برای جلوگیری از ماسیدگی کرم پودر است.',
        'کرم پودر را به صورت لایه‌های نازک با اسفنج مرطوب روی پوست پخش کنید تا پوششی یکدست و طبیعی ایجاد شود.',
        'در پایان، با یک براش بزرگ و نرم مقدار کمی پنکیک فشرده یا پودر فیکس را روی ناحیه T صورت بزنید تا درخشش چربی کنترل شود.'
      ]
    }
  ];

  var STORE_COUPONS = {
    MRTECH10: { code: 'MRTECH10', type: 'percent', value: 10, minOrder: 0, maxDiscount: 400000, title: '۱۰٪ تخفیف ویژه mr.teechnology' },
    MRTECH20: { code: 'MRTECH20', type: 'percent', value: 20, minOrder: 800000, maxDiscount: 500000, title: '۲۰٪ تخفیف سفارش بالای ۸۰۰ هزار تومان' },
    WELCOME100: { code: 'WELCOME100', type: 'fixed', value: 100000, minOrder: 500000, maxDiscount: 100000, title: '۱۰۰,۰۰۰ تومان هدیه خوش‌آمدگویی' }
  };

  var INITIAL_PRODUCTS = [
    {
      id: 'prod-loreal-color-riche',
      sku: 'BT-LR-101',
      name: "رژ لب جامد ساتن لورآل پاریس مدل Colour Riche",
      enName: "L'Oréal Paris Colour Riche Satin Lipstick",
      brand: "L'Oréal Paris",
      category: 'lipstick',
      categoryTitle: 'رژ لب',
      price: 899000,
      originalPrice: 1099000,
      rating: 4.8,
      reviewsCount: 24,
      inStock: true,
      isBestseller: true,
      isNewest: false,
      features: ['ماندگاری بالا', 'رنگدانه غنی', 'بافت مخملی'],
      shortDesc: 'رژ لب کلاسیک و لوکس لورآل پاریس با رنگدانه‌های غنی، عصاره روغن آرگان و درخشش ابریشمی روی لب.',
      description: 'رژ لب Colour Riche از برند معتبر L’Oréal Paris با فرمولاسیون غنی‌شده با روغن‌های مغذی و ویتامین E، ضمن ایجاد رنگی عمیق و یکدست، رطوبت لب‌ها را در طول روز حفظ می‌کند. بافت نرم و ساتنی آن بدون ایجاد حس سنگینی به راحتی روی لب‌ها می‌لغزد.',
      specs: {
        'برند': "L'Oréal Paris",
        'دسته‌بندی': 'رژ لب جامد',
        'جلوه نهایی': 'ساتن و مخملی',
        'پوشش‌دهی': 'کامل با یک حرکت',
        'حجم / وزن': '۳.۶ گرم',
        'ویژگی شاخص': 'حاوی روغن آرگان و ویتامین E'
      },
      images: [
        'assets/images/products/LOreal_Paris_Colour_Riche_Satin_Lipstick_Official_Product.png',
        'assets/images/products/LOreal_Paris_Colour_Riche_Satin_Lipstick_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-golden-rose-velvet-matte',
      sku: 'BT-GR-102',
      name: 'رژ لب جامد مخملی گلدن رز مدل Velvet Matte',
      enName: 'Golden Rose Velvet Matte Lipstick',
      brand: 'Golden Rose',
      category: 'lipstick',
      categoryTitle: 'رژ لب',
      price: 280000,
      originalPrice: 350000,
      rating: 4.7,
      reviewsCount: 41,
      inStock: true,
      isBestseller: true,
      isNewest: false,
      features: ['بافت مخملی', 'فاقد پارابن', 'رنگدانه غنی'],
      shortDesc: 'رژ لب مات و مخملی گلدن رز با فرمولاسیون نرم‌کننده و پوشش کامل بدون ایجاد خشکی روی لب.',
      description: 'رژ لب Velvet Matte گلدن رز یکی از محبوب‌ترین رژ لب‌های مات با بافتی فوق‌العاده لطیف است. این محصول با ترکیبات مرطوب‌کننده و ویتامین E از پوسته‌پوسته شدن لب جلوگیری کرده و جلوه‌ای مات و یکدست ایجاد می‌کند.',
      specs: {
        'برند': 'Golden Rose',
        'دسته‌بندی': 'رژ لب جامد',
        'جلوه نهایی': 'مات مخملی',
        'پوشش‌دهی': 'بالا و یکنواخت',
        'حجم / وزن': '۴.۲ گرم',
        'ویژگی شاخص': 'تست‌شده توسط متخصصان پوست'
      },
      images: [
        'assets/images/products/Golden_Rose_Velvet_Matte_Lipstick.png',
        'assets/images/products/Golden_Rose_Velvet_Matte_Lipstick_1.png'
      ]
    },
    {
      id: 'prod-mac-matte-lipstick',
      sku: 'BT-MC-103',
      name: 'رژ لب مات حرفه‌ای مک مدل Matte Lipstick',
      enName: 'MAC Matte Lipstick',
      brand: 'MAC',
      category: 'lipstick',
      categoryTitle: 'رژ لب',
      price: 1199000,
      originalPrice: 1380000,
      rating: 4.9,
      reviewsCount: 38,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['ماندگاری ۱۰ ساعته', 'پیگمنت خالص', 'بدون ماسیدگی'],
      shortDesc: 'رژ لب نمادین برند MAC با پیگمنت فوق‌العاده غنی و نمای مات کلاسیک برای آرایش‌های حرفه‌ای.',
      description: 'رژ لب مات کلاسیک MAC انتخاب اول میکاپ‌آرتیست‌های حرفه‌ای در سراسر جهان است. فرمول کرمی و غنی این محصول رنگی عمیق و بدون درخشش اضافی با ماندگاری بسیار بالا روی لب‌ها ایجاد می‌کند.',
      specs: {
        'برند': 'MAC',
        'دسته‌بندی': 'رژ لب جامد',
        'جلوه نهایی': 'مات کامل (True Matte)',
        'پوشش‌دهی': 'فول کاور',
        'حجم / وزن': '۳ گرم',
        'ویژگی شاخص': 'رایحه ملایم وانیلی کلاسیک مک'
      },
      images: [
        'assets/images/products/MAC_Matte_Lipstick_Official_Product.png',
        'assets/images/products/MAC_Matte_Lipstick_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-maybelline-superstay-ink',
      sku: 'BT-MB-104',
      name: 'رژ لب مایع ماندگار میبلین مدل SuperStay Matte Ink',
      enName: 'Maybelline SuperStay Matte Ink Liquid Lipstick',
      brand: 'Maybelline New York',
      category: 'lipstick',
      categoryTitle: 'رژ لب',
      price: 799000,
      originalPrice: 920000,
      rating: 4.8,
      reviewsCount: 52,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['ماندگاری ۱۶ ساعته', 'ضد آب و ضد انتقال', 'اپلیکاتور دقیق'],
      shortDesc: 'رژ لب مایع فوق‌العاده بادوام میبلین با اپلیکاتور پیکانی برای طراحی دقیق و ماندگاری تا ۱۶ ساعت.',
      description: 'رژ لب مایع SuperStay Matte Ink میبلین با فناوری جوهر مات غلیظ، رنگی بی‌نقص و ضد انتقال را به لب‌های شما هدیه می‌دهد. اپلیکاتور اختصاصی این محصول طراحی گوشه‌های لب را بسیار آسان می‌کند.',
      specs: {
        'برند': 'Maybelline New York',
        'دسته‌بندی': 'رژ لب مایع',
        'جلوه نهایی': 'مات بادوام',
        'ماندگاری': 'تا ۱۶ ساعت',
        'حجم / وزن': '۵ میلی‌لیتر',
        'ویژگی شاخص': 'بدون ایجاد رد روی لیوان'
      },
      images: [
        'assets/images/products/Maybelline_SuperStay_Matte_Ink_Liquid_Lipstick_Official_Product.png',
        'assets/images/products/Maybelline_SuperStay_Matte_Ink_Liquid_Lipstick_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-nyx-soft-matte-lip-cream',
      sku: 'BT-NX-105',
      name: 'رژ لب مایع کرمی نیکس مدل Soft Matte Lip Cream',
      enName: 'NYX Soft Matte Lip Cream',
      brand: 'NYX',
      category: 'lipstick',
      categoryTitle: 'رژ لب',
      price: 699000,
      originalPrice: 699000,
      rating: 4.6,
      reviewsCount: 29,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['بافت موس سبک', 'رایحه دلپذیر', 'نرم‌کننده لب'],
      shortDesc: 'کرم لب مات و ابریشمی نیکس با بافت سبک موس‌مانند که بدون خشک کردن لب، جلوه‌ای مخملی می‌سازد.',
      description: 'محصول پرفروش Soft Matte Lip Cream از برند NYX نه کاملاً رژ لب مایع است و نه برق لب؛ بلکه یک کرم لب سبک و مخملی است که پس از خشک شدن جلوه‌ای مات و لطیف روی لب باقی می‌گذارد.',
      specs: {
        'برند': 'NYX',
        'دسته‌بندی': 'رژ لب مایع کرمی',
        'جلوه نهایی': 'مات مخملی نرم',
        'بافت': 'موس سبک و ابریشمی',
        'حجم / وزن': '۸ میلی‌لیتر',
        'ویژگی شاخص': 'وگان و بدون تست حیوانی (Cruelty-Free)'
      },
      images: [
        'assets/images/products/NYX_Soft_Matte_Lip_Cream_Official_Product.png',
        'assets/images/products/NYX_Soft_Matte_Lip_Cream_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-mac-studio-fix-fluid',
      sku: 'BT-MC-201',
      name: 'کرم پودر مات مک مدل Studio Fix Fluid SPF 15',
      enName: 'MAC Studio Fix Fluid SPF 15 Foundation',
      brand: 'MAC',
      category: 'foundation',
      categoryTitle: 'کرم پودر',
      price: 1620000,
      originalPrice: 1850000,
      rating: 4.9,
      reviewsCount: 47,
      inStock: true,
      isBestseller: true,
      isNewest: false,
      features: ['کنترل چربی ۲۴ ساعته', 'پوشش قابل تنظیم', 'دارای SPF 15'],
      shortDesc: 'کرم پودر مایع حرفه‌ای مک با نمای مات طبیعی، کنترل چربی پوست و پوشانندگی متوسط تا کامل.',
      description: 'کرم پودر Studio Fix Fluid مک ترکیبی بی‌نظیر از نمای مات طبیعی و پوشش‌دهی قابل لایه‌سازی است. این کرم پودر ظاهر منافذ و عیوب پوست را محو کرده و تا ۲۴ ساعت بدون تغییر رنگ روی پوست باقی می‌ماند.',
      specs: {
        'برند': 'MAC',
        'دسته‌بندی': 'کرم پودر مایع',
        'نوع پوست': 'مناسب انواع پوست به‌ویژه مختلط و چرب',
        'پوشش‌دهی': 'متوسط تا فول کاور',
        'حجم / وزن': '۳۰ میلی‌لیتر',
        'ویژگی شاخص': 'دارای SPF 15 و کنترل درخشش چربی'
      },
      images: [
        'assets/images/products/MAC_Studio_Fix_Fluid_Foundation_Official_Product.png',
        'assets/images/products/MAC_Studio_Fix_Fluid_Foundation_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-loreal-true-match',
      sku: 'BT-LR-202',
      name: 'کرم پودر آبرسان لورآل پاریس مدل True Match',
      enName: "L'Oréal Paris True Match Super-Blendable Foundation",
      brand: "L'Oréal Paris",
      category: 'foundation',
      categoryTitle: 'کرم پودر',
      price: 940000,
      originalPrice: 1120000,
      rating: 4.8,
      reviewsCount: 33,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['حاوی هیالورونیک اسید', 'تطابق با تناژ پوست', 'بافت فوق‌سبک'],
      shortDesc: 'کرم پودر سوپر بلندبل لورآل غنی‌شده با هیالورونیک اسید برای درخشش طبیعی و یکدست‌سازی رنگ پوست.',
      description: 'کرم پودر True Match لورآل پاریس با فناوری تطابق هوشمند با تناژ و بافت پوست، پوششی کاملاً طبیعی و بدون مرز ایجاد می‌کند. وجود هیالورونیک اسید در فرمولاسیون آن رطوبت پوست را تا ۲۴ ساعت حفظ می‌نماید.',
      specs: {
        'برند': "L'Oréal Paris",
        'دسته‌بندی': 'کرم پودر مایع',
        'نوع پوست': 'انواع پوست (حتی پوست حساس)',
        'پوشش‌دهی': 'طبیعی و یکدست',
        'حجم / وزن': '۳۰ میلی‌لیتر',
        'ویژگی شاخص': 'حاوی هیالورونیک اسید و ویتامین B5'
      },
      images: [
        'assets/images/products/LOreal_Paris_True_Match_Foundation_Official_Product.png',
        'assets/images/products/LOreal_Paris_True_Match_Foundation_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-maybelline-fit-me-foundation',
      sku: 'BT-MB-203',
      name: 'کرم پودر مات میبلین مدل Fit Me Matte + Poreless',
      enName: 'Maybelline Fit Me Matte + Poreless Foundation',
      brand: 'Maybelline New York',
      category: 'foundation',
      categoryTitle: 'کرم پودر',
      price: 680000,
      originalPrice: 790000,
      rating: 4.7,
      reviewsCount: 64,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['محوکننده منافذ', 'فاقد چربی (Oil-Free)', 'نمای مات طبیعی'],
      shortDesc: 'کرم پودر محبوب میبلین فیت‌می با میکروپودرهای جاذب چربی برای پوست‌های نرمال تا چرب.',
      description: 'کرم پودر Fit Me Matte + Poreless میبلین به طور اختصاصی برای مات کردن پوست و محو کردن ظاهر منافذ باز طراحی شده است. بافت سبک و فاقد چربی آن به پوست اجازه تنفس می‌دهد.',
      specs: {
        'برند': 'Maybelline New York',
        'دسته‌بندی': 'کرم پودر تیوپی / شیشه‌ای',
        'نوع پوست': 'نرمال، مختلط و چرب',
        'پوشش‌دهی': 'متوسط و طبیعی',
        'حجم / وزن': '۳۰ میلی‌لیتر',
        'ویژگی شاخص': 'غیرکومدوژنیک (بدون بستن منافذ)'
      },
      images: [
        'assets/images/products/Maybelline_Fit_Me_Matte_Poreless_Foundation_Official_Product.png',
        'assets/images/products/Maybelline_Fit_Me_Matte_Poreless_Foundation_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-nyx-cant-stop-foundation',
      sku: 'BT-NX-204',
      name: "کرم پودر فول کاور نیکس مدل Can't Stop Won't Stop",
      enName: "NYX Can't Stop Won't Stop Full Coverage Foundation",
      brand: 'NYX',
      category: 'foundation',
      categoryTitle: 'کرم پودر',
      price: 980000,
      originalPrice: 1150000,
      rating: 4.7,
      reviewsCount: 27,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['فول کاور سبک', 'ماندگاری ۲۴ ساعته', 'ضد آب'],
      shortDesc: 'کرم پودر تمام‌پوشش نیکس با فرمولاسیون سبک، ضد تعریق و ماندگاری ۲۴ ساعته بدون ایجاد ماسیدگی.',
      description: 'کرم پودر Can’t Stop Won’t Stop برند NYX با پوشش‌دهی کامل و بافتی بسیار روان، تمام لک‌ها و ناهماهنگی‌های رنگ پوست را پوشانده و جلوه‌ای مات و بی‌نقص در طول روز ایجاد می‌کند.',
      specs: {
        'برند': 'NYX',
        'دسته‌بندی': 'کرم پودر مایع پمپی',
        'نوع پوست': 'نرمال تا چرب و مختلط',
        'پوشش‌دهی': 'کامل (Full Coverage)',
        'حجم / وزن': '۳۰ میلی‌لیتر',
        'ویژگی شاخص': 'فرمول وگان و مقاوم در برابر تعریق'
      },
      images: [
        'assets/images/products/NYX_Cant_Stop_Wont_Stop_Foundation_Official_Product.png',
        'assets/images/products/NYX_Cant_Stop_Wont_Stop_Foundation_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-golden-rose-total-cover',
      sku: 'BT-GR-205',
      name: 'کرم پودر و کانسیلر ۲ در ۱ گلدن رز مدل Total Cover',
      enName: 'Golden Rose Total Cover 2in1 Foundation & Concealer',
      brand: 'Golden Rose',
      category: 'foundation',
      categoryTitle: 'کرم پودر',
      price: 490000,
      originalPrice: 580000,
      rating: 4.5,
      reviewsCount: 31,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['کرم پودر + کانسیلر', 'حاوی SPF 15', 'بافت ابریشمی'],
      shortDesc: 'محصول دوکاره کرم پودر و کانسیلر گلدن رز با پوشش‌دهی بالا و محافظت در برابر پرتوهای خورشید.',
      description: 'کرم پودر و کانسیلر Total Cover گلدن رز به دلیل غلظت بالای رنگدانه‌ها هم به عنوان کرم پودر کامل صورت و هم به عنوان کانسیلر دور چشم و لک‌ها قابل استفاده است.',
      specs: {
        'برند': 'Golden Rose',
        'دسته‌بندی': 'کرم پودر و کانسیلر ۲ در ۱',
        'نوع پوست': 'انواع پوست',
        'پوشش‌دهی': 'بالا و یکدست',
        'حجم / وزن': '۳۰ میلی‌لیتر',
        'ویژگی شاخص': 'حاوی ویتامین E و SPF 15'
      },
      images: [
        'assets/images/products/Golden_Rose_Total_Cover_2in1_Foundation_and_Concealer.png',
        'assets/images/products/Golden_Rose_Total_Cover_2in1_Foundation_and_Concealer_1.png'
      ]
    },
    {
      id: 'prod-maybelline-lash-sensational',
      sku: 'BT-MB-301',
      name: 'ریمل حجم‌دهنده میبلین مدل Lash Sensational',
      enName: 'Maybelline Lash Sensational Full Fan Effect Mascara',
      brand: 'Maybelline New York',
      category: 'mascara',
      categoryTitle: 'ریمل',
      price: 540000,
      originalPrice: 630000,
      rating: 4.8,
      reviewsCount: 73,
      inStock: true,
      isBestseller: true,
      isNewest: false,
      features: ['برس بادبزنی ۱۰ لایه', 'حجم‌دهنده و حالت‌دهنده', 'بدون ریزش'],
      shortDesc: 'ریمل پرفروش لش سنسیشنال میبلین با برس منحنی منحصربه‌فرد برای تفکیک و پرپشت کردن تمام مژه‌ها.',
      description: 'ریمل Lash Sensational میبلین با برس ژله‌ای قوس‌دار خود حتی کوتاه‌ترین مژه‌ها را از ریشه تا نوک پوشش داده و جلوه‌ای بادبزنی، پرپشت و بسیار مشکی خلق می‌کند.',
      specs: {
        'برند': 'Maybelline New York',
        'دسته‌بندی': 'ریمل حجم‌دهنده و حالت‌دهنده',
        'نوع برس': 'سیلیکونی منحنی چندلایه',
        'رنگ': 'مشکی عمیق (Very Black)',
        'حجم / وزن': '۹.۵ میلی‌لیتر',
        'ویژگی شاخص': 'شستشوی آسان بدون آسیب به مژه'
      },
      images: [
        'assets/images/products/Maybelline_Lash_Sensational_Mascara_Official_Product.png',
        'assets/images/products/Maybelline_Lash_Sensational_Mascara_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-loreal-telescopic-mascara',
      sku: 'BT-LR-302',
      name: 'ریمل بلندکننده لورآل پاریس مدل Telescopic',
      enName: "L'Oréal Paris Telescopic Lengthening Mascara",
      brand: "L'Oréal Paris",
      category: 'mascara',
      categoryTitle: 'ریمل',
      price: 780000,
      originalPrice: 890000,
      rating: 4.9,
      reviewsCount: 45,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['افزایش طول تا ۶۰٪', 'برس شانه‌ای دقیق', 'بدون ایجاد تجمع'],
      shortDesc: 'ریمل افسانه‌ای تلسکوپیک لورآل با برس شانه‌ای انعطاف‌پذیر برای بلند کردن و تفکیک خیره‌کننده مژه‌ها.',
      description: 'ریمل Telescopic لورآل پاریس با برس دقیق چندشانه‌ای خود تک‌تک مژه‌ها را از هم جدا کرده و طول آن‌ها را به طرز چشمگیری افزایش می‌دهد، بدون اینکه مژه‌ها به هم بچسبند.',
      specs: {
        'برند': "L'Oréal Paris",
        'دسته‌بندی': 'ریمل بلندکننده مژه',
        'نوع برس': 'شانه‌ای انعطاف‌پذیر دقیق',
        'رنگ': 'مشکی کربنی',
        'حجم / وزن': '۸ میلی‌لیتر',
        'ویژگی شاخص': 'مناسب چشم‌های حساس و استفاده‌کنندگان لنز'
      },
      images: [
        'assets/images/products/LOreal_Paris_Telescopic_Mascara_Official_Product.png',
        'assets/images/products/LOreal_Paris_Telescopic_Mascara_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-mac-macstack-mascara',
      sku: 'BT-MC-303',
      name: 'ریمل حجم‌دهنده لایه‌ای مک مدل MACStack Mascara',
      enName: 'MAC Cosmetics MACStack Mascara',
      brand: 'MAC',
      category: 'mascara',
      categoryTitle: 'ریمل',
      price: 1350000,
      originalPrice: 1550000,
      rating: 4.8,
      reviewsCount: 22,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['حجم‌دهی بی‌نهایت لایه‌ای', 'ماندگاری ۲۴ ساعته', 'مقاوم در برابر پخش‌شدگی'],
      shortDesc: 'ریمل نوآورانه مک‌استک با فرمول سبک و قابل لایه‌سازی نامحدود برای حجم‌دهی دلخواه از طبیعی تا دراماتیک.',
      description: 'ریمل MACStack از برند MAC به شما اجازه می‌دهد بدون ایجاد سنگینی یا چسبندگی، چندین لایه ریمل روی مژه‌ها بزنید و از حجم طبیعی روزانه تا مژه‌های فوق‌العاده پرپشت مجلسی را تجربه کنید.',
      specs: {
        'برند': 'MAC',
        'دسته‌بندی': 'ریمل حجم‌دهنده و بلندکننده',
        'نوع برس': 'برس مارپیچ چندبعدی',
        'ماندگاری': '۲۴ ساعته',
        'حجم / وزن': '۱۲ میلی‌لیتر',
        'ویژگی شاخص': 'بدون ریزش زیر چشم در طول روز'
      },
      images: [
        'assets/images/products/MAC_Cosmetics_MACStack_Mascara.png',
        'assets/images/products/MAC_Cosmetics_MACStack_Mascara_1.png'
      ]
    },
    {
      id: 'prod-nyx-worth-the-hype',
      sku: 'BT-NX-304',
      name: 'ریمل حجم‌دهنده و بلندکننده نیکس مدل Worth The Hype',
      enName: 'NYX Worth The Hype Volumizing & Lengthening Mascara',
      brand: 'NYX',
      category: 'mascara',
      categoryTitle: 'ریمل',
      price: 620000,
      originalPrice: 620000,
      rating: 4.6,
      reviewsCount: 19,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['فرمول غنی از روغن جوجوبا', 'برس مخروطی', 'نرم و انعطاف‌پذیر'],
      shortDesc: 'ریمل وگان نیکس غنی‌شده با روغن جوجوبا که هم‌زمان مژه‌ها را پرپشت، بلند و نرم نگه می‌دارد.',
      description: 'ریمل Worth The Hype برند NYX با برس مخروطی شکل خود به راحتی به مژه‌های گوشه داخلی چشم دسترسی پیدا کرده و با فرمول حاوی روغن جوجوبا مژه‌هایی مشکی، نرم و خوش‌حالت می‌سازد.',
      specs: {
        'برند': 'NYX',
        'دسته‌بندی': 'ریمل حجم‌دهنده و بلندکننده',
        'نوع برس': 'مخروطی کلاسیک',
        'رنگ': 'مشکی عمیق',
        'حجم / وزن': '۷ میلی‌لیتر',
        'ویژگی شاخص': 'غنی‌شده با روغن جوجوبا و فرمول وگان'
      },
      images: [
        'assets/images/products/NYX_Worth_The_Hype_Mascara_Official_Product.png',
        'assets/images/products/NYX_Worth_The_Hype_Mascara_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-loreal-infallible-powder',
      sku: 'BT-LR-401',
      name: 'پنکیک ابریشمی لورآل پاریس مدل Infallible Fresh Wear',
      enName: "L'Oréal Paris Infallible Fresh Wear Powder Foundation",
      brand: "L'Oréal Paris",
      category: 'powder',
      categoryTitle: 'پنکیک',
      price: 890000,
      originalPrice: 1050000,
      rating: 4.8,
      reviewsCount: 39,
      inStock: true,
      isBestseller: true,
      isNewest: false,
      features: ['پوشش کرم‌پودری + سبکی پنکیک', 'ضد آب و تعریق', 'ماندگاری ۲۴ ساعته'],
      shortDesc: 'پنکیک فشرده فول کاور لورآل با بافت مخملی که پوششی همانند کرم پودر و ظاهری مات و طبیعی ایجاد می‌کند.',
      description: 'پنکیک Infallible 24H Fresh Wear لورآل پاریس نسل جدید پنکیک‌های فشرده با پوشانندگی بالاست. این محصول چربی اضافه پوست را کنترل کرده و در برابر رطوبت و تعریق کاملاً مقاوم است.',
      specs: {
        'برند': "L'Oréal Paris",
        'دسته‌بندی': 'پنکیک فشرده (Powder Foundation)',
        'جلوه نهایی': 'مات طبیعی و مخملی',
        'ماندگاری': 'تا ۲۴ ساعت',
        'حجم / وزن': '۹ گرم',
        'ویژگی شاخص': 'همراه با آینه و پد اختصاصی'
      },
      images: [
        'assets/images/products/LOreal_Paris_Infallible_Fresh_Wear_Powder_Foundation_Official_Product.png'
      ]
    },
    {
      id: 'prod-golden-rose-silky-touch',
      sku: 'BT-GR-402',
      name: 'پنکیک فشرده ابریشمی گلدن رز مدل Silky Touch',
      enName: 'Golden Rose Silky Touch Compact Powder',
      brand: 'Golden Rose',
      category: 'powder',
      categoryTitle: 'پنکیک',
      price: 365000,
      originalPrice: 430000,
      rating: 4.7,
      reviewsCount: 48,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['بافت فوق‌العاده لطیف', 'تثبیت‌کننده آرایش', 'فاقد پارابن'],
      shortDesc: 'پنکیک فشرده سیلکی تاچ گلدن رز با بافت ابریشمی سبک برای یکدست کردن پوست و تثبیت کرم پودر.',
      description: 'پنکیک Silky Touch گلدن رز با ذرات بسیار ریز و ابریشمی خود به نرمی روی پوست می‌نشیند و بدون ایجاد حس خشکی یا سنگینی، ظاهری صاف و مخملی به آرایش شما می‌بخشد.',
      specs: {
        'برند': 'Golden Rose',
        'دسته‌بندی': 'پنکیک فشرده',
        'جلوه نهایی': 'مخملی و طبیعی',
        'نوع پوست': 'مناسب انواع پوست',
        'حجم / وزن': '۱۲ گرم',
        'ویژگی شاخص': 'دارای پد نرم داخل محفظه'
      },
      images: [
        'assets/images/products/Golden_Rose_Silky_Touch_Compact_Powder_Official_Product.png',
        'assets/images/products/Golden_Rose_Silky_Touch_Compact_Powder_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-mac-studio-fix-powder',
      sku: 'BT-MC-403',
      name: 'پنکیک و کرم پودر فشرده مک مدل Studio Fix Powder Plus',
      enName: 'MAC Studio Fix Powder Plus Foundation',
      brand: 'MAC',
      category: 'powder',
      categoryTitle: 'پنکیک',
      price: 1580000,
      originalPrice: 1790000,
      rating: 4.9,
      reviewsCount: 35,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['پوشش‌دهی یک‌مرحله‌ای', 'کنترل برق پوست', 'بافت سیلیکا مخملی'],
      shortDesc: 'پنکیک محبوب استودیو فیکس مک با فرمول پودری-کرم‌پودری برای پوشانندگی کامل و نمای مات حرفه‌ای.',
      description: 'پنکیک Studio Fix Powder Plus Foundation مک یک محصول همه‌کاره است که در یک مرحله رنگ پوست را یکدست کرده، منافذ را محو می‌کند و جلوه‌ای مات و مخملی تا ۱۲ ساعت به ارمغان می‌آورد.',
      specs: {
        'برند': 'MAC',
        'دسته‌بندی': 'پنکیک فشرده حرفه‌ای',
        'جلوه نهایی': 'مات مخملی',
        'پوشش‌دهی': 'متوسط تا کامل',
        'حجم / وزن': '۱۵ گرم',
        'ویژگی شاخص': 'دارای آینه و اپلیکاتور اسفنجی مک'
      },
      images: [
        'assets/images/products/MAC_Studio_Fix_Powder_Plus_Foundation_Official_Product.png',
        'assets/images/products/MAC_Studio_Fix_Powder_Plus_Foundation_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-maybelline-fit-me-powder',
      sku: 'BT-MB-404',
      name: 'پنکیک مات‌کننده میبلین مدل Fit Me Matte + Poreless',
      enName: 'Maybelline Fit Me Matte + Poreless Powder',
      brand: 'Maybelline New York',
      category: 'powder',
      categoryTitle: 'پنکیک',
      price: 595000,
      originalPrice: 690000,
      rating: 4.7,
      reviewsCount: 42,
      inStock: true,
      isBestseller: false,
      isNewest: false,
      features: ['مات‌کننده تا ۱۲ ساعت', 'محو منافذ باز', 'سبک و تنفس‌پذیر'],
      shortDesc: 'پنکیک فشرده فیت‌می میبلین با فناوری پرلیت جاذب چربی برای کنترل براقیت پوست در طول روز.',
      description: 'پنکیک Fit Me Matte + Poreless میبلین انتخابی ایده‌آل برای تثبیت کرم پودر و کنترل چربی پوست‌های نرمال تا چرب است و بدون بستن منافذ، پوستی صاف و یکدست ایجاد می‌کند.',
      specs: {
        'برند': 'Maybelline New York',
        'دسته‌بندی': 'پنکیک فشرده',
        'نوع پوست': 'نرمال تا چرب',
        'ماندگاری': 'تا ۱۲ ساعت',
        'حجم / وزن': '۸.۵ گرم',
        'ویژگی شاخص': 'همراه با آینه و پد داخل محفظه'
      },
      images: [
        'assets/images/products/Maybelline_Fit_Me_Matte_Poreless_Powder_Official_Product.png',
        'assets/images/products/Maybelline_Fit_Me_Matte_Poreless_Powder_Official_Product_1.png'
      ]
    },
    {
      id: 'prod-nyx-cant-stop-setting-powder',
      sku: 'BT-NX-405',
      name: "پودر فیکس ابریشمی نیکس مدل Can't Stop Won't Stop",
      enName: "NYX Can't Stop Won't Stop Setting Powder",
      brand: 'NYX',
      category: 'powder',
      categoryTitle: 'پنکیک',
      price: 760000,
      originalPrice: 880000,
      rating: 4.7,
      reviewsCount: 21,
      inStock: true,
      isBestseller: false,
      isNewest: true,
      features: ['فیکس فوق‌سبک آرایش', 'بدون ایجاد سفیدی در فلاش', 'کنترل چربی'],
      shortDesc: 'پودر تثبیت‌کننده آرایش نیکس با ذرات میکرونیزه بسیار نرم برای قفل کردن آرایش و ایجاد جلوه‌ای مخملی.',
      description: 'پودر فیکس Can’t Stop Won’t Stop برند NYX بدون ایجاد رد سفید (Flashback) در عکاسی، آرایش صورت را تثبیت کرده و پوستی ابریشمی، مات و بی‌نقص ایجاد می‌کند.',
      specs: {
        'برند': 'NYX',
        'دسته‌بندی': 'پودر فیکس و تثبیت‌کننده',
        'جلوه نهایی': 'مات شفاف و ابریشمی',
        'بافت': 'پودر میکرونیزه فوق‌نرم',
        'حجم / وزن': '۶ گرم',
        'ویژگی شاخص': 'فرمول وگان و بدون ایجاد ماسیدگی'
      },
      images: [
        'assets/images/products/NYX_Cant_Stop_Wont_Stop_Setting_Powder_Official_Product.png',
        'assets/images/products/NYX_Cant_Stop_Wont_Stop_Setting_Powder_Official_Product_1.png'
      ]
    }
  ];

  var DEFAULT_REVIEWS = {
    'prod-loreal-color-riche': [
      { id: 'rev-1', author: 'نگین راد', rating: 5, date: '۱۴۰۵/۰۸/۱۴', comment: 'رنگ فوق‌العاده شیک و مخملی داره و اصلاً لب رو خشک نمی‌کنه.' },
      { id: 'rev-2', author: 'مهسا کریمی', rating: 5, date: '۱۴۰۵/۰۷/۲۹', comment: 'بسته‌بندی طلایی بسیار لوکس و ماندگاری عالی روی لب.' }
    ],
    'prod-mac-studio-fix-fluid': [
      { id: 'rev-3', author: 'آوا تهرانی', rating: 5, date: '۱۴۰۵/۰۸/۰۵', comment: 'کاور بی‌نظیری داره و اصلاً روی پوست اکسید نمیشه. کاملاً اورجینال.' }
    ]
  };

  var Products = {
    CATEGORIES: CATEGORIES,
    BRANDS: BRANDS,
    HERO_SLIDES: HERO_SLIDES,
    BEAUTY_TIPS: BEAUTY_TIPS,
    STORE_COUPONS: STORE_COUPONS,

    init: function () {
      var Persistence = MrTechStore.Persistence;
      var saved = Persistence.get(Persistence.KEYS.PRODUCTS, null);
      if (!Array.isArray(saved) || saved.length !== INITIAL_PRODUCTS.length) {
        Persistence.set(Persistence.KEYS.PRODUCTS, INITIAL_PRODUCTS);
      }
    },

    getAll: function () {
      var Persistence = MrTechStore.Persistence;
      var list = Persistence.get(Persistence.KEYS.PRODUCTS, null);
      if (!Array.isArray(list) || list.length === 0) {
        return INITIAL_PRODUCTS.slice();
      }
      return list;
    },

    getById: function (id) {
      if (!id) return null;
      var all = this.getAll();
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === id) return all[i];
      }
      return null;
    },

    getDiscountPercent: function (product) {
      if (!product || !product.originalPrice || product.originalPrice <= product.price) return 0;
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    },

    getReviews: function (productId) {
      var Persistence = MrTechStore.Persistence;
      var settings = Persistence.get(Persistence.KEYS.SETTINGS, {});
      var customMap = (settings && settings.productReviews) || {};
      var base = DEFAULT_REVIEWS[productId] || [];
      var extra = Array.isArray(customMap[productId]) ? customMap[productId] : [];
      return extra.concat(base);
    },

    addReview: function (productId, reviewObj) {
      var Persistence = MrTechStore.Persistence;
      var settings = Persistence.get(Persistence.KEYS.SETTINGS, {}) || {};
      var customMap = settings.productReviews || {};
      var list = Array.isArray(customMap[productId]) ? customMap[productId] : [];
      list.unshift(reviewObj);
      customMap[productId] = list;
      settings.productReviews = customMap;
      Persistence.set(Persistence.KEYS.SETTINGS, settings);
      return this.getReviews(productId);
    }
  };

  MrTechStore.Products = Products;
})(window);