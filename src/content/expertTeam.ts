import type { Locale } from "@/content/home";

export type ExpertListItem = {
  id: string;
  detailId: string;
  name: string;
  title: string;
  department: string;
  summary: string;
  avatar?: string;
};

export type ExpertTeamContent = {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  foundText: string;
  viewDetail: string;
  bookNow: string;
  reset: string;
  filters: Array<{
    title: string;
    items: string[];
  }>;
  pagination: {
    prev: string;
    next: string;
    pages: string[];
  };
  experts: ExpertListItem[];
};

export const expertTeamContent: Record<Locale, ExpertTeamContent> = {
  zh: {
    breadcrumbHome: "首页",
    breadcrumbCurrent: "专家团队",
    title: "国际医疗专家团队",
    subtitle:
      "汇集上海第九人民医院顶级学科专家，为您提供全方位、多语种的国际化高品质医疗服务",
    searchPlaceholder: "搜索姓名或关键词...",
    foundText: "共找到 5 位专家",
    viewDetail: "查看详情",
    bookNow: "立即预约",
    reset: "重置筛选",
    filters: [
      {
        title: "科室名称",
        items: ["口腔颌面外科", "整复外科", "辅助生殖", "皮肤科", "骨科"],
      },
      {
        title: "专家职称",
        items: ["主任医师", "副主任医师", "主治医师", "教授"],
      },
    ],
    pagination: {
      prev: "上一页",
      next: "下一页",
      pages: ["1", "2", "3"],
    },
    experts: [
      {
        id: "zhangjianguo",
        detailId: "lujicheng",
        name: "张建国",
        title: "主任医师 / 教授",
        department: "口腔颌面外科",
        summary:
          "从事口腔颌面外科临床工作30余年，在复杂面部畸形修复及显微外科重建领域具有国际声誉。",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lihua.png",
      },
      {
        id: "limeihua",
        detailId: "lujicheng",
        name: "李美华",
        title: "副主任医师",
        department: "整复外科",
        summary:
          "专注于微创美学修复，曾赴美深造多年，致力于自然、和谐的整形理念。",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-zhangmei.png",
      },
      {
        id: "wangzhiqiang",
        detailId: "lujicheng",
        name: "王志强",
        title: "主任医师",
        department: "辅助生殖中心",
        summary:
          "上海市辅助生殖学科带头人，已成功帮助数千家庭实现生育梦想。",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
      },
      {
        id: "chenjing",
        detailId: "lujicheng",
        name: "陈静",
        title: "主治医师",
        department: "皮肤科",
        summary:
          "擅长运用先进激光技术解决多种皮肤问题，长期负责国际患者的皮肤健康管理。",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-chenjing.png",
      },
      {
        id: "zhaoming",
        detailId: "lujicheng",
        name: "赵明",
        title: "主任医师 / 博士生导师",
        department: "骨科",
        summary:
          "主攻高龄患者的全膝、全髋关节置换术，拥有多项骨科手术技术专利。",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
      },
    ],
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Expert Team",
    title: "International Medical Expert Team",
    subtitle:
      "Leading specialists from Shanghai Ninth People's Hospital provide comprehensive, multilingual, high-quality care for international patients.",
    searchPlaceholder: "Search name or keyword...",
    foundText: "5 experts found",
    viewDetail: "View Details",
    bookNow: "Book Now",
    reset: "Reset Filters",
    filters: [
      {
        title: "Department",
        items: [
          "Oral and Maxillofacial Surgery",
          "Plastic Surgery",
          "Reproductive Medicine",
          "Dermatology",
          "Orthopedics",
        ],
      },
      {
        title: "Title",
        items: [
          "Chief Physician",
          "Associate Chief Physician",
          "Attending Physician",
          "Professor",
        ],
      },
    ],
    pagination: {
      prev: "Prev",
      next: "Next",
      pages: ["1", "2", "3"],
    },
    experts: [
      {
        id: "zhangjianguo",
        detailId: "lujicheng",
        name: "Zhang Jianguo",
        title: "Chief Physician / Professor",
        department: "Oral and Maxillofacial Surgery",
        summary:
          "More than 30 years of clinical experience in oral and maxillofacial surgery, with international recognition in complex facial reconstruction.",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lihua.png",
      },
      {
        id: "limeihua",
        detailId: "lujicheng",
        name: "Li Meihua",
        title: "Associate Chief Physician",
        department: "Plastic Surgery",
        summary:
          "Focused on minimally invasive aesthetic restoration, combining international training with a natural and balanced plastic surgery philosophy.",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-zhangmei.png",
      },
      {
        id: "wangzhiqiang",
        detailId: "lujicheng",
        name: "Wang Zhiqiang",
        title: "Chief Physician",
        department: "Reproductive Medicine Center",
        summary:
          "A discipline leader in reproductive medicine who has helped thousands of families realize their fertility goals.",
      },
      {
        id: "chenjing",
        detailId: "lujicheng",
        name: "Chen Jing",
        title: "Attending Physician",
        department: "Dermatology",
        summary:
          "Experienced in advanced laser therapies and long-term dermatology care management for international patients.",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-chenjing.png",
      },
      {
        id: "zhaoming",
        detailId: "lujicheng",
        name: "Zhao Ming",
        title: "Chief Physician / Doctoral Supervisor",
        department: "Orthopedics",
        summary:
          "Specializes in total knee and hip arthroplasty for elderly patients, with multiple orthopedic surgical technology patents.",
        avatar: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
      },
    ],
  },
};
