import type { Locale } from "@/content/home";
import { specialtiesContent } from "@/content/specialties";

export type DoctorProfile = {
  id: string;
  name: string;
  title: string;
  summary: string;
  image: string;
};

export type DepartmentDetail = {
  id: string;
  label: string;
  name: string;
  tags: string[];
  heroImage: string;
  heroAlt: string;
  introTitle: string;
  introParagraphs: string[];
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  expertsTitle: string;
  doctorLinkLabel: string;
  doctors: DoctorProfile[];
};

const doctorImages = {
  lihua: "/61wling/shanghai_nine_hospital/assets/doctor-lihua.png",
  zhangmei: "/61wling/shanghai_nine_hospital/assets/doctor-zhangmei.png",
  wangjianguo: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
};

const zhDoctors: DoctorProfile[] = [
  {
    id: "lujicheng",
    name: "李华",
    title: "主任医师",
    summary: "前牙美学种植、微创种植手术、数字化导板辅助种植。",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "张美",
    title: "副主任医师",
    summary: "前牙美学种植、微创种植手术、数字化导板辅助种植。",
    image: doctorImages.zhangmei,
  },
  {
    id: "lujicheng",
    name: "王建国",
    title: "主任医师",
    summary: "即刻种植与即刻修复、数字化精准导航种植系统应用。",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "王建国",
    title: "主任医师",
    summary: "即刻种植与即刻修复、数字化精准导航种植系统应用。",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "王建国",
    title: "主任医师",
    summary: "即刻种植与即刻修复、数字化精准导航种植系统应用。",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "李华",
    title: "主任医师",
    summary: "前牙美学种植、微创种植手术、数字化导板辅助种植。",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "李华",
    title: "主任医师",
    summary: "前牙美学种植、微创种植手术、数字化导板辅助种植。",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "李华",
    title: "主任医师",
    summary: "前牙美学种植、微创种植手术、数字化导板辅助种植。",
    image: doctorImages.lihua,
  },
];

const enDoctors: DoctorProfile[] = [
  {
    id: "lujicheng",
    name: "Li Hua",
    title: "Chief Physician",
    summary: "Anterior esthetic implants, minimally invasive implant surgery, and digital guide-assisted implantation.",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "Zhang Mei",
    title: "Associate Chief Physician",
    summary: "Anterior esthetic implants, minimally invasive implant surgery, and digital guide-assisted implantation.",
    image: doctorImages.zhangmei,
  },
  {
    id: "lujicheng",
    name: "Wang Jianguo",
    title: "Chief Physician",
    summary: "Immediate implantation and restoration with digitally guided precision implant systems.",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "Wang Jianguo",
    title: "Chief Physician",
    summary: "Immediate implantation and restoration with digitally guided precision implant systems.",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "Wang Jianguo",
    title: "Chief Physician",
    summary: "Immediate implantation and restoration with digitally guided precision implant systems.",
    image: doctorImages.wangjianguo,
  },
  {
    id: "lujicheng",
    name: "Li Hua",
    title: "Chief Physician",
    summary: "Anterior esthetic implants, minimally invasive implant surgery, and digital guide-assisted implantation.",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "Li Hua",
    title: "Chief Physician",
    summary: "Anterior esthetic implants, minimally invasive implant surgery, and digital guide-assisted implantation.",
    image: doctorImages.lihua,
  },
  {
    id: "lujicheng",
    name: "Li Hua",
    title: "Chief Physician",
    summary: "Anterior esthetic implants, minimally invasive implant surgery, and digital guide-assisted implantation.",
    image: doctorImages.lihua,
  },
];

const zhParagraphs: Record<string, string[]> = {
  stomatology: [
    "上海第九人民医院口腔科是国内规模最大、学科门类最齐全、综合实力最强的口腔医学中心之一。作为国际医疗部（特需诊疗部）的核心优势学科，科室致力于为海内外患者提供符合国际一流标准的口腔种植、口腔正畸、牙体牙髓、口腔修复等全方位精细化诊疗服务。",
    "科室配备了多套国际顶尖的数字化口腔综合治疗台、水激光治疗仪、数字化种植导航系统、三维口腔CT以及根管治疗显微镜等尖端诊疗设备。专家团队由多位具有海外学术背景和丰富临床经验的杰出教授与主任医师组成，对各类复杂疑难口腔疾病的多学科联合诊治居于国际领先水平。"
  ],
  plastic: [
    "上海第九人民医院整复外科由我国整复外科奠基人张涤生院士创立，是全国整复外科领域的领头羊和国家重点学科。科室依托国际一流水准的诊疗平台，服务范围涵盖美容外科、颅颌面外科、显微重建外科、瘢痕综合治疗等多个处于国际前沿水平的亚专科。",
    "作为国际医疗部的重要依托力量，整复外科致力于以最精湛的技术、国际化美学设计理念及高规格的隐私保护机制，为全球高要求患者量身定制个性化的高端整复与美容治疗方案。"
  ],
  ent: [
    "上海第九人民医院耳鼻咽喉头颈外科是国家临床重点专科，在复杂疑难听觉疾病诊治和听力重建技术上极具特色。科室设有专业的听觉植入中心，致力于为各类重度至极重度听力障碍患者提供全方位的听觉康复与人工耳蜗/骨传导植入解决方案。",
    "科室配备了国际先进的内镜检查系统、手术导航系统和一体化门诊手术室，拥有一支技术过硬的专家队伍，为国际及特需患者提供集诊断、治疗、手术及诊后随访于一体的高品质医疗服务。"
  ],
  ophthalmology: [
    "上海第九人民医院眼科以眼眶病和眼肿瘤的诊治为核心优势，在全国及国际上享有极高的学术盛誉。同时，科室在眼表角膜病、玻璃体视网膜病、青光眼、白内障、医学验光配镜及斜弱视矫治等亚专业方向亦具备雄厚的临床实力。",
    "科室依托国际诊区提供一站式、精准化诊疗服务，配备了国际一流的眼科检查与微创手术系统，多语种的医疗服务团队可确保国际患者的就医体验安全、舒适与高效。"
  ],
  orthopedics: [
    "上海第九人民医院骨科是国家重点学科和博士学位授予点，在关节外科、脊柱外科和创伤骨科等领域具有深厚的学术积淀与临床实力，尤其在高龄患者的全膝、全髋关节置换术以及脊柱微创外科手术方面享有盛誉。",
    "科室坚持国际化规范诊疗，采用最前沿的3D打印骨科植入技术和精准导航手术系统。特需/国际门诊专家团队提供包含术前精准评估、个体化手术方案设计及快速术后康复（ERAS）在内的一体化健康管理服务。"
  ]
};

