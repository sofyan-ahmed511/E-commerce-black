import { Experience, Project, Skill, Product, Translations, Language } from './types';

// Image URL Constants for easy swapping
const IMG_HEADPHONES = 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800';
const IMG_WATCH = 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800';
const IMG_EARBUDS = 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800';
const IMG_SPEAKER = 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&q=80&w=800';
const IMG_VR = 'https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?auto=format&fit=crop&q=80&w=800';
const IMG_MOUSE = 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800';
const IMG_KEYBOARD = 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800';
const IMG_FITNESS = 'https://images.unsplash.com/photo-1557858310-9052820906f7?auto=format&fit=crop&q=80&w=800';

export const TRANSLATIONS: Record<string, Translations & { promo: any }> = {
  en: {
    nav: {
      home: 'Home',
      shop: 'Shop',
      story: 'Story',
      order: 'Order',
      dashboard: 'Dashboard',
      login: 'Login',
      signout: 'Sign Out',
      navigate: 'Navigate to'
    },
    hero: {
      title1: 'Pure Sound',
      title2: 'Beyond Noise.',
      title3: 'Listen Without Limits.',
      cta: 'Explore Audio',
      view3d: 'View In 3D',
      feature1: 'Active Noise Cancellation, Silence the World',
      feature2: 'Lossless Audio. Studio Quality Anywhere',
      feature3: 'All-Day Battery. 40 Hours Playback'
    },
    promo: {
      label: 'Engineering',
      headline: 'Designed for Immersion',
      description: 'Experience soundscapes with zero compromise. Our proprietary acoustic drivers deliver a frequency response that goes beyond human hearing, ensuring you feel every vibration.'
    },
    shop: {
      title: 'Audio & Tech',
      subtitle: 'Premium electronics engineered for the audiophile and the modern professional.',
      filter: 'Filter',
      addToCart: 'Add to Cart',
      viewDetails: 'View Details',
      filters: ['All', 'Audio', 'Wearables', 'Accessories']
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is currently empty.',
      shopNow: 'Start Shopping',
      summary: 'Order Summary',
      subtotal: 'Subtotal',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      item: 'Item',
      price: 'Price',
      qty: 'Qty',
      remove: 'Remove'
    },
    story: {
      title: 'Our Sonic Legacy',
      subtitle: 'Crafting the future of sound since 2024.',
      aboutTitle: 'The VEXON Philosophy',
      aboutText: 'We believe that technology should fade into the background, leaving only pure experience. Our audio devices are tuned by world-class engineers to deliver sound exactly as the artist intended.',
      visionTitle: 'Sustainable Innovation',
      visionText: 'Every VEXON product is crafted from 80% recycled aluminum and ocean-bound plastics, proving that premium design does not have to cost the Earth.'
    },
    order: {
      checkout: 'Checkout',
      shipping: 'Shipping Details',
      firstName: 'First Name',
      lastName: 'Last Name',
      address: 'Address',
      payment: 'Payment',
      cardNumber: 'Card Number',
      expiry: 'Expiry',
      cvc: 'CVC',
      summary: 'Order Summary',
      subtotal: 'Subtotal',
      total: 'Total',
      placeOrder: 'Place Order'
    },
    auth: {
      welcomeBack: 'Welcome Back',
      createAccount: 'Create Account',
      loginDesc: 'Enter your credentials to access your dashboard',
      signupDesc: 'Join the VEXON community today',
      fullName: 'Full Name',
      email: 'Email Address',
      password: 'Password',
      signIn: 'Sign In',
      signUp: 'Sign Up',
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?"
    },
    dashboard: {
      overview: 'Overview',
      myOrders: 'My Orders',
      settings: 'Settings',
      signOut: 'Sign Out',
      recentActivity: 'Recent Activity',
      viewAll: 'View All',
      totalOrders: 'Total Orders',
      totalSpent: 'Total Spent',
      activeShipments: 'Active Shipments',
      orderHistory: 'Order History',
      accountSettings: 'Account Settings',
      profileInfo: 'Profile Information',
      saveChanges: 'Save Changes',
      status: {
        delivered: 'Delivered',
        shipped: 'Shipped',
        processing: 'Processing'
      }
    },
    skills: {
      title: 'Technical Proficiency',
      subtitle: 'Expertise',
      philosophyTitle: 'Philosophy',
      philosophyDesc: 'I believe in tools that empower, not constrain. My stack is chosen for stability, scalability, and developer experience.',
      coreStack: 'Core Stack',
      capabilities: 'Capabilities'
    },
    projects: {
      title: 'Featured Collections',
      subtitle: 'Exclusive Drops'
    },
    experience: {
      title: 'Our Journey'
    },
    contact: {
      title1: "Join the",
      title2: "Inner Circle.",
      email: 'Email',
      socials: 'Socials',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Enter your email for exclusive access',
      msgPlaceholder: 'Message',
      send: 'Subscribe',
      footer: '© 2025 VEXON. All rights reserved.'
    },
    productDetails: {
      backToShop: 'Back to Shop',
      addToCart: 'Add to Cart',
      features: 'Key Features',
      specifications: 'Specifications'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      shop: 'المتجر',
      story: 'قصتنا',
      order: 'اطلب',
      dashboard: 'لوحة التحكم',
      login: 'دخول',
      signout: 'خروج',
      navigate: 'انتقل إلى'
    },
    hero: {
      title1: 'صوت نقي',
      title2: 'يتجاوز الضجيج.',
      title3: 'استمع بلا حدود.',
      cta: 'اكتشف الصوتيات',
      view3d: 'عرض ثلاثي الأبعاد',
      feature1: 'إلغاء ضوضاء نشط، اصمت العالم',
      feature2: 'صوت عالي الدقة. جودة استوديو أينما كنت',
      feature3: 'بطارية تدوم طوال اليوم. 40 ساعة تشغيل'
    },
    promo: {
      label: 'هندسة',
      headline: 'صمم للانغماس',
      description: 'جرب مناظر صوتية بدون أي مساومة. توفر مشغلاتنا الصوتية الحصرية استجابة ترددية تتجاوز السمع البشري، مما يضمن أن تشعر بكل اهتزاز.'
    },
    shop: {
      title: 'صوتيات وتقنيات',
      subtitle: 'إلكترونيات فاخرة مصممة لعشاق الصوت والمحترفين المعاصرين.',
      filter: 'تصفية',
      addToCart: 'أضف للسلة',
      viewDetails: 'عرض التفاصيل',
      filters: ['الكل', 'صوتيات', 'ساعات', 'إكسسوارات']
    },
    cart: {
      title: 'سلة التسوق',
      empty: 'سلة التسوق فارغة حالياً.',
      shopNow: 'ابدأ التسوق',
      summary: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      total: 'الإجمالي',
      checkout: 'إتمام الشراء',
      item: 'المنتج',
      price: 'السعر',
      qty: 'الكمية',
      remove: 'حذف'
    },
    story: {
      title: 'إرثنا الصوتي',
      subtitle: 'نصنع مستقبل الصوت منذ عام 2024.',
      aboutTitle: 'فلسفة فيكسون',
      aboutText: 'نؤمن بأن التكنولوجيا يجب أن تختفي في الخلفية، تاركة فقط التجربة النقية. أجهزتنا الصوتية مضبوطة بواسطة مهندسين عالميين لتقديم الصوت تماماً كما أراد الفنان.',
      visionTitle: 'ابتكار مستدام',
      visionText: 'كل منتج من فيكسون مصنوع من 80% ألمنيوم معاد تدويره وبلاستيك محيطي، مما يثبت أن التصميم الفاخر لا يجب أن يكلف الكوكب.'
    },
    order: {
      checkout: 'إتمام الطلب',
      shipping: 'تفاصيل الشحن',
      firstName: 'الاسم الأول',
      lastName: 'الاسم الأخير',
      address: 'العنوان',
      payment: 'الدفع',
      cardNumber: 'رقم البطاقة',
      expiry: 'تاريخ الانتهاء',
      cvc: 'رمز الأمان',
      summary: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      total: 'الإجمالي',
      placeOrder: 'تأكيد الطلب'
    },
    auth: {
      welcomeBack: 'مرحبًا بعودتك',
      createAccount: 'إنشاء حساب',
      loginDesc: 'أدخل بياناتك للوصول إلى لوحة التحكم',
      signupDesc: 'انضم إلى مجتمع فيكسون اليوم',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      signIn: 'تسجيل الدخول',
      signUp: 'إنشاء حساب',
      noAccount: "ليس لديك حساب؟",
      hasAccount: "لديك حساب بالفعل؟"
    },
    dashboard: {
      overview: 'نظرة عامة',
      myOrders: 'طلباتي',
      settings: 'الإعدادات',
      signOut: 'تسجيل الخروج',
      recentActivity: 'النشاط الأخير',
      viewAll: 'عرض الكل',
      totalOrders: 'إجمالي الطلبات',
      totalSpent: 'إجمالي الإنفاق',
      activeShipments: 'شحنات نشطة',
      orderHistory: 'سجل الطلبات',
      accountSettings: 'إعدادات الحساب',
      profileInfo: 'معلومات الملف الشخصي',
      saveChanges: 'حفظ التغييرات',
      status: {
        delivered: 'تم التوصيل',
        shipped: 'تم الشحن',
        processing: 'قيد المعالجة'
      }
    },
    skills: {
      title: 'الكفاءة التقنية',
      subtitle: 'الخبرة',
      philosophyTitle: 'الفلسفة',
      philosophyDesc: 'أؤمن بالأدوات التي تمكّن ولا تقيّد. تم اختيار تقنياتي بناءً على الاستقرار، القابلية للتوسع، وتجربة المطور.',
      coreStack: 'التقنيات الأساسية',
      capabilities: 'القدرات'
    },
    projects: {
      title: 'مجموعات مميزة',
      subtitle: 'إصدارات حصرية'
    },
    experience: {
      title: 'رحلتنا'
    },
    contact: {
      title1: "انضم إلى",
      title2: "الدائرة الخاصة.",
      email: 'البريد',
      socials: 'التواصل',
      namePlaceholder: 'اسمك',
      emailPlaceholder: 'أدخل بريدك الإلكتروني للحصول على عروض حصرية',
      msgPlaceholder: 'الرسالة',
      send: 'اشترك',
      footer: '© 2025 فيكسون. جميع الحقوق محفوظة.'
    },
    productDetails: {
      backToShop: 'العودة للمتجر',
      addToCart: 'أضف للسلة',
      features: 'الميزات الرئيسية',
      specifications: 'المواصفات'
    }
  }
};

