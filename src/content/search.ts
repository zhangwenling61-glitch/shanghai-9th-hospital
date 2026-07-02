import { doctors, type DoctorDetail } from "@/content/doctors";
import { homeContent, type Locale } from "@/content/home";

export type SearchDoctor = Pick<
  DoctorDetail,
  "id" | "name" | "title" | "department" | "avatar"
> & {
  summary: string;
  href: string;
  appointmentHref: string;
};

export type SearchDisease = {
  id: string;
  name: string;
  letter: string;
  aliases: string[];
  specialty: string;
  summary: string;
  doctorIds: string[];
};

export type SearchContent = {
  title: string;
  subtitle: string;
  searchTitle: string;
  searchLead: string;
  searchAria: string;
  placeholder: string;
  searchButton: string;
  clearSearch: string;
  commonTitle: string;
  commonSearches: string[];
  alphaTitle: string;
  allLabel: string;
  allDiseaseLabel: string;
  queryResultLabel: string;
  letterResultLabel: string;
  resultHint: string;
  searchResultsTitle: string;
  diseaseListTitle: string;
  doctorSectionTitle: string;
  departmentSectionTitle: string;
  articleSectionTitle: string;
  departmentCta: string;
  articleCta: string;
  noResultsTitle: string;
  noResultsText: string;
  diseaseEmptyTitle: string;
  diseaseEmptyText: string;
  viewDoctors: string;
  doctorCount: (count: number) => string;
  resultCount: (count: number) => string;
  backToDiseases: string;
  resultEyebrow: string;
  resultSubtitle: string;
  relatedDoctorsTitle: string;
  doctorCardCta: string;
  appointmentCta: string;
  availableConsult: string;
  internationalCare: string;
  pathwayTitle: string;
  pathwayItems: string[];
  letters: string[];
  diseases: SearchDisease[];
  doctors: SearchDoctor[];
};

const zhDiseases: SearchDisease[] = [
  {
    id: "alzheimer",
    name: "阿尔茨海默病",
    letter: "A",
    aliases: ["老年痴呆", "记忆障碍", "alzheimer"],
    specialty: "神经内科 / 内科",
    summary: "围绕记忆障碍、认知功能评估与慢病管理，提供筛查、诊断和长期随访建议。",
    doctorIds: ["zhangsan", "lisi", "lujicheng"],
  },
  {
    id: "cancer",
    name: "癌症",
    letter: "A",
    aliases: ["肿瘤", "恶性肿瘤", "cancer"],
    specialty: "多学科会诊",
    summary: "根据肿瘤类型和治疗阶段，对接相关专科、影像评估与国际医疗部预约通道。",
    doctorIds: ["lujicheng", "zhangsan", "wangqiang", "limeihua"],
  },
  {
    id: "angelman",
    name: "安格尔曼综合征",
    letter: "A",
    aliases: ["发育迟缓", "遗传综合征", "angelman"],
    specialty: "神经内科 / 儿童发育评估",
    summary: "针对遗传综合征、发育迟缓和神经系统表现，匹配神经内科与综合评估资源。",
    doctorIds: ["zhangsan", "lisi"],
  },
  {
    id: "ehrlichiosis",
    name: "埃立克体病和边虫病",
    letter: "A",
    aliases: ["感染", "发热", "ehrlichiosis"],
    specialty: "内科 / 感染筛查",
    summary: "针对发热、感染相关线索提供初步分诊，并引导至内科专家进行进一步评估。",
    doctorIds: ["zhangsan", "wangqiang"],
  },
  {
    id: "eisenmenger",
    name: "艾森曼格综合征",
    letter: "A",
    aliases: ["先心病", "肺动脉高压", "eisenmenger"],
    specialty: "内科 / 多学科协作",
    summary: "面向复杂心肺相关疾病线索，组织多学科专家进行评估与国际患者就诊安排。",
    doctorIds: ["lisi", "zhangsan"],
  },
  {
    id: "dental-pulpitis",
    name: "牙髓炎",
    letter: "Y",
    aliases: ["牙痛", "根管治疗", "pulpitis"],
    specialty: "口腔医学",
    summary: "针对牙痛、牙髓炎和根管治疗需求，匹配九院口腔相关专家资源。",
    doctorIds: ["lujicheng", "limeihua"],
  },
  {
    id: "bone-joint",
    name: "骨关节炎",
    letter: "G",
    aliases: ["关节疼痛", "膝关节", "arthritis"],
    specialty: "骨科",
    summary: "面向关节退变、运动损伤与术后康复需求，提供骨科专家推荐与预约路径。",
    doctorIds: ["wangqiang", "lisi"],
  },
  {
    id: "scar",
    name: "瘢痕修复",
    letter: "B",
    aliases: ["疤痕", "整复外科", "scar"],
    specialty: "整复外科",
    summary: "针对瘢痕修复、术后精细化管理与美学修复，匹配整复外科专家。",
    doctorIds: ["limeihua", "lujicheng"],
  },
];