const enParagraphs: Record<string, string[]> = {
  stomatology: [
    "The Department of Stomatology at Shanghai Ninth People's Hospital is one of the largest and most comprehensive stomatology centers in China. As a core discipline of the International Medical Department, it is dedicated to providing high-standard, comprehensive dental services including implantology, orthodontics, endodontics, and oral restoration for patients worldwide.",
    "Equipped with world-class digital dental chairs, water laser systems, digital implant navigation, 3D dental CT, and endodontic microscopes, the department is staffed by prominent professors and chief physicians with international backgrounds, representing international leading standards in multidisciplinary dental care."
  ],
  plastic: [
    "Founded by Academician Zhang Disheng, the pioneer of reconstructive surgery in China, the Department of Plastic and Reconstructive Surgery at Shanghai Ninth People's Hospital is a national key discipline and a leading authority. It covers cosmetic surgery, craniofacial surgery, reconstructive microsurgery, and scar management at international frontiers.",
    "As a cornerstone of the International Medical Department, the department is committed to tailoring premium reconstructive and aesthetic solutions for global patients, combining top-tier medical techniques, international aesthetic principles, and strict privacy protection."
  ],
  ent: [
    "The Department of Otorhinolaryngology-Head and Neck Surgery is a national clinical key specialty, renowned for its expertise in treating complex hearing disorders and hearing reconstruction. Its professional Auditory Implant Center provides comprehensive rehabilitation and artificial cochlear or bone-conduction implant solutions.",
    "Equipped with advanced endoscopic systems, surgical navigation, and integrated outpatient operating suites, the department is led by highly skilled specialists to deliver premium, seamless medical services from diagnosis to postoperative follow-up."
  ],
  ophthalmology: [
    "The Department of Ophthalmology at Shanghai Ninth People's Hospital is internationally recognized, with core strengths in orbital diseases and ocular tumors. It also boasts exceptional clinical capabilities in corneal diseases, vitreoretinal diseases, glaucoma, cataracts, optometry, and pediatric ophthalmology.",
    "Utilizing world-class diagnostic and micro-incision surgical platforms, the department provides one-stop, precise ophthalmic services. Our multilingual medical team ensures a safe, comfortable, and efficient healthcare experience for international patients."
  ],
  orthopedics: [
    "The Department of Orthopedics is a national key discipline, holding an outstanding reputation in joint surgery, spinal surgery, and orthopedic trauma. It is particularly renowned for total knee and hip arthroplasty in elderly patients and minimally invasive spinal procedures.",
    "Adhering to international clinical standards, the department adopts cutting-edge 3D-printed orthopedic implants and surgical navigation systems. The specialist team offers integrated care spanning precise preoperative evaluation, customized surgical planning, and Enhanced Recovery After Surgery (ERAS)."
  ]
};

export const departmentDetails: Record<Locale, DepartmentDetail[]> = {
  zh: specialtiesContent.zh.departments.map((department) => ({
    id: department.id,
    label: "特色科室",
    name: department.name,
    tags: department.tags,
    heroImage: department.image,
    heroAlt: `${department.name}科室环境`,
    introTitle: "科室简介",
    introParagraphs: zhParagraphs[department.id] || [
      `${department.name}依托上海第九人民医院重点学科资源，为患者提供规范、精细和个性化的诊疗服务。`,
      "本页面内容根据客户确认原型建立，后续可替换为院方审定的正式科室介绍、专家排班和服务说明。"
    ],
    cta: {
      title: "立即开启您的蜕变之旅",
      subtitle: "享受国际一流水准的健康管理服务",
      button: "立即预约",
    },
    expertsTitle: "推荐专家",
    doctorLinkLabel: "查看个人主页",
    doctors: zhDoctors,
  })),
  en: specialtiesContent.en.departments.map((department) => ({
    id: department.id,
    label: "Featured Department",
    name: department.name,
    tags: department.tags,
    heroImage: department.image,
    heroAlt: `${department.name} department environment`,
    introTitle: "Department Overview",
    introParagraphs: enParagraphs[department.id] || [
      `${department.name} is supported by the hospital's leading specialty resources and provides standardized, precise, and personalized clinical services.`,
      "This page follows the approved prototype structure. Formal hospital-approved department copy, schedules, and service information can be added later."
    ],
    cta: {
      title: "Start Your Care Journey",
      subtitle: "Experience international-standard health management services",
      button: "Book Now",
    },
    expertsTitle: "Recommended Experts",
    doctorLinkLabel: "View Profile",
    doctors: enDoctors,
  })),
};

export function getDepartmentDetail(locale: Locale, id: string) {
  return departmentDetails[locale].find((department) => department.id === id);
}

export function getDepartmentIds(locale: Locale) {
  return departmentDetails[locale].map((department) => department.id);
}