const PRODUCTS_DATA = {
  en: [
    {
      id: '1',
      name: 'VEXON STUDIO PRO',
      price: 349,
      description: 'Over-ear noise cancelling headphones with industry-leading sound and adaptive transparency.',
      imageUrl: IMG_HEADPHONES,
      category: 'Audio',
      rating: 4.9,
      reviews: 128,
      specs: ['ANC Gen 2', '40hr Battery', 'Spatial Audio']
    },
    {
      id: '2',
      name: 'VEXON WATCH ULTRA',
      price: 799,
      description: 'Rugged titanium smartwatch built for endurance athletes and outdoor adventurers.',
      imageUrl: IMG_WATCH,
      category: 'Wearables',
      rating: 4.8,
      reviews: 85,
      specs: ['Titanium Body', '100m Water', 'GPS Dual-Freq']
    },
    {
      id: '3',
      name: 'VEXON PODS AIR',
      price: 199,
      description: 'Ultra-light wireless earbuds with crystal clear voice isolation and deep bass.',
      imageUrl: IMG_EARBUDS,
      category: 'Audio',
      rating: 4.7,
      reviews: 210,
      specs: ['IPX4', 'MagSafe', 'Lossless']
    },
    {
      id: '4',
      name: 'VEXON HOME',
      price: 299,
      description: 'High-fidelity smart speaker that fills any room with rich, 360-degree sound.',
      imageUrl: IMG_SPEAKER,
      category: 'Audio',
      rating: 4.9,
      reviews: 54,
      specs: ['AirPlay 2', 'Voice Control', 'Stereo Pair']
    },
    {
      id: '5',
      name: 'VEXON VR-X',
      price: 999,
      description: 'Next generation virtual reality headset with 8K resolution per eye.',
      imageUrl: IMG_VR,
      category: 'Accessories',
      rating: 4.6,
      reviews: 32,
      specs: ['8K Display', 'Eye Tracking', 'Wireless']
    },
    {
      id: '6',
      name: 'VEXON GAMING MOUSE',
      price: 129,
      description: 'Ultra-lightweight wireless gaming mouse with 30K DPI sensor.',
      imageUrl: IMG_MOUSE,
      category: 'Accessories',
      rating: 4.8,
      reviews: 112,
      specs: ['30K DPI', '58g Weight', 'Wireless']
    },
    {
      id: '7',
      name: 'VEXON MECH KEYBOARD',
      price: 249,
      description: 'Custom machined aluminum mechanical keyboard with hot-swappable switches.',
      imageUrl: IMG_KEYBOARD,
      category: 'Accessories',
      rating: 4.9,
      reviews: 204,
      specs: ['Aluminum Case', 'RGB', 'QMK/VIA']
    },
    {
      id: '8',
      name: 'VEXON PULSE BAND',
      price: 99,
      description: 'Minimalist fitness tracker for health monitoring and sleep analysis.',
      imageUrl: IMG_FITNESS,
      category: 'Wearables',
      rating: 4.5,
      reviews: 500,
      specs: ['HR Monitor', '7 Day Battery', 'Waterproof']
    }
  ],
  ar: [
    {
      id: '1',
      name: 'فيكسون ستوديو برو',
      price: 349,
      description: 'سماعات رأس مانعة للضوضاء مع صوت رائد في الصناعة وشفافية تكيفية.',
      imageUrl: IMG_HEADPHONES,
      category: 'صوتيات',
      rating: 4.9,
      reviews: 128,
      specs: ['عزل ضوضاء', 'بطارية 40 ساعة', 'صوت مكاني']
    },
    {
      id: '2',
      name: 'ساعة فيكسون ألترا',
      price: 799,
      description: 'ساعة ذكية متينة من التيتانيوم مصممة لرياضيي التحمل والمغامرين في الهواء الطلق.',
      imageUrl: IMG_WATCH,
      category: 'ساعات',
      rating: 4.8,
      reviews: 85,
      specs: ['جسم تيتانيوم', 'مقاومة ماء 100م', 'GPS مزدوج']
    },
    {
      id: '3',
      name: 'فيكسون بودز إير',
      price: 199,
      description: 'سماعات أذن لاسلكية خفيفة للغاية مع عزل صوت نقي وباس عميق.',
      imageUrl: IMG_EARBUDS,
      category: 'صوتيات',
      rating: 4.7,
      reviews: 210,
      specs: ['مقاومة ماء', 'شحن لاسلكي', 'صوت نقي']
    },
    {
      id: '4',
      name: 'فيكسون هوم',
      price: 299,
      description: 'مكبر صوت ذكي عالي الدقة يملأ أي غرفة بصوت غني بزاوية 360 درجة.',
      imageUrl: IMG_SPEAKER,
      category: 'صوتيات',
      rating: 4.9,
      reviews: 54,
      specs: ['AirPlay 2', 'تحكم صوتي', 'اقتران ستيريو']
    },
    {
      id: '5',
      name: 'فيكسون VR-X',
      price: 999,
      description: 'نظارة واقع افتراضي من الجيل التالي بدقة 8K لكل عين.',
      imageUrl: IMG_VR,
      category: 'إكسسوارات',
      rating: 4.6,
      reviews: 32,
      specs: ['شاشة 8K', 'تتبع العين', 'لاسلكي']
    },
    {
      id: '6',
      name: 'فيكسون ماوس ألعاب',
      price: 129,
      description: 'ماوس ألعاب لاسلكي خفيف الوزن للغاية مع مستشعر 30K DPI.',
      imageUrl: IMG_MOUSE,
      category: 'إكسسوارات',
      rating: 4.8,
      reviews: 112,
      specs: ['30K DPI', '58g الوزن', 'لاسلكي']
    },
    {
      id: '7',
      name: 'لوحة مفاتيح فيكسون',
      price: 249,
      description: 'لوحة مفاتيح ميكانيكية مصنوعة من الألمنيوم المخصص مع مفاتيح قابلة للتبديل السريع.',
      imageUrl: IMG_KEYBOARD,
      category: 'إكسسوارات',
      rating: 4.9,
      reviews: 204,
      specs: ['هيكل ألمنيوم', 'إضاءة RGB', 'QMK/VIA']
    },
    {
      id: '8',
      name: 'سوار فيكسون بالس',
      price: 99,
      description: 'متتبع لياقة بدنية بسيط لمراقبة الصحة وتحليل النوم.',
      imageUrl: IMG_FITNESS,
      category: 'ساعات',
      rating: 4.5,
      reviews: 500,
      specs: ['مراقب نبضات', 'بطارية 7 أيام', 'مقاوم للماء']
    }
  ]
};

