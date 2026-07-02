export type Locale = "zh" | "en";

export const locales: Locale[] = ["zh", "en"];

export const assetSources = {
  oldSite:
    "https://9intl.9hospital.com.cn/web/portal-web-pc/ static assets, used for logo source files.",
  approvedScreenshot:
    "Temporary crops from customer-approved Visily homepage screenshots; replace with hospital-provided original photos before production launch.",
};

export type Advantage = {
  icon: "Stethoscope" | "ShieldCheck" | "Languages" | "CreditCard";
  title: string;
  description: string;
  href: string;
};

export type HomeContent = {
  lang: string;
  otherLocale: Locale;
  otherLocaleLabel: string;
  brandAlt: string;
  nav: Array<{ label: string; href: string; hasDropdown?: boolean; children?: Array<{ label: string; href: string }> }>;
  searchPlaceholder: string;
  contact: string;
  bookNow: string;
  hero: {
    title: string;
    highlight: string;
    body: string;
    cta: string;
  };
  advantages: {
    title: string;
    subtitle: string;
    items: Advantage[];
  };
  specialty: {
    title: string;
    highlight: string;
    body: string;
    stats: Array<{ value: string; label: string }>;
  };
  symptom: {
    title: string;
    placeholder: string;
    search: string;
    filterTitle: string;
    letters: string[];
  };
  news: {
    title: string;
    more: string;
    ctaText: string;
    items: Array<{
      date: string;
      title: string;
      link: string;
      image: string;
      content: string;
    }>;
  };
  resources: {
    title: string;
    image: string;
    imageAlt: string;
    cta: string;
    items: Array<{ title: string; description: string }>;
  };
  contactModal: {
    title: string;
    phone: { label: string; value: string };
    hours: { label: string; value: string; note: string };
    email: { label: string; value: string };
    address: { label: string; value: string };
  };
  footer: {
    address: string;
    copyright: string;
    quickTitle: string;
    quickLinks: Array<{ label: string; href: string }>;
    supportTitle: string;
    supportLinks: Array<{ label: string; href: string }>;
  };
};

const nav = {
  zh: [
    { label: "首页", href: "/zh" },
    { label: "关于国际医疗部", href: "/zh/about" },
    { label: "特色专业", href: "/zh/specialties" },
    { label: "医生团队", href: "/zh/experts" },
    { label: "就医服务", href: "/zh/services", hasDropdown: true, children: [
      { label: "预约门诊", href: "/zh/appointment" },
      { label: "商保服务", href: "/zh/insurance" },
      { label: "支付介绍", href: "/zh/insurance/payment" }
    ] },
    { label: "健康资讯", href: "/zh/health-info" },
    { label: "联系我们", href: "/zh/contact" },
  ],
  en: [
    { label: "Home", href: "/en" },
    { label: "About IMC", href: "/en/about" },
    { label: "Specialties", href: "/en/specialties" },
    { label: "Doctors", href: "/en/experts" },
    { label: "Services", href: "/en/services", hasDropdown: true, children: [
      { label: "Appointments", href: "/en/appointment" },
      { label: "Insurance", href: "/en/insurance" },
      { label: "Payment Guide", href: "/en/insurance/payment" }
    ] },
    { label: "Health Info", href: "/en/health-info" },
    { label: "Contact Us", href: "/en/contact" },
  ],
};

const letters = [
  "Q",
  "W",
  "E",
  "R",
  "T",
  "Y",
  "U",
  "I",
  "O",
  "P",
  "A",
  "S",
  "D",
  "F",
  "G",
  "H",
  "J",
  "K",
  "L",
  "Z",
  "X",
  "C",
  "V",
  "B",
  "N",
  "M",
];

