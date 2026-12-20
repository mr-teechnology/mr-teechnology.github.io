// دیتابیس جامع ۲۳ عطر اورجینال و نیش در ۸ دسته‌بندی تخصصی با تصاویر اختصاصی

const CATEGORIES_DATA = {
  men: {
    slug: "men",
    title: "عطر مردانه",
    enTitle: "Men's Fragrances",
    subtitle: "رایحه‌های مقتدر، چوبی و کاریزماتیک برای آقایان خوش‌پوش",
    image: "assets/images/products/BleudeChanelParfum.jpeg"
  },
  women: {
    slug: "women",
    title: "عطر زنانه",
    enTitle: "Women's Fragrances",
    subtitle: "سمفونی گل‌های کمیاب، وانیل و لطافت اشرافی زنانه",
    image: "assets/images/products/ChanelCocoMademoiselleEaude.jpeg"
  },
  unisex: {
    slug: "unisex",
    title: "عطر یونی‌سکس (مشترک)",
    enTitle: "Unisex Fragrances",
    subtitle: "رایحه‌های مدرن و متعادل قابل استفاده برای خانم‌ها و آقایان",
    image: "assets/images/products/p11.png"
  },
  niche: {
    slug: "niche",
    title: "عطر نیش و سلطنتی",
    enTitle: "Niche & Haute Parfumerie",
    subtitle: "شاهکارهای دست‌ساز و کلکسیونی از برترین خانه‌های عطرسازی نیش جهان",
    image: "assets/images/products/TomFordFuckingFabulousEau.jpeg"
  },
  warm: {
    slug: "warm",
    title: "عطر گرم و ادویه‌ای",
    enTitle: "Warm, Spicy & Woody",
    subtitle: "ترکیب عود، چرم، ادویه‌های شرقی و چوب‌های اصیل برای فصول سرد و مجالس",
    image: "assets/images/products/LouisVuittonOmbreNomade.jpeg"
  },
  fresh: {
    slug: "fresh",
    title: "عطر خنک و مرکباتی",
    enTitle: "Fresh, Citrus & Aquatic",
    subtitle: "طراوت مرکبات مدیترانه، نسیم دریایی و رایحه‌های انرژی‌بخش روزانه",
    image: "assets/images/products/GiorgioArmaniAcquaDiGio.jpeg"
  },
  sweet: {
    slug: "sweet",
    title: "عطر شیرین و وانیلی",
    enTitle: "Sweet, Vanilla & Gourmand",
    subtitle: "آکوردهای مخملی وانیل ماداگاسکار، عسل، پرالین و کهربای طلایی",
    image: "assets/images/products/TomFordVanillaSexEaude.jpeg"
  },
  popular: {
    slug: "popular",
    title: "پرفروش‌ترین و کلکسیونی",
    enTitle: "Best Sellers & Iconic",
    subtitle: "محبوب‌ترین و ماندگارترین عطرهای نمادین جهان با بالاترین رضایت خریداران",
    image: "assets/images/products/CreedAventusEaudeParfum.jpeg"
  }
};