const enDiseases: SearchDisease[] = [
  {
    id: "alzheimer",
    name: "Alzheimer's disease",
    letter: "A",
    aliases: ["memory disorder", "dementia", "alzheimer"],
    specialty: "Neurology / Internal Medicine",
    summary: "Supports cognitive screening, memory assessment, chronic care planning, and long-term follow-up.",
    doctorIds: ["zhangsan", "lisi", "lujicheng"],
  },
  {
    id: "cancer",
    name: "Cancer",
    letter: "C",
    aliases: ["tumor", "oncology", "malignancy"],
    specialty: "Multidisciplinary Care",
    summary: "Connects international patients with relevant specialty teams based on tumor type and treatment stage.",
    doctorIds: ["lujicheng", "zhangsan", "wangqiang", "limeihua"],
  },
  {
    id: "angelman",
    name: "Angelman syndrome",
    letter: "A",
    aliases: ["genetic syndrome", "developmental delay"],
    specialty: "Neurology / Developmental Assessment",
    summary: "Helps route genetic and neurological concerns to specialists for assessment and care planning.",
    doctorIds: ["zhangsan", "lisi"],
  },
  {
    id: "ehrlichiosis",
    name: "Ehrlichiosis and anaplasmosis",
    letter: "E",
    aliases: ["infection", "fever", "ehrlichiosis"],
    specialty: "Internal Medicine / Infection Screening",
    summary: "Provides initial routing for fever and infection-related concerns before specialist evaluation.",
    doctorIds: ["zhangsan", "wangqiang"],
  },
  {
    id: "eisenmenger",
    name: "Eisenmenger syndrome",
    letter: "E",
    aliases: ["congenital heart disease", "pulmonary hypertension"],
    specialty: "Internal Medicine / Multidisciplinary Care",
    summary: "Supports coordination for complex cardiopulmonary concerns and international patient appointments.",
    doctorIds: ["lisi", "zhangsan"],
  },
  {
    id: "dental-pulpitis",
    name: "Dental pulpitis",
    letter: "D",
    aliases: ["toothache", "root canal", "pulpitis"],
    specialty: "Stomatology",
    summary: "Routes tooth pain, pulpitis, and root canal needs to stomatology specialists.",
    doctorIds: ["lujicheng", "limeihua"],
  },
  {
    id: "bone-joint",
    name: "Osteoarthritis",
    letter: "O",
    aliases: ["joint pain", "knee joint", "arthritis"],
    specialty: "Orthopedics",
    summary: "Matches joint degeneration, sports injury, and rehabilitation needs with orthopedic experts.",
    doctorIds: ["wangqiang", "lisi"],
  },
  {
    id: "scar",
    name: "Scar revision",
    letter: "S",
    aliases: ["scar", "plastic surgery", "reconstruction"],
    specialty: "Plastic Surgery",
    summary: "Connects scar revision and refined post-operative management needs with plastic surgery experts.",
    doctorIds: ["limeihua", "lujicheng"],
  },
];

function buildDoctors(locale: Locale): SearchDoctor[] {
  return doctors[locale].map((doctor) => ({
    id: doctor.id,
    name: doctor.name,
    title: doctor.title,
    department: doctor.department,
    avatar: doctor.avatar,
    summary: doctor.sections.specialty.body,
    href: `/${locale}/experts/${doctor.id}`,
    appointmentHref: `/${locale}/appointment?doctor=${encodeURIComponent(doctor.name)}&department=${encodeURIComponent(doctor.department)}`,
  }));
}