export const homeContent: Record<Locale, HomeContent> = {
  zh: {
    lang: "zh-CN",
    otherLocale: "en",
    otherLocaleLabel: "EN",
    brandAlt: "上海交通大学医学院附属第九人民医院",
    nav: nav.zh,
    searchPlaceholder: "搜索...",
    contact: "联系我们",
    bookNow: "立即预约",
    hero: {
      title: "上海交通大学医学院附属",
      highlight: "第九人民医院",
      body: "上海交通大学医学院附属第九人民医院始建于 1920 年，是政府主办的非营利性三级甲等综合性医院，以口腔、整复外科、骨科为特色，拥有 5 位工程院院士，学科实力雄厚，是国内知名、国际有影响力的研究型医院",
      cta: "立即预约咨询",
    },
    advantages: {
      title: "核心优势",
      subtitle:
        "凭借上海第九人民医院在口腔与整形领域的百年积淀，为您提供国际标准的医疗照护",
      items: [
        {
          icon: "Stethoscope",
          title: "顶尖专家团队",
          description: "汇集九院重点学科知名专家，提供多学科会诊服务",
          href: "/experts",
        },
        {
          icon: "ShieldCheck",
          title: "前沿医疗设备",
          description: "配备国际一流的诊疗设施，助力精准医疗",
          href: "/about",
        },
        {
          icon: "Languages",
          title: "全英文诊疗环境",
          description: "全程双语导诊，无障碍医患沟通体验",
          href: "/about",
        },
        {
          icon: "CreditCard",
          title: "商保直付便捷",
          description: "对接国内外主流商业保险公司，提供高效便捷的结算流程",
          href: "/insurance",
        },
      ],
    },
    specialty: {
      title: "百年九院，专业领航",
      highlight: "整形与口腔两大核心特色",
      body: "作为国家重点学科，我们的整复外科与口腔医学在国际享有盛誉。我们融合尖端技术与美学理念，为每一位患者量身定制最佳方案，让健康与美丽同步绽放",
      stats: [
        { value: "100+", label: "资深专家团队" },
        { value: "50k+", label: "年均手术量" },
      ],
    },
    symptom: {
      title: "疾病症状搜索",
      placeholder: "请输入疾病关键字搜索，例如：牙髓炎、双眼皮修复...",
      search: "搜索",
      filterTitle: "按首字母筛选",
      letters,
    },
    news: {
      title: "近期动态",
      more: "查看更多",
      ctaText: "查看详情",
      items: [
        {
          date: "2026-05-20",
          title: "九院整复外科专家团队赴海外参加国际学术交流会议",
          link: "/specialties/plastic",
          image: "/61wling/shanghai_nine_hospital/assets/medical-conference.png",
          content: "本次会议汇集了全球顶尖的整形外科专家，共同探讨整形与显微重建外科的前沿技术。我院代表团就“显微外科技术在复杂组织修复中的应用”进行了主题演讲，详细分享了九院近年来在复杂皮瓣移植、数字化精准修复及显微淋巴外科领域的突破性成果与宝贵临床经验，获得与会国际专家的高度赞誉与广泛关注。",
        },
        {
          date: "2026-05-15",
          title: "最新公告：口腔颌面科暑期专家门诊预约指南",
          link: "/appointment",
          image: "/61wling/shanghai_nine_hospital/assets/treatment-room.png",
          content: "为满足广大患者在暑期特别是学生群体的就诊需求，上海九院口腔颌面科特制定暑期专家门诊预约指南。本次暑期门诊将增设正畸、拔牙及牙体牙髓专科的专家号源，并优化线上预约系统与分时段就诊流程，缩短患者在院等候时间。建议患者提前通过官方微信号或国际诊疗中心热线进行预约。",
        },
        {
          date: "2026-05-10",
          title: "我院成功举办“世界无烟日”大型义诊宣教活动",
          link: "/about",
          image: "/61wling/shanghai_nine_hospital/assets/receptionist.png",
          content: "在第三十九个“世界无烟日”到来之际，我院组织呼吸内科、心血管内科及健康管理中心的多位知名专家，在门诊大厅举办了大型义诊与科普宣教活动。活动现场设立了免费戒烟咨询台、血压血糖测量点，并向市民分发健康宣教手册，普及吸烟对心脑血管及呼吸系统的危害，助力健康社区建设。",
        },
      ],
    },
    resources: {
      title: "汇聚顶尖资源，服务全球健康",
      image: "/61wling/shanghai_nine_hospital/assets/premium-area.png",
      imageAlt: "国际化高端诊疗区",
      cta: "更多关于我们",
      items: [
        {
          title: "国际化诊疗标准",
          description:
            "参照JCI国际医疗认证标准，提供多语种全程导诊，实现与国际接轨的高品质医疗服务体验",
        },
        {
          title: "学科优势集群",
          description:
            "依托九院口腔、整复外科等国家级重点学科，由顶尖专家领衔，为患者提供精准的个性化诊疗方案",
        },
        {
          title: "高端舒适环境",
          description:
            "独立私密的诊疗区域，配备五星级设施，致力于在专业救治的同时，营造宁静、尊贵的康复氛围",
        },
      ],
    },
    contactModal: {
      title: "联系信息",
      phone: { label: "服务热线", value: "+0086 021-53314069，021-50827131" },
      hours: { label: "工作时间", value: "08:00-17:00 (GMT+8)", note: "(工作日，节假日除外)" },
      email: { label: "邮箱", value: "ninthintl@sh9hospital.org.cn" },
      address: { label: "地址", value: "上海市浦东新区高科西路1908号" },
    },
    footer: {
      address: "上海市黄浦区制造局路639号",
      copyright: "© 2024 Shanghai Ninth People's Hospital. All Rights Reserved.",
      quickTitle: "快速链接",
      quickLinks: [
        { label: "特色科室", href: "/zh/specialties" },
        { label: "专家团队", href: "/zh/experts" },
        { label: "就医流程", href: "/zh/appointment" },
        { label: "商保合作伙伴", href: "/zh/insurance" },
      ],
      supportTitle: "患者支持",
      supportLinks: [
        { label: "联系我们", href: "/zh/contact" },
      ],
    },
  },
  en: {
    lang: "en",
    otherLocale: "zh",
    otherLocaleLabel: "中文",
    brandAlt:
      "Shanghai Ninth People's Hospital, Shanghai JiaoTong University School of Medicine",
    nav: nav.en,
    searchPlaceholder: "Search...",
    contact: "Contact Us",
    bookNow: "Book Now",
    hero: {
      title: "Shanghai Ninth People's Hospital,",
      highlight: "Shanghai JiaoTong University School of Medicine",
      body: "Founded in 1920, Shanghai Ninth People's Hospital is a government-run non-profit Grade 3A comprehensive hospital. Renowned for its Stomatology, Plastic & Reconstructive Surgery, and Orthopedics, it hosts 5 academicians and is a leading research-oriented hospital in China with global influence.",
      cta: "Book Now",
    },
    advantages: {
      title: "Core Advantages",
      subtitle:
        "Leveraging a century of expertise in dentistry and plastic surgery, we provide international standard medical care.",
      items: [
        {
          icon: "Stethoscope",
          title: "Top Expert Team",
          description:
            "Gathering renowned experts from key disciplines for multi-disciplinary consultations.",
          href: "/experts",
        },
        {
          icon: "ShieldCheck",
          title: "Advanced Equipment",
          description:
            "Equipped with world-class diagnostic facilities for precision medical care.",
          href: "/about",
        },
        {
          icon: "Languages",
          title: "English Environment",
          description:
            "Bilingual guidance throughout for barrier-free patient-doctor communication.",
          href: "/about",
        },
        {
          icon: "CreditCard",
          title: "Direct Billing",
          description:
            "Partnered with global insurers for an efficient and convenient billing process.",
          href: "/insurance",
        },
      ],
    },
    specialty: {
      title: "Century of Excellence",
      highlight: "Plastic & Dental Core Specialties",
      body: "As national key disciplines, our plastic surgery and stomatology are internationally renowned. We integrate cutting-edge technology with aesthetic concepts to tailor the best solutions for every patient.",
      stats: [
        { value: "100+", label: "Senior Specialist Team" },
        { value: "50k+", label: "Annual Surgery Volume" },
      ],
    },
    symptom: {
      title: "Search Symptoms",
      placeholder: "Enter keywords, e.g., Pulpitis, Double Eyelid Repair...",
      search: "Search",
      filterTitle: "Filter by Initial Letter",
      letters,
    },
    news: {
      title: "Latest News",
      more: "View More",
      ctaText: "View Details",
      items: [
        {
          date: "2026-05-20",
          title: "Expert Team Attends International Academic Exchange",
          link: "/specialties/plastic",
          image: "/61wling/shanghai_nine_hospital/assets/medical-conference.png",
          content: "This congress gathered leading plastic surgery experts globally. Our delegation delivered keynote presentations on 'Microsurgery in Complex Tissue Repair', sharing our recent clinical breakthroughs and surgical outcomes in vascularized flap transfer and supermicrosurgery, which received outstanding recognition from the global medical community.",
        },
        {
          date: "2026-05-15",
          title: "Summer Expert Outpatient Appointment Guide",
          link: "/appointment",
          image: "/61wling/shanghai_nine_hospital/assets/treatment-room.png",
          content: "To meet the surging demand during the summer vacation, our Stomatology department has released a guide for summer expert outpatient services. We have added extra booking slots for orthodontics, tooth extraction, and pediatric dentistry, while optimizing our scheduling to reduce wait times. Patients are advised to book via our hotline.",
        },
        {
          date: "2026-05-10",
          title: "World No Tobacco Day Free Consultation Event",
          link: "/about",
          image: "/61wling/shanghai_nine_hospital/assets/receptionist.png",
          content: "On the occasion of World No Tobacco Day, our hospital organized a large-scale free medical consultation and health education event in the main lobby. Experts from Respiratory, Cardiology, and Health Management departments provided free check-ups, smoking cessation guidance, and distributed pamphlets to promote a tobacco-free lifestyle.",
        },
      ],
    },
    resources: {
      title: "Elite Resources for Global Health",
      image: "/61wling/shanghai_nine_hospital/assets/premium-area-en.png",
      imageAlt: "Premium Treatment Area",
      cta: "Learn More About Us",
      items: [
        {
          title: "Global Clinical Standards",
          description:
            "Following JCI international medical standards, providing multi-language guidance for a high-quality global service experience.",
        },
        {
          title: "Leading Disciplinary Clusters",
          description:
            "Leveraging national key disciplines like stomatology and plastic surgery to provide precise personalized treatment.",
        },
        {
          title: "Premium Comfortable Environment",
          description:
            "Private and independent treatment areas equipped with five-star facilities to create a serene recovery atmosphere.",
        },
      ],
    },
    contactModal: {
      title: "Contact Information",
      phone: { label: "Service Hotline", value: "+0086 021-53314069, 021-50827131" },
      hours: { label: "Operating Hours", value: "08:00-17:00 (GMT+8)", note: "(excluding weekends and holidays)" },
      email: { label: "Email", value: "ninthintl@sh9hospital.org.cn" },
      address: { label: "Address", value: "No. 1908 Gaoke West Road, Pudong New Area, Shanghai" },
    },
    footer: {
      address: "639 Zhizaoju Road, Huangpu District, Shanghai",
      copyright: "© 2024 Shanghai Ninth People's Hospital. All Rights Reserved.",
      quickTitle: "Quick Links",
      quickLinks: [
        { label: "Specialties", href: "/en/specialties" },
        { label: "Expert Team", href: "/en/experts" },
        { label: "Patient Journey", href: "/en/appointment" },
        { label: "Insurance Partners", href: "/en/insurance" },
      ],
      supportTitle: "Patient Support",
      supportLinks: [
        { label: "Contact Us", href: "/en/contact" },
      ],
    },
  },
};