export const getProducts = (lang: Language) => PRODUCTS_DATA[lang] as Product[];

export const RESUME_CONTEXT = `
  You are Musaaed, the AI assistant for Sofyan Ahmed, the creator of VEXON Electronics.
  Your goal is to help customers find the best headphones and watches, and explain Sofyan's vision.
  Tone: Professional, Tech-savvy, Helpful, Minimalist.
  Style: Short sentences. Focus on specs and benefits.
`;

// Populated Projects/Collections Data for Carousel
const PROJECTS_DATA = {
  en: [
    {
      id: 'c1',
      title: 'The Midnight Collection',
      description: 'A limited edition series of our flagship headphones in matte black finish with carbon fiber accents.',
      category: 'Limited Edition',
      tags: ['Audio', 'Premium', 'Black'],
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    },
    {
      id: 'c2',
      title: 'Pro Series Bundle',
      description: 'Complete studio setup including the Studio Pro headphones and Home Speaker for maximum fidelity.',
      category: 'Bundle',
      tags: ['Professional', 'Studio', 'Offer'],
      imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    },
    {
      id: 'c3',
      title: 'Active Life Gear',
      description: 'Water-resistant wearables designed to keep up with your most intense workouts.',
      category: 'Collection',
      tags: ['Sport', 'Waterproof', 'Durable'],
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    }
  ],
  ar: [
    {
      id: 'c1',
      title: 'مجموعة منتصف الليل',
      description: 'إصدار محدود من سماعاتنا الرائدة بلمسة نهائية باللون الأسود غير اللامع مع لمسات من ألياف الكربون.',
      category: 'إصدار محدود',
      tags: ['صوتيات', 'فاخر', 'أسود'],
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    },
    {
      id: 'c2',
      title: 'حزمة السلسلة الاحترافية',
      description: 'إعداد استوديو كامل يتضمن سماعات ستوديو برو ومكبر الصوت المنزلي لأقصى دقة صوت.',
      category: 'حزمة',
      tags: ['احترافي', 'استوديو', 'عرض'],
      imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    },
    {
      id: 'c3',
      title: 'معدات الحياة النشطة',
      description: 'أجهزة قابلة للارتداء مقاومة للماء مصممة لمواكبة أكثر تمارينك كثافة.',
      category: 'مجموعة',
      tags: ['رياضة', 'مقاوم للماء', 'متين'],
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
      featured: true,
      demoUrl: '#'
    }
  ]
};
export const getProjects = (lang: Language) => PROJECTS_DATA[lang] as Project[];