export function getSearchContent(locale: Locale): SearchContent {
  const isZh = locale === "zh";
  const content = homeContent[locale];

  return {
    title: isZh ? "综合搜索" : "Search",
    subtitle: isZh
      ? "输入疾病、症状、医生、科室或资讯关键词，快速定位九院国际医疗部相关服务资源。"
      : "Search conditions, symptoms, doctors, departments, or health updates across the International Medical Department.",
    searchTitle: isZh ? "综合搜索" : "Search",
    searchLead: isZh
      ? "医生、科室、疾病与健康资讯一站式检索"
      : "Doctors, departments, conditions, and health updates",
    searchAria: isZh ? "搜索综合关键词" : "Search keywords",
    placeholder: isZh ? "输入疾病、症状、医生、科室或资讯关键词" : "Search doctors, departments, conditions, or news",
    searchButton: isZh ? "搜索" : "Search",
    clearSearch: isZh ? "清除" : "Clear",
    commonTitle: isZh ? "推荐检索" : "Suggested",
    commonSearches: isZh
      ? ["牙髓炎", "口腔科", "整复外科", "种植牙", "预约指南"]
      : ["Dental pulpitis", "Stomatology", "Plastic Surgery", "Implant", "Appointment"],
    alphaTitle: isZh ? "疾病首字母" : "Disease Initial",
    allLabel: isZh ? "全部" : "All",
    allDiseaseLabel: isZh ? "全部疾病" : "All Diseases",
    queryResultLabel: isZh ? "关键词匹配" : "Keyword Matches",
    letterResultLabel: isZh ? "开头疾病" : "Initial",
    resultHint: isZh
      ? "搜索框与疾病首字母索引为同一检索入口：输入关键词会清除字母筛选，点击字母会清除关键词。"
      : "The keyword search and disease initial index work together: typing clears the initial filter, and selecting an initial clears the keyword.",
    searchResultsTitle: isZh ? "综合搜索结果" : "Search Results",
    diseaseListTitle: isZh ? "相关疾病" : "Related Conditions",
    doctorSectionTitle: isZh ? "相关医生" : "Related Doctors",
    departmentSectionTitle: isZh ? "相关科室" : "Related Departments",
    articleSectionTitle: isZh ? "相关健康资讯" : "Related Health Updates",
    departmentCta: isZh ? "查看科室" : "View Department",
    articleCta: isZh ? "阅读全文" : "Read More",
    noResultsTitle: isZh ? "暂未找到匹配结果" : "No matching results",
    noResultsText: isZh
      ? "请尝试更宽泛的疾病、症状、医生、科室或资讯关键词。"
      : "Try a broader condition, symptom, doctor, department, or article keyword.",
    diseaseEmptyTitle: isZh ? "暂未找到匹配疾病" : "No matching conditions",
    diseaseEmptyText: isZh
      ? "可尝试更宽泛的疾病名称、症状关键词，或清除筛选后重新查看。"
      : "Try a broader disease name, symptom keyword, or clear filters to browse again.",
    viewDoctors: isZh ? "查看相关医生" : "View related doctors",
    doctorCount: (count) => (isZh ? `${count} 位医生` : `${count} doctor${count === 1 ? "" : "s"}`),
    resultCount: (count) => (isZh ? `共 ${count} 项` : `${count} result${count === 1 ? "" : "s"}`),
    backToDiseases: isZh ? "返回疾病列表" : "Back to diseases",
    resultEyebrow: isZh ? "Disease Care Pathway" : "Disease Care Pathway",
    resultSubtitle: isZh
      ? "以下医生根据疾病相关科室、诊疗方向与国际医疗部服务路径进行推荐。"
      : "Doctors below are recommended by related department, clinical focus, and International Medical Department service path.",
    relatedDoctorsTitle: isZh ? "相关专家推荐" : "Recommended Specialists",
    doctorCardCta: isZh ? "医生详情" : "Doctor Profile",
    appointmentCta: isZh ? "申请预约" : "Request Appointment",
    availableConsult: isZh ? "支持预约咨询" : "Consultation available",
    internationalCare: isZh ? "国际医疗部服务" : "International care",
    pathwayTitle: isZh ? "就诊路径" : "Care Pathway",
    pathwayItems: isZh
      ? ["检索疾病或症状", "查看关联专家", "提交预约申请"]
      : ["Search a condition", "Review specialists", "Submit request"],
    letters: content.symptom.letters,
    diseases: isZh ? zhDiseases : enDiseases,
    doctors: buildDoctors(locale),
  };
}
