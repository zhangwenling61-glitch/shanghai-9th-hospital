import type { Locale } from "@/content/home";

export type DepartmentCard = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
};

export type SpecialtiesContent = {
  title: string;
  intro: string;
  searchPlaceholder: string;
  searchButton: string;
  listTitle: string;
  totalText: string;
  detailLabel: string;
  endOfList: string;
  departments: DepartmentCard[];
};

const imageById: Record<string, string> = {
  plastic: "/61wling/shanghai_nine_hospital/assets/dept-plastic.png",
  stomatology: "/61wling/shanghai_nine_hospital/assets/dept-dental.png",
  ent: "/61wling/shanghai_nine_hospital/assets/dept-ent.png",
  ophthalmology: "/61wling/shanghai_nine_hospital/assets/dept-eye.png",
  orthopedics: "/61wling/shanghai_nine_hospital/assets/dept-orthopedics.png",
};

export const specialtiesContent: Record<Locale, SpecialtiesContent> = {
  zh: {
    title: "特色科室与专科服务",
    intro:
      "汇聚上海第九人民医院顶尖医疗资源，为国际患者提供覆盖口腔、整形、眼科等全方位的精细化诊疗服务",
    searchPlaceholder: "搜索科室名称或关键词...",
    searchButton: "搜索",
    listTitle: "科室列表",
    totalText: "共发现 5 个特色科室",
    detailLabel: "查看详情",
    endOfList: "已展示全部特色科室",
    departments: [
      {
        id: "plastic",
        name: "整复外科",
        description: "中国整形外科的摇篮，涵盖美容外科、颌面外科等多个国际领先领域",
        tags: ["隆鼻", "拉皮", "修复"],
        image: imageById.plastic,
        imageAlt: "整复外科诊疗环境",
      },
      {
        id: "stomatology",
        name: "口腔科",
        description: "涵盖口腔种植、口腔正畸、牙体牙髓、口腔修复等全领域，配备国际一流诊疗设施",
        tags: ["口腔种植", "口腔正畸", "牙体牙髓"],
        image: imageById.stomatology,
        imageAlt: "口腔科诊疗环境",
      },
      {
        id: "ent",
        name: "耳鼻咽喉头颈外科",
        description: "以复杂疑难听觉疾病诊治为特色，设有听觉植入中心，诊疗技术与设备达到国际先进水平",
        tags: ["听力重建", "听觉植入", "咽喉手术"],
        image: imageById.ent,
        imageAlt: "耳鼻咽喉头颈外科诊疗环境",
      },
      {
        id: "ophthalmology",
        name: "眼科",
        description: "擅长眼眶病、眼整形及各种复杂白内障、青光眼手术",
        tags: ["眼整形", "白内障", "视网膜"],
        image: imageById.ophthalmology,
        imageAlt: "眼科诊疗环境",
      },
      {
        id: "orthopedics",
        name: "骨科",
        description: "以关节外科、脊柱外科为优势，在关节置换与微创脊柱手术领域处于领先地位",
        tags: ["关节置换", "脊柱微创", "骨科重建"],
        image: imageById.orthopedics,
        imageAlt: "骨科诊疗环境",
      },
    ],
  },
  en: {
    title: "Featured Departments and Specialty Services",
    intro:
      "Shanghai Ninth People's Hospital brings together leading clinical resources for refined care across stomatology, plastic surgery, ophthalmology, and more.",
    searchPlaceholder: "Search departments or keywords...",
    searchButton: "Search",
    listTitle: "Department List",
    totalText: "5 featured departments found",
    detailLabel: "View Details",
    endOfList: "All featured departments displayed",
    departments: [
      {
        id: "plastic",
        name: "Plastic Surgery",
        description:
          "A cradle of plastic surgery in China, covering cosmetic surgery, maxillofacial surgery, and other leading fields.",
        tags: ["Rhinoplasty", "Facelift", "Revision"],
        image: imageById.plastic,
        imageAlt: "Plastic surgery clinic environment",
      },
      {
        id: "stomatology",
        name: "Stomatology",
        description:
          "Comprehensive dental services covering dental implantology, orthodontics, endodontics, and oral restoration.",
        tags: ["Implant", "Orthodontics", "Restoration"],
        image: imageById.stomatology,
        imageAlt: "Stomatology clinic environment",
      },
      {
        id: "ent",
        name: "Otorhinolaryngology-Head and Neck Surgery",
        description:
          "Specialized in complex hearing disorders with a state-of-the-art auditory implant center and advanced care.",
        tags: ["Auditory Implant", "Hearing Reconstruction", "Head & Neck"],
        image: imageById.ent,
        imageAlt: "ENT clinic environment",
      },
      {
        id: "ophthalmology",
        name: "Ophthalmology",
        description:
          "Specialized in orbital disease, oculoplastic surgery, cataract, and glaucoma care.",
        tags: ["Oculoplastic", "Cataract", "Retina"],
        image: imageById.ophthalmology,
        imageAlt: "Ophthalmology clinic environment",
      },
      {
        id: "orthopedics",
        name: "Orthopedics",
        description:
          "Renowned in joint replacement, spinal surgery, and minimally invasive orthopedics with international standards.",
        tags: ["Joint Replacement", "Spinal Surgery", "Reconstruction"],
        image: imageById.orthopedics,
        imageAlt: "Orthopedics clinic environment",
      },
    ],
  },
};