export const SKILLS: Skill[] = [
  { name: 'Audio Engineering', level: 95, category: 'Tools', fullMark: 100 },
  { name: 'Industrial Design', level: 90, category: 'Design', fullMark: 100 },
  { name: 'Sustainability', level: 100, category: 'Frontend', fullMark: 100 },
  { name: 'Acoustics', level: 85, category: 'Backend', fullMark: 100 }
];

const EXPERIENCES_DATA = { 
  en: [
    {
      id: '1',
      role: 'Global Expansion',
      company: 'London Flagship',
      period: '2025',
      description: ['Opened our largest physical store in Covent Garden, featuring a dedicated sound isolation chamber.'],
      skills: ['Retail', 'Design']
    },
    {
      id: '2',
      role: 'Product Launch',
      company: 'VEXON STUDIO PRO',
      period: '2024',
      description: ['Released our award-winning ANC headphones, praised by TechRadar and The Verge for class-leading clarity.'],
      skills: ['R&D', 'Engineering']
    },
    {
      id: '3',
      role: 'Foundation',
      company: 'VEXON Labs',
      period: '2022',
      description: ['Founded with a mission to eliminate the barrier between artist and listener.'],
      skills: ['Startup', 'Vision']
    }
  ], 
  ar: [
    {
      id: '1',
      role: 'التوسع العالمي',
      company: 'متجر لندن الرئيسي',
      period: '2025',
      description: ['افتتاح أكبر متاجرنا الفعلية في كوفنت غاردن، ويضم غرفة عزل صوت مخصصة.'],
      skills: ['تجارة التجزئة', 'تصميم']
    },
    {
      id: '2',
      role: 'إطلاق المنتج',
      company: 'فيكسون ستوديو برو',
      period: '2024',
      description: ['إطلاق سماعات الرأس الحائزة على جوائز، والتي أشاد بها TechRadar و The Verge لوضوحها الرائد.'],
      skills: ['بحث وتطوير', 'هندسة']
    },
    {
      id: '3',
      role: 'التأسيس',
      company: 'مختبرات فيكسون',
      period: '2022',
      description: ['تأسست بمهمة إزالة الحاجز بين الفنان والمستمع.'],
      skills: ['شركة ناشئة', 'رؤية']
    }
  ]
};
export const getExperiences = (lang: Language) => EXPERIENCES_DATA[lang] as Experience[];