const PRODUCTS_DATA = [
  // ==================== ۱. عطر مردانه ====================
  {
    id: 1,
    category: "men",
    categories: ["men", "fresh", "popular"],
    categoryName: "عطر مردانه",
    brand: "Chanel",
    brandFa: "شنل",
    nameFa: "بلو شنل پارفوم",
    nameEn: "Bleu de Chanel Parfum",
    concentration: "Parfum",
    year: 2024,
    price: 9850000,
    oldPrice: 11200000,
    discount: 12,
    rating: 4.9,
    reviewsCount: 168,
    isBestSeller: true,
    temper: "معتدل و خنک",
    family: "چوبی آروماتیک",
    season: "چهار فصل",
    longevity: 93,
    sillage: 89,
    image: "assets/images/products/BleudeChanelParfum.jpeg",
    fallbackImage: "assets/images/products/p1.png",
    storyImage: "assets/images/products/p1_banner.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.68, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true },
      { size: "۱۵۰ میل", multiplier: 1.35, stock: true }
    ],
    notes: {
      top: ["پوست لیمو ترش", "ترنج کالابریا", "نعناع تازه", "گیاه درمنه"],
      heart: ["اسطوخودوس", "شمعدانی", "آناناس", "نت‌های سبز"],
      base: ["چوب صندل کالدونیا", "سدر اطلسی", "چوب عنبر", "دانه تونکا"]
    },
    shortDesc: "رایحه‌ای چوبی و مرکباتی با طراوت بی‌نظیر؛ اوج ظرافت و اقتدار مردانه در غلیظ‌ترین نسخه بلو شنل.",
    fullDesc: "بلو شنل پارفوم (Bleu de Chanel Parfum) نماد آزادی و اعتمادبه‌نفس مردانه است. این شاهکار خانه شنل با شروعی درخشان از مرکبات تازه آغاز می‌شود و در نت پایانی با چوب صندل کرمی کالدونیا و سدر اطلسی، امضایی گرم، اشرافی و بسیار ماندگار روی پوست بر جای می‌گذارد."
  },
  {
    id: 2,
    category: "men",
    categories: ["men", "warm", "popular"],
    categoryName: "عطر مردانه",
    brand: "Dior",
    brandFa: "دیور",
    nameFa: "دیور ساواج پارفوم",
    nameEn: "Dior Sauvage Parfum",
    concentration: "Parfum",
    year: 2024,
    price: 10900000,
    oldPrice: 12400000,
    discount: 12,
    rating: 4.9,
    reviewsCount: 224,
    isBestSeller: true,
    temper: "گرم و ادویه‌ای",
    family: "شرقی فوژه",
    season: "چهار فصل",
    longevity: 96,
    sillage: 93,
    image: "assets/images/products/DiorSauvageParfum.jpeg",
    fallbackImage: "assets/images/products/p2.png",
    volumes: [
      { size: "۶۰ میل", multiplier: 0.76, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true },
      { size: "۲۰۰ میل", multiplier: 1.55, stock: true }
    ],
    notes: {
      top: ["ترنج کالابریا", "نارنگی ماندارین", "صمغ لامی"],
      heart: ["چوب صندل سریلانکا"],
      base: ["دانه تونکا", "بخور کندر", "وانیل پاپوآ"]
    },
    shortDesc: "تفسیر غلیظ و شبانه دیور ساواج با درخشش ترنج، چوب صندل سریلانکا و گرمای دانه تونکا.",
    fullDesc: "دیور ساواج پارفوم (Dior Sauvage Parfum) طراوت مرکباتی نسخه کلاسیک را با گرمای چوب صندل، بخور و دانه تونکا پیوند داده است تا رایحه‌ای مقتدر، صیقل‌خورده و بسیار جذاب برای آقایان خلق کند."
  },
  {
    id: 3,
    category: "men",
    categories: ["men", "warm", "fresh"],
    categoryName: "عطر مردانه",
    brand: "Hermès",
    brandFa: "هرمس",
    nameFa: "تق هرمس ادوپرفیوم اینتنس",
    nameEn: "Terre d'Hermès Eau de Parfum Intense",
    concentration: "EDP Intense",
    year: 2024,
    price: 8950000,
    oldPrice: 10100000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 152,
    isBestSeller: false,
    temper: "معتدل و تلخ",
    family: "چوبی معدنی",
    season: "چهار فصل",
    longevity: 91,
    sillage: 87,
    image: "assets/images/products/TerreDHermesEauDeParfum.jpeg",
    fallbackImage: "assets/images/products/p3.png",
    volumes: [
      { size: "۷۵ میل", multiplier: 0.82, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["گریپ‌فروت", "پرتقال خونی"],
      heart: ["نت‌های معدنی", "فلفل سیاه", "شمعدانی"],
      base: ["خس‌خس", "چوب سدر", "صمغ بنزوئین"]
    },
    shortDesc: "امضای کلاسیک و اصیل خانه هرمس با ترکیب مرکبات تلخ، نت‌های معدنی زمین و چوب سدر.",
    fullDesc: "تق هرمس ادوپرفیوم اینتنس داستان پیوند انسان و طبیعت است؛ رایحه‌ای باوقار، مردانه و ماندگار که از طراوت پرتقال و گریپ‌فروت آغاز شده و بر بستری از خس‌خس و چوب‌های اصیل آرام می‌گیرد."
  },
  {
    id: 4,
    category: "men",
    categories: ["men", "warm", "sweet"],
    categoryName: "عطر مردانه",
    brand: "Rabanne",
    brandFa: "پاکو رابان",
    nameFa: "اینویکتوس پارفوم الکسیر",
    nameEn: "Rabanne Invictus Parfum Elixir",
    concentration: "Parfum Elixir",
    year: 2024,
    price: 7850000,
    oldPrice: 8900000,
    discount: 12,
    rating: 4.8,
    reviewsCount: 134,
    isBestSeller: false,
    temper: "گرم و آروماتیک",
    family: "چوبی دریایی",
    season: "پاییز، زمستان و بهار",
    longevity: 92,
    sillage: 90,
    image: "assets/images/products/RabanneInvictusParfumElixir.jpeg",
    fallbackImage: "assets/images/products/p4.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["اسطوخودوس", "فلفل صورتی", "نت‌های دریایی"],
      heart: ["صابون سیاه", "برگ بنفشه", "مورد"],
      base: ["مشک کشمیری", "چوب صندل", "کهربا"]
    },
    shortDesc: "طراحی جام قهرمانی طلایی و مشکی با رایحه‌ای پرانرژی از اسطوخودوس، نت‌های دریایی و چوب صندل.",
    fullDesc: "اینویکتوس پارفوم الکسیر با بطری نمادین طلایی-مشکی خود، ترکیبی جسورانه از طراوت دریایی، اسطوخودوس معطر و پایه گرم چوب صندل و مشک را ارائه می‌دهد."
  },
  {
    id: 5,
    category: "men",
    categories: ["men", "fresh"],
    categoryName: "عطر مردانه",
    brand: "Giorgio Armani",
    brandFa: "جورجیو آرمانی",
    nameFa: "آکوا دی جیو پارفوم",
    nameEn: "Acqua di Giò Parfum",
    concentration: "Parfum",
    year: 2024,
    price: 8900000,
    oldPrice: 9900000,
    discount: 10,
    rating: 4.8,
    reviewsCount: 141,
    isBestSeller: false,
    temper: "خنک و دریایی",
    family: "دریایی آروماتیک",
    season: "بهار و تابستان",
    longevity: 89,
    sillage: 85,
    image: "assets/images/products/GiorgioArmaniAcquaDiGio.jpeg",
    fallbackImage: "assets/images/products/p5.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.7, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true },
      { size: "۱۲۵ میل", multiplier: 1.18, stock: true }
    ],
    notes: {
      top: ["نت‌های دریایی", "ترنج"],
      heart: ["رزماری", "مریم گلی", "شمعدانی"],
      base: ["بخور کندر", "نعناع هندی"]
    },
    shortDesc: "نسیم خنک مدیترانه همراه با عمق دودی بخور و گیاهان معطر در بطری مشکی گرادیانت.",
    fullDesc: "آکوا دی جیو پارفوم طراوت کلاسیک اقیانوسی آرمانی را با رایحه مرموز بخور و رزماری غنی‌تر کرده است تا عطری خنک اما بسیار باوقار و ماندگار برای روزهای گرم و جلسات رسمی ارائه دهد."
  },

  // ==================== ۲. عطر زنانه ====================
  {
    id: 6,
    category: "women",
    categories: ["women", "fresh", "popular"],
    categoryName: "عطر زنانه",
    brand: "Chanel",
    brandFa: "شنل",
    nameFa: "شنل کوکو مادمازل ادوپرفیوم",
    nameEn: "Coco Mademoiselle Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 10400000,
    oldPrice: 11800000,
    discount: 12,
    rating: 5.0,
    reviewsCount: 260,
    isBestSeller: true,
    temper: "معتدل و شیک",
    family: "شرقی گلی",
    season: "چهار فصل",
    longevity: 94,
    sillage: 91,
    image: "assets/images/products/ChanelCocoMademoiselleEaude.jpeg",
    fallbackImage: "assets/images/products/p6.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.72, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["پرتقال سیسیلی", "ترنج کالابریا", "گریپ‌فروت"],
      heart: ["گل رز", "یاس مصری", "میوه لیچی"],
      base: ["نعناع هندی", "وانیل بوربون", "مشک سفید", "خس‌خس"]
    },
    shortDesc: "نماد اصالت و ظرافت پاریسی؛ ترکیب درخشان پرتقال، رز، یاس و نعناع هندی اشرافی.",
    fullDesc: "کوکو مادمازل ادوپرفیوم یکی از ماندگارترین شاهکارهای خانه شنل است که روح آزاد و جسور زنان مدرن را با هارمونی مرکبات تازه، گل‌های بهاری و پایه گرم وانیل و نعناع هندی به تصویر می‌کشد."
  },
  {
    id: 7,
    category: "women",
    categories: ["women", "sweet", "popular"],
    categoryName: "عطر زنانه",
    brand: "Lancôme",
    brandFa: "لانکوم",
    nameFa: "لانکوم لا وی است بل ادوپرفیوم",
    nameEn: "Lancôme La Vie Est Belle EDP",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 8350000,
    oldPrice: 9400000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 192,
    isBestSeller: true,
    temper: "گرم و شیرین",
    family: "گلی میوه‌ای گورماند",
    season: "پاییز و زمستان",
    longevity: 93,
    sillage: 92,
    image: "assets/images/products/LancomeLaVieEstBelleEauDe.jpeg",
    fallbackImage: "assets/images/products/p7.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.72, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["انگور فرنگی سیاه", "گلابی شیرین"],
      heart: ["زنبق پالیدا", "یاس", "شکوفه پرتقال"],
      base: ["پرالین", "وانیل", "نعناع هندی", "دانه تونکا"]
    },
    shortDesc: "رایحه شاد و دلنشین زندگی زیباست با ترکیب زنبق اشرافی، پرالین، وانیل و گلابی.",
    fullDesc: "لا وی است بل لانکوم با ترکیب عصاره طبیعی زنبق، شکوفه پرتقال و نت‌های شیرین پرالین و وانیل، رایحه‌ای گرم، لطیف و بسیار پرطرفدار با پخش بوی عالی خلق کرده است."
  },
  {
    id: 8,
    category: "women",
    categories: ["women", "warm", "sweet"],
    categoryName: "عطر زنانه",
    brand: "Carolina Herrera",
    brandFa: "کارولینا هررا",
    nameFa: "کارولینا هررا گود گرل ادوپرفیوم",
    nameEn: "Carolina Herrera Good Girl EDP",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 8750000,
    oldPrice: 9850000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 208,
    isBestSeller: true,
    temper: "گرم و اغواگر",
    family: "شرقی گلی",
    season: "پاییز و زمستان",
    longevity: 94,
    sillage: 91,
    image: "assets/images/products/CarolinaHerreraGoodGirlEaude.jpeg",
    fallbackImage: "assets/images/products/p8.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۸۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["بادام", "قهوه", "ترنج", "لیمو"],
      heart: ["گل مریم", "یاس سامباک", "ریشه زنبق"],
      base: ["دانه تونکا", "کاکائو", "وانیل", "چوب صندل"]
    },
    shortDesc: "بطری نمادین کفش پاشنه‌بلند سرمه‌ای و طلایی با ترکیب مسحورکننده یاس، کاکائو، قهوه و تونکا.",
    fullDesc: "گود گرل کارولینا هررا تضاد جذاب لطافت گل یاس و مریم را با گرمای عمیق کاکائو، قهوه و دانه تونکا در طراحی بی‌نظیر بطری استیلتو ترکیب کرده است."
  },
  {
    id: 9,
    category: "women",
    categories: ["women", "fresh"],
    categoryName: "عطر زنانه",
    brand: "Dior",
    brandFa: "دیور",
    nameFa: "دیور جادور پارفوم دو",
    nameEn: "Dior J'adore Parfum d'eau",
    concentration: "Parfum d'eau",
    year: 2024,
    price: 9450000,
    oldPrice: 10600000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 147,
    isBestSeller: false,
    temper: "خنک و گلی",
    family: "گلی سفید",
    season: "بهار، تابستان و پاییز",
    longevity: 90,
    sillage: 87,
    image: "assets/images/products/DiorJadoreParfumDeau.jpeg",
    fallbackImage: "assets/images/products/p9.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["بهارنارنج والوریس", "نت‌های سبز تازه"],
      heart: ["یاس سامباک", "مگنولیا چینی"],
      base: ["گل پیچ امین‌الدوله", "رز سفید"]
    },
    shortDesc: "فرمولاسیون نوآورانه بدون الکل خانه دیور در بطری سفید و طلایی با رایحه ناب یاس و بهارنارنج.",
    fullDesc: "دیور جادور پارفوم دو با تکنولوژی انحصاری بر پایه آب و عصاره خالص گل‌ها، طراوت مخملی یاس سامباک، مگنولیا و بهارنارنج را با لطافتی بی‌نظیر روی پوست ماندگار می‌کند."
  },
  {
    id: 10,
    category: "women",
    categories: ["women", "warm", "sweet"],
    categoryName: "عطر زنانه",
    brand: "Yves Saint Laurent",
    brandFa: "ایو سن لورن",
    nameFa: "ایو سن لورن بلک اوپیوم ادوپرفیوم",
    nameEn: "YSL Black Opium Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 8900000,
    oldPrice: 10100000,
    discount: 12,
    rating: 4.9,
    reviewsCount: 198,
    isBestSeller: false,
    temper: "گرم و وانیلی",
    family: "شرقی وانیلی",
    season: "پاییز و زمستان",
    longevity: 93,
    sillage: 90,
    image: "assets/images/products/YSLBlackOpiumEaudeParfum.jpeg",
    fallbackImage: "assets/images/products/p10.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.72, stock: true },
      { size: "۹۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["گلابی", "فلفل صورتی", "شکوفه پرتقال"],
      heart: ["قهوه اسپرسو", "یاس", "بادام تلخ"],
      base: ["وانیل ماداگاسکار", "نعناع هندی", "سدر"]
    },
    shortDesc: "درخشش شبانه قهوه سیاه، وانیل گرم و گل‌های سفید در شیشه مشکی اکلیلی ایو سن لورن.",
    fullDesc: "بلک اوپیوم عطر شب‌های پرشور است؛ آکورد انرژی‌بخش قهوه سیاه در کنار لطافت گل‌های سفید و شیرینی اعتیادآور وانیل، امضایی مدرن و جسورانه خلق می‌کند."
  },

  // ==================== ۳. عطر یونی‌سکس و نیش ====================
  {
    id: 11,
    category: "unisex",
    categories: ["unisex", "niche", "sweet", "popular"],
    categoryName: "عطر یونی‌سکس و نیش",
    brand: "Maison Francis Kurkdjian",
    brandFa: "فرانسیس کرکجان",
    nameFa: "باکارات رژ ۵۴۰ اکستریت",
    nameEn: "Baccarat Rouge 540 Extrait de Parfum",
    concentration: "Extrait de Parfum",
    year: 2024,
    price: 22500000,
    oldPrice: 25200000,
    discount: 11,
    rating: 5.0,
    reviewsCount: 245,
    isBestSeller: true,
    temper: "گرم و اشرافی",
    family: "کهربایی گلی نیش",
    season: "چهار فصل",
    longevity: 99,
    sillage: 98,
    // تصویر اختصاصی این محصول در فایل image_atr.zip موجود نبود؛ تصویر اصلی خودش حفظ شده است
    image: "assets/images/products/p11.png",
    fallbackImage: "assets/images/products/p11.png",
    volumes: [
      { size: "۷۰ میل", multiplier: 1.0, stock: true },
      { size: "۲۰۰ میل", multiplier: 2.15, stock: true }
    ],
    notes: {
      top: ["بادام تلخ مراکشی", "زعفران"],
      heart: ["گل یاس مصری", "چوب سدر"],
      base: ["عنبر سائل", "نت‌های چوبی", "مشک"]
    },
    shortDesc: "قله هنر عطرسازی نیش جهان؛ درخشش زعفران، بادام تلخ و عنبر سائل در بطری سرخ و طلایی.",
    fullDesc: "باکارات رژ ۵۴۰ اکستریت اوج مهارت فرانسیس کرکجان است. حضور بادام تلخ مراکشی و زعفران در کنار عنبر سائل معدنی و یاس مصری، رایحه‌ای کریستالی، گرم و بی‌رقیب می‌سازد که تا روزها روی لباس باقی می‌ماند."
  },
  {
    id: 12,
    category: "unisex",
    categories: ["unisex", "niche", "warm"],
    categoryName: "عطر یونی‌سکس و نیش",
    brand: "Tom Ford",
    brandFa: "تام فورد",
    nameFa: "تام فورد عود وود ادوپرفیوم",
    nameEn: "Tom Ford Oud Wood Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 17900000,
    oldPrice: 19900000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 164,
    isBestSeller: true,
    temper: "گرم و چوبی",
    family: "عودی چوبی لوکس",
    season: "پاییز و زمستان",
    longevity: 93,
    sillage: 89,
    image: "assets/images/products/TomFordOudWoodEaude.jpeg",
    fallbackImage: "assets/images/products/p12.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["هل", "فلفل صورتی", "چوب بلسان"],
      heart: ["چوب عود کمیاب", "چوب صندل", "خس‌خس"],
      base: ["وانیل", "دانه تونکا", "کهربا"]
    },
    shortDesc: "کلاسیک‌ترین شاهکار سری Private Blend تام فورد با اصالت چوب عود، هل و وانیل دودی.",
    fullDesc: "تام فورد عود وود چوب‌های کمیاب شرقی را با ادویه‌های معطر هل و فلفل صورتی و گرمای وانیل صیقل داده است تا رایحه‌ای مرموز، اشرافی و مناسب خانم‌ها و آقایان خاص‌پسند خلق کند."
  },
  {
    id: 13,
    category: "unisex",
    categories: ["unisex", "niche", "warm"],
    categoryName: "عطر یونی‌سکس و نیش",
    brand: "Le Labo",
    brandFa: "له لبو",
    nameFa: "له لبو سانتال ۳۳ ادوپرفیوم",
    nameEn: "Le Labo Santal 33 Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 16400000,
    oldPrice: 18200000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 138,
    isBestSeller: false,
    temper: "معتدل و چوبی",
    family: "چوبی چرمی نیش",
    season: "چهار فصل",
    longevity: 94,
    sillage: 90,
    image: "assets/images/products/LeLaboSantal33EaudeParfum.jpeg",
    fallbackImage: "assets/images/products/p13.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.72, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["گل بنفشه", "هل سبز"],
      heart: ["زنبق", "پاپیروس"],
      base: ["چوب صندل استرالیا", "سدر ویرجینیا", "چرم", "کهربا"]
    },
    shortDesc: "عطر دست‌ساز و کالت نیویورکی با امضای چوب صندل، پاپیروس، زنبق و چرم لطیف.",
    fullDesc: "سانتال ۳۳ مشهورترین عطر خانه نیش له لبو است که با ترکیب چوب صندل کرمی، چوب سدر، هل و رایحه چرمی-دودی پاپیروس، استایلی هنری، خاص و بی‌تکرار به شما می‌بخشد."
  },
  {
    id: 14,
    category: "unisex",
    categories: ["unisex", "niche", "fresh"],
    categoryName: "عطر یونی‌سکس و نیش",
    brand: "Escentric Molecules",
    brandFa: "اسنتریک مولکولز",
    nameFa: "مولکول ۰۱ ادو تویلت",
    nameEn: "Escentric Molecules Molecule 01",
    concentration: "Niche Formula",
    year: 2024,
    price: 9600000,
    oldPrice: 10800000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 119,
    isBestSeller: false,
    temper: "خنک و چوبی",
    family: "چوبی مشکی مینیمال",
    season: "چهار فصل",
    longevity: 91,
    sillage: 88,
    image: "assets/images/products/EscentricMoleculesMolecule.jpeg",
    fallbackImage: "assets/images/products/p14.png",
    volumes: [
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["مولکول خالص Iso E Super"],
      heart: ["آکورد مخملی چوب سدر"],
      base: ["هاله گرم و ابریشمی پوست"]
    },
    shortDesc: "پدیده انقلابی دنیای عطر؛ رایحه مخملی و چوبی که با گرمای پوست هر فرد امضای منحصربه‌فرد می‌سازد.",
    fullDesc: "مولکول ۰۱ بر پایه ۱۰۰٪ مولکول خالص Iso E Super ساخته شده و با شیمی طبیعی پوست ترکیب می‌شود تا هاله‌ای چوبی، ابریشمی و مغناطیسی ایجاد کند که اطرافیان را مجذوب خود می‌سازد."
  },
  {
    id: 15,
    category: "unisex",
    categories: ["unisex", "niche", "warm"],
    categoryName: "عطر یونی‌سکس و نیش",
    brand: "Louis Vuitton",
    brandFa: "لویی ویتون",
    nameFa: "لویی ویتون عنبر نومد",
    nameEn: "Louis Vuitton Ombre Nomade",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 24900000,
    oldPrice: 27800000,
    discount: 10,
    rating: 5.0,
    reviewsCount: 174,
    isBestSeller: true,
    temper: "گرم و سلطنتی",
    family: "عودی رزی نیش",
    season: "پاییز و زمستان",
    longevity: 99,
    sillage: 97,
    image: "assets/images/products/LouisVuittonOmbreNomade.jpeg",
    fallbackImage: "assets/images/products/p15.png",
    volumes: [
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true },
      { size: "۲۰۰ میل", multiplier: 1.75, stock: true }
    ],
    notes: {
      top: ["تمشک", "زعفران"],
      heart: ["گل رز", "شمعدانی", "چوب توس"],
      base: ["چوب عود آسام", "بخور کندر", "صمغ بنزوئین", "چوب عنبر"]
    },
    shortDesc: "گران‌بها‌ترین شاهکار شرقی لویی ویتون با ترکیب عود آسام، گل رز، زعفران و بخور دودی.",
    fullDesc: "عنبر نومد توسط استاد عطرساز ژاک کاوالیه برای عاشقان رایحه‌های عمیق شرقی خلق شده است؛ ترکیب عود خالص آسام با رز دمشقی، زعفران و تمشک ماندگاری بی‌نظیری دارد."
  },
  {
    id: 21,
    category: "niche",
    categories: ["niche", "unisex", "warm"],
    categoryName: "عطر نیش و سلطنتی",
    brand: "Tom Ford",
    brandFa: "تام فورد",
    nameFa: "تام فورد فاکینگ فبیولس ادوپرفیوم",
    nameEn: "Tom Ford Fucking Fabulous EDP",
    concentration: "Private Blend",
    year: 2025,
    price: 19800000,
    oldPrice: 22100000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 183,
    isBestSeller: true,
    temper: "گرم و چرمی",
    family: "چرمی ادویه‌ای نیش",
    season: "پاییز و زمستان",
    longevity: 95,
    sillage: 92,
    image: "assets/images/products/TomFordFuckingFabulousEau.jpeg",
    fallbackImage: "assets/images/products/p21.png",
    storyImage: "assets/images/products/p21_2.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 1.0, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.55, stock: true }
    ],
    notes: {
      top: ["اسطوخودوس", "مریم گلی کلاری"],
      heart: ["بادام تلخ", "چرم اشرافی", "وانیل ماداگاسکار", "ریشه زنبق"],
      base: ["دانه تونکا", "چرم", "چوب کشمیر", "کهربا", "چوب‌های سفید"]
    },
    shortDesc: "رایحه‌ای جسورانه و اغواگر با ترکیبی از بادام تلخ، وانیل و چرم؛ یکی از خاص‌ترین شاهکارهای پرایوت بلند تام فورد.",
    fullDesc: "تام فورد فاکینگ فبیولس (Tom Ford Fucking Fabulous) نماد جسارت، تجمل و منحصربه‌فرد بودن است. ترکیب مخملی بادام تلخ و چرم نرم در کنار وانیل گرم، دانه تونکا و ریشه زنبق، امضایی فراموش‌نشدنی و اشرافی خلق می‌کند."
  },
  {
    id: 22,
    category: "niche",
    categories: ["niche", "unisex", "warm", "sweet"],
    categoryName: "عطر نیش و سلطنتی",
    brand: "By Kilian",
    brandFa: "بای کیلیان",
    nameFa: "بای کیلیان آنجلز شیر ادوپرفیوم",
    nameEn: "By Kilian Angels' Share EDP",
    concentration: "Eau de Parfum",
    year: 2025,
    price: 18900000,
    oldPrice: 21000000,
    discount: 10,
    rating: 5.0,
    reviewsCount: 210,
    isBestSeller: true,
    temper: "گرم و شرقی",
    family: "عسلی چوبی گورماند نیش",
    season: "پاییز و زمستان",
    longevity: 97,
    sillage: 94,
    image: "assets/images/products/ByKilianAngelsShareEaude.jpeg",
    fallbackImage: "assets/images/products/ByKilianAngelsShareEaude.jpeg",
    storyImage: "assets/images/products/p22_2.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 1.0, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.6, stock: true }
    ],
    notes: {
      top: ["عصاره کنیاک بلوطی", "عسل طلایی"],
      heart: ["دارچین سیلان", "دانه تونکا", "چوب بلوط فرانسوی"],
      base: ["پرالین", "وانیل", "چوب صندل"]
    },
    shortDesc: "رایحه‌ای گرم، شرقی و دلنشین با نت‌های عسل، دارچین و چوب بلوط در بطری کریستالی تراش‌خورده.",
    fullDesc: "آنجلز شیر (Angels' Share) شخصی‌ترین شاهکار کیلیان هنسی است که با الهام از بشکه‌های چوب بلوط، عسل طبیعی، دارچین گرم، پرالین و وانیل خلق شده و یکی از تحسین‌شده‌ترین عطرهای نیش جهان محسوب می‌شود."
  },

  // ==================== ۴. پرفروش‌ترین و کلکسیونی ====================
  {
    id: 16,
    category: "popular",
    categories: ["popular", "men", "niche", "fresh"],
    categoryName: "پرفروش‌ترین و کلکسیونی",
    brand: "Creed",
    brandFa: "کرید",
    nameFa: "کرید اونتوس ادوپرفیوم",
    nameEn: "Creed Aventus Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 17800000,
    oldPrice: 19900000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 285,
    isBestSeller: true,
    temper: "معتدل و خنک",
    family: "میوه‌ای چوبی نیش",
    season: "چهار فصل",
    longevity: 94,
    sillage: 91,
    image: "assets/images/products/CreedAventusEaudeParfum.jpeg",
    fallbackImage: "assets/images/products/CreedAventusEaudeParfum.jpeg",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.68, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["آناناس", "ترنج", "انگور فرنگی سیاه", "سیب"],
      heart: ["چوب توس دودی", "نعناع هندی", "یاس مراکشی"],
      base: ["مشک", "خزه بلوط", "عنبر سائل", "وانیل"]
    },
    shortDesc: "پرفروش‌ترین عطر نیش تاریخ؛ ترکیب شاهانه آناناس تازه، چوب توس دودی و خزه بلوط.",
    fullDesc: "کرید اونتوس نماد قدرت، موفقیت و کاریزمای بی‌رقیب است. هارمونی بی‌نظیر آناناس و ترنج در نت آغازی با چوب توس دودی و عنبر سائل پیوند می‌خورد و امضایی فراموش‌نشدنی می‌سازد."
  },
  {
    id: 17,
    category: "popular",
    categories: ["popular", "men", "fresh"],
    categoryName: "پرفروش‌ترین و کلکسیونی",
    brand: "Yves Saint Laurent",
    brandFa: "ایو سن لورن",
    nameFa: "ایو سن لورن وای ادوپرفیوم",
    nameEn: "YSL Y Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 8450000,
    oldPrice: 9500000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 179,
    isBestSeller: false,
    temper: "خنک و آروماتیک",
    family: "فوژه آروماتیک",
    season: "چهار فصل",
    longevity: 91,
    sillage: 89,
    image: "assets/images/products/YSLYEaudeParfum.jpeg",
    fallbackImage: "assets/images/products/YSLYEaudeParfum.jpeg",
    volumes: [
      { size: "۶۰ میل", multiplier: 0.75, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["سیب سبز", "زنجبیل", "ترنج"],
      heart: ["مریم گلی", "توت ارس", "شمعدانی"],
      base: ["چوب عنبر", "دانه تونکا", "سدر", "خس‌خس"]
    },
    shortDesc: "ترکیبی مدرن، پرانرژی و همه‌پسند از سیب سبز، زنجبیل، مریم گلی و چوب عنبر.",
    fullDesc: "YSL Y Eau de Parfum یکی از محبوب‌ترین عطرهای مردانه جهان است که با طراوت سیب و زنجبیل آغاز می‌شود و با گرمای دانه تونکا و چوب سدر، انتخابی ایده‌آل برای استفاده روزانه و رسمی است."
  },
  {
    id: 18,
    category: "popular",
    categories: ["popular", "women", "sweet"],
    categoryName: "پرفروش‌ترین و کلکسیونی",
    brand: "Giorgio Armani",
    brandFa: "جورجیو آرمانی",
    nameFa: "جورجیو آرمانی سی ادوپرفیوم",
    nameEn: "Giorgio Armani Sì Eau de Parfum",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 8600000,
    oldPrice: 9650000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 154,
    isBestSeller: false,
    temper: "معتدل و شیرین",
    family: "شیپره میوه‌ای",
    season: "پاییز، زمستان و بهار",
    longevity: 91,
    sillage: 88,
    image: "assets/images/products/GiorgioArmaniSiEauDeParfum.jpeg",
    fallbackImage: "assets/images/products/GiorgioArmaniSiEauDeParfum.jpeg",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.72, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["شهد انگور فرنگی سیاه"],
      heart: ["رز مای", "گل فریزیا"],
      base: ["وانیل", "نعناع هندی", "آمبروکسان", "نت‌های چوبی"]
    },
    shortDesc: "ظرافت ایتالیایی خانه آرمانی با رایحه انگور فرنگی سیاه، رز مای و وانیل ابریشمی.",
    fullDesc: "عطر زنانه Sì از جورجیو آرمانی ترکیبی شیک، مدرن و لطیف است که با نت میوه‌ای انگور فرنگی سیاه و گل رز، حس وقار و اعتمادبه‌نفس را به بانوان هدیه می‌دهد."
  },
  {
    id: 19,
    category: "popular",
    categories: ["popular", "women", "fresh"],
    categoryName: "پرفروش‌ترین و کلکسیونی",
    brand: "Versace",
    brandFa: "ورساچه",
    nameFa: "ورساچه اروس پور فم ادوپرفیوم",
    nameEn: "Versace Eros Pour Femme EDP",
    concentration: "Eau de Parfum",
    year: 2024,
    price: 7650000,
    oldPrice: 8600000,
    discount: 11,
    rating: 4.7,
    reviewsCount: 121,
    isBestSeller: false,
    temper: "خنک و مرکباتی",
    family: "گلی چوبی مشکی",
    season: "بهار و تابستان",
    longevity: 88,
    sillage: 85,
    image: "assets/images/products/VersaceErosPourFemmeEaude.jpeg",
    fallbackImage: "assets/images/products/VersaceErosPourFemmeEaude.jpeg",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["لیمو سیسیلی", "ترنج کالابریا", "انار"],
      heart: ["شکوفه لیمو", "یاس سامباک", "گل صدتومانی"],
      base: ["چوب صندل", "آمبروکسان", "مشک", "نت‌های چوبی"]
    },
    shortDesc: "بطری طلایی مجلل با نشان مدوسای ورساچه و رایحه درخشان مرکبات سیسیل، یاس و چوب صندل.",
    fullDesc: "ورساچه اروس پور فم در بطری طلایی و جعبه کلکسیونی کشویی عرضه می‌شود و با ترکیب مرکبات درخشان، گل یاس و چوب صندل، رایحه‌ای سلطنتی و پرطراوت دارد."
  },
  {
    id: 20,
    category: "popular",
    categories: ["popular", "women", "sweet"],
    categoryName: "پرفروش‌ترین و کلکسیونی",
    brand: "Dior",
    brandFa: "دیور",
    nameFa: "میس دیور پارفوم (نسخه جدید)",
    nameEn: "Miss Dior Parfum",
    concentration: "Parfum",
    year: 2024,
    price: 9350000,
    oldPrice: 10500000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 187,
    isBestSeller: true,
    temper: "معتدل و شیرین",
    family: "گلی میوه‌ای شیپره",
    season: "چهار فصل",
    longevity: 92,
    sillage: 89,
    image: "assets/images/products/DiorMissDiorParfum.jpeg",
    fallbackImage: "assets/images/products/DiorMissDiorParfum.jpeg",
    volumes: [
      { size: "۵۰ میل", multiplier: 0.74, stock: true },
      { size: "۸۰ میل", multiplier: 1.0, stock: true }
    ],
    notes: {
      top: ["نارنگی ماندارین", "زردآلو", "هلو"],
      heart: ["گل یاس کمیاب", "توت‌فرنگی وحشی", "نت‌های گلی"],
      base: ["نعناع هندی", "چوب عنبر", "سدر", "خزه بلوط"]
    },
    shortDesc: "شاهکار جدید فرانسیس کرکجان برای خانه دیور با پاپیون نقره‌ای و رایحه یاس و توت‌فرنگی وحشی.",
    fullDesc: "میس دیور پارفوم با طراحی کلاسیک و پاپیون بافته‌شده نقره‌ای، تعادلی مدرن میان لطافت میوه‌ای توت‌فرنگی وحشی، شکوه گل یاس و عمق چوبی نعناع هندی ایجاد می‌کند."
  },
  {
    id: 23,
    category: "popular",
    categories: ["popular", "niche", "unisex", "warm", "sweet"],
    categoryName: "عطر نیش و سلطنتی",
    brand: "Tom Ford",
    brandFa: "تام فورد",
    nameFa: "تام فورد وانیلا سکس ادوپرفیوم",
    nameEn: "Tom Ford Vanilla Sex Eau de Parfum",
    concentration: "Private Blend",
    year: 2025,
    price: 21200000,
    oldPrice: 23500000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 162,
    isBestSeller: true,
    temper: "گرم و وانیلی",
    family: "وانیلی کهربایی نیش",
    season: "پاییز و زمستان",
    longevity: 96,
    sillage: 93,
    image: "assets/images/products/TomFordVanillaSexEaude.jpeg",
    fallbackImage: "assets/images/products/p23.png",
    storyImage: "assets/images/products/p23_2.png",
    volumes: [
      { size: "۵۰ میل", multiplier: 1.0, stock: true },
      { size: "۱۰۰ میل", multiplier: 1.55, stock: true }
    ],
    notes: {
      top: ["بادام تلخ"],
      heart: ["عصاره انحصاری وانیل هند", "گل‌های سفید"],
      base: ["وانیل ابسولو", "دانه تونکا", "چوب صندل", "مشک مخملی"]
    },
    shortDesc: "رایحه‌ای اغواگر و شیرین با نت‌های وانیل و مشک؛ تفسیری مدرن و اشرافی از وانیل در کالکشن پرایوت بلند تام فورد.",
    fullDesc: "تام فورد وانیلا سکس (Tom Ford Vanilla Sex) با بهره‌گیری از عصاره انحصاری وانیل هند در کنار بادام تلخ، چوب صندل کرمی و مشک لطیف، رایحه‌ای گرم، عمیق و بی‌نهایت لوکس را در بطری عاجی و طلایی ارائه می‌دهد."
  }
];

function getProductsByCategory(catSlug) {
  if (!catSlug || catSlug === "all") return [...PRODUCTS_DATA];
  return PRODUCTS_DATA.filter(p =>
    p.category === catSlug || (Array.isArray(p.categories) && p.categories.includes(catSlug))
  );
}

function formatPrice(num) {
  return Math.round(num).toLocaleString("fa-IR") + " تومان";
}

function toEnDigits(str) {
  return String(str || "")
    .replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function normalizeFa(str) {
  return toEnDigits(str)
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[‌‏]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
