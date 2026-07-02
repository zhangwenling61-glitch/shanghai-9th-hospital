import type { Locale } from "@/content/home";

export type DoctorDetail = {
  id: string;
  name: string;
  title: string;
  department: string;
  avatar: string;
  cta: string;
  sections: {
    specialty: {
      title: string;
      body: string;
    };
    associations: {
      title: string;
      items: string[];
    };
    education: {
      title: string;
      items: Array<{ period: string; text: string }>;
    };
    publications: {
      title: string;
      items: string[];
    };
  };
  schedule: {
    title: string;
    button: string;
    items: Array<{
      time: string;
      clinic: string;
      location: string;
    }>;
  };
};

export const doctors: Record<Locale, DoctorDetail[]> = {
  zh: [
    {
      id: "lujicheng",
      name: "陆继诚",
      title: "主任医师",
      department: "口腔颌面外科 · 国际医疗部",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lujicheng.png",
      cta: "立即预约咨询",
      sections: {
        specialty: {
          title: "专业与特长",
          body: "陆继诚教授从事口腔临床工作30余年，深耕于颌面外科领域，特别是在数字化精准医疗与种植修复方面具有极高的国际声誉。他主张“功能与美学并重”的治疗理念，已成功完成逾万例复杂手术。",
        },
        associations: {
          title: "社会团体与学术任职",
          items: [
            "中华口腔医学会口腔种植专业委员会 常务委员",
            "国际口腔重建基金会（FOR）大中华区主席",
            "《口腔颌面外科杂志》副主编",
          ],
        },
        education: {
          title: "教育与临床经历",
          items: [
            {
              period: "1995 - 至今",
              text: "上海交通大学医学院附属第九人民医院 主任医师",
            },
            {
              period: "2010 - 2012",
              text: "哈佛大学牙医学院 访问学者",
            },
            {
              period: "1988 - 1995",
              text: "上海第二医科大学 临床医学博士",
            },
          ],
        },
        publications: {
          title: "发表文章与荣誉奖项",
          items: [
            '"Digital Workflow in Maxillofacial Reconstruction - Nature Medicine 2021"',
            '"Precision Implantology: From Theory to Practice - Elsevier 2019"',
            '"获得国家科学技术进步奖二等奖（2018）"',
          ],
        },
      },
      schedule: {
        title: "开诊时间",
        button: "在线立即预约",
        items: [
          {
            time: "周二上午 Tue AM",
            clinic: "特需门诊 Special Clinic",
            location: "黄浦院区国际医疗部 4F",
          },
          {
            time: "周四下午 Thu PM",
            clinic: "专家门诊 Expert Clinic",
            location: "黄浦院区 1号楼 6F",
          },
        ],
      },
    },
    {
      id: "zhangsan",
      name: "张三",
      title: "主任医师",
      department: "内科",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lihua.png",
      cta: "立即预约咨询",
      sections: {
        specialty: {
          title: "专业与特长",
          body: "长期从事内科疑难疾病诊疗，擅长慢性病综合管理、老年记忆障碍评估、感染性疾病筛查及多学科联合诊疗，为国际患者提供连续性健康管理服务。",
        },
        associations: {
          title: "社会团体与学术任职",
          items: [
            "上海市医学会内科学分会 委员",
            "九院国际医疗部多学科会诊专家",
            "国际患者慢病管理项目负责人",
          ],
        },
        education: {
          title: "教育与临床经历",
          items: [
            { period: "2002 - 至今", text: "上海交通大学医学院附属第九人民医院 主任医师" },
            { period: "2014 - 2015", text: "新加坡国立大学医院 访问学者" },
            { period: "1996 - 2002", text: "上海第二医科大学 临床医学博士" },
          ],
        },
        publications: {
          title: "发表文章与荣誉奖项",
          items: [
            '"Comprehensive Care for Complex Internal Medicine Patients - 2022"',
            '"获得上海市医学科技奖三等奖（2020）"',
          ],
        },
      },
      schedule: {
        title: "开诊时间",
        button: "在线立即预约",
        items: [
          { time: "周一上午 Mon AM", clinic: "国际门诊 International Clinic", location: "黄浦院区国际医疗部 4F" },
          { time: "周三下午 Wed PM", clinic: "专家门诊 Expert Clinic", location: "黄浦院区 1号楼 5F" },
        ],
      },
    },
    {
      id: "lisi",
      name: "李思",
      title: "副主任医师",
      department: "神经内科",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-zhangmei.png",
      cta: "立即预约咨询",
      sections: {
        specialty: {
          title: "专业与特长",
          body: "擅长记忆障碍、头痛眩晕、神经系统罕见病及慢性神经功能评估，重视早期筛查、影像评估与康复随访相结合的诊疗方案。",
        },
        associations: {
          title: "社会团体与学术任职",
          items: [
            "上海市神经病学分会 青年委员",
            "认知障碍规范化诊疗协作组 成员",
            "九院国际医疗部神经系统疾病咨询专家",
          ],
        },
        education: {
          title: "教育与临床经历",
          items: [
            { period: "2008 - 至今", text: "上海交通大学医学院附属第九人民医院 副主任医师" },
            { period: "2018 - 2019", text: "伦敦国王学院医院 访问医生" },
            { period: "2001 - 2008", text: "上海交通大学医学院 神经病学博士" },
          ],
        },
        publications: {
          title: "发表文章与荣誉奖项",
          items: [
            '"Early Screening Pathway for Cognitive Disorders - 2023"',
            '"上海交通大学医学院优秀临床教师（2021）"',
          ],
        },
      },
      schedule: {
        title: "开诊时间",
        button: "在线立即预约",
        items: [
          { time: "周二下午 Tue PM", clinic: "专家门诊 Expert Clinic", location: "黄浦院区 1号楼 6F" },
          { time: "周五上午 Fri AM", clinic: "国际门诊 International Clinic", location: "黄浦院区国际医疗部 4F" },
        ],
      },
    },
    {
      id: "wangqiang",
      name: "王强",
      title: "主任医师",
      department: "骨科",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
      cta: "立即预约咨询",
      sections: {
        specialty: {
          title: "专业与特长",
          body: "专注于骨关节退变、运动损伤与复杂骨科疾病诊疗，擅长关节置换、术后康复路径制定及高龄患者围手术期管理。",
        },
        associations: {
          title: "社会团体与学术任职",
          items: [
            "中华医学会骨科学分会 委员",
            "上海市运动医学专委会 委员",
            "九院骨科国际患者诊疗组 专家",
          ],
        },
        education: {
          title: "教育与临床经历",
          items: [
            { period: "2000 - 至今", text: "上海交通大学医学院附属第九人民医院 主任医师" },
            { period: "2012 - 2013", text: "梅奥医学中心 骨科访问学者" },
            { period: "1993 - 2000", text: "上海第二医科大学 骨科学博士" },
          ],
        },
        publications: {
          title: "发表文章与荣誉奖项",
          items: [
            '"Joint Replacement Pathways for Elderly Patients - 2021"',
            '"获得上海市科技进步奖二等奖（2019）"',
          ],
        },
      },
      schedule: {
        title: "开诊时间",
        button: "在线立即预约",
        items: [
          { time: "周三上午 Wed AM", clinic: "特需门诊 Special Clinic", location: "黄浦院区 1号楼 6F" },
          { time: "周四下午 Thu PM", clinic: "国际门诊 International Clinic", location: "黄浦院区国际医疗部 4F" },
        ],
      },
    },
    {
      id: "limeihua",
      name: "李美华",
      title: "副主任医师",
      department: "整复外科",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-chenjing.png",
      cta: "立即预约咨询",
      sections: {
        specialty: {
          title: "专业与特长",
          body: "擅长瘢痕修复、面部年轻化、微创整形及术后精细化管理，强调自然协调的修复效果和个体化治疗计划。",
        },
        associations: {
          title: "社会团体与学术任职",
          items: [
            "中国整形美容协会瘢痕医学分会 委员",
            "上海市医学美学与美容学会 委员",
            "九院国际医疗部整复外科咨询专家",
          ],
        },
        education: {
          title: "教育与临床经历",
          items: [
            { period: "2006 - 至今", text: "上海交通大学医学院附属第九人民医院 副主任医师" },
            { period: "2016 - 2017", text: "纽约大学朗格尼医学中心 访问医生" },
            { period: "1999 - 2006", text: "上海交通大学医学院 整形外科学博士" },
          ],
        },
        publications: {
          title: "发表文章与荣誉奖项",
          items: [
            '"Refined Scar Revision and Aesthetic Reconstruction - 2022"',
            '"九院优秀青年医师（2020）"',
          ],
        },
      },
      schedule: {
        title: "开诊时间",
        button: "在线立即预约",
        items: [
          { time: "周一下午 Mon PM", clinic: "专家门诊 Expert Clinic", location: "黄浦院区 1号楼 7F" },
          { time: "周五下午 Fri PM", clinic: "国际门诊 International Clinic", location: "黄浦院区国际医疗部 4F" },
        ],
      },
    },
  ],
  en: [
    {
      id: "lujicheng",
      name: "Lu Jicheng",
      title: "Chief Physician",
      department: "Oral and Maxillofacial Surgery · International Medical Department",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lujicheng.png",
      cta: "Book Consultation",
      sections: {
        specialty: {
          title: "Specialties",
          body: "Professor Lu Jicheng has worked in oral clinical practice for more than 30 years, focusing on maxillofacial surgery, especially digital precision medicine and implant restoration. He advocates a treatment philosophy that balances function and aesthetics and has completed more than 10,000 complex surgeries.",
        },
        associations: {
          title: "Academic Appointments",
          items: [
            "Standing Member, Oral Implantology Committee of the Chinese Stomatological Association",
            "Chairman, Greater China Region, Foundation for Oral Rehabilitation (FOR)",
            "Associate Editor, Journal of Oral and Maxillofacial Surgery",
          ],
        },
        education: {
          title: "Education and Clinical Experience",
          items: [
            {
              period: "1995 - Present",
              text: "Chief Physician, Shanghai Ninth People's Hospital",
            },
            {
              period: "2010 - 2012",
              text: "Visiting Scholar, Harvard School of Dental Medicine",
            },
            {
              period: "1988 - 1995",
              text: "PhD in Clinical Medicine, Shanghai Second Medical University",
            },
          ],
        },
        publications: {
          title: "Publications and Awards",
          items: [
            '"Digital Workflow in Maxillofacial Reconstruction - Nature Medicine 2021"',
            '"Precision Implantology: From Theory to Practice - Elsevier 2019"',
            '"National Science and Technology Progress Award, Second Prize (2018)"',
          ],
        },
      },
      schedule: {
        title: "Clinic Hours",
        button: "Book Online",
        items: [
          {
            time: "Tue AM",
            clinic: "Special Clinic",
            location: "International Medical Department 4F, Huangpu Campus",
          },
          {
            time: "Thu PM",
            clinic: "Expert Clinic",
            location: "Building 1, 6F, Huangpu Campus",
          },
        ],
      },
    },
    {
      id: "zhangsan",
      name: "Zhang San",
      title: "Chief Physician",
      department: "Internal Medicine",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-lihua.png",
      cta: "Book Consultation",
      sections: {
        specialty: {
          title: "Specialties",
          body: "Dr. Zhang focuses on complex internal medicine consultation, chronic disease management, cognitive screening, infectious disease assessment, and multidisciplinary care for international patients.",
        },
        associations: {
          title: "Academic Appointments",
          items: [
            "Member, Shanghai Medical Association Internal Medicine Branch",
            "Multidisciplinary Consultation Specialist, International Medical Department",
            "Lead Physician, International Chronic Disease Management Program",
          ],
        },
        education: {
          title: "Education and Clinical Experience",
          items: [
            { period: "2002 - Present", text: "Chief Physician, Shanghai Ninth People's Hospital" },
            { period: "2014 - 2015", text: "Visiting Scholar, National University Hospital Singapore" },
            { period: "1996 - 2002", text: "PhD in Clinical Medicine, Shanghai Second Medical University" },
          ],
        },
        publications: {
          title: "Publications and Awards",
          items: [
            '"Comprehensive Care for Complex Internal Medicine Patients - 2022"',
            '"Shanghai Medical Science and Technology Award, Third Prize (2020)"',
          ],
        },
      },
      schedule: {
        title: "Clinic Hours",
        button: "Book Online",
        items: [
          { time: "Mon AM", clinic: "International Clinic", location: "International Medical Department 4F, Huangpu Campus" },
          { time: "Wed PM", clinic: "Expert Clinic", location: "Building 1, 5F, Huangpu Campus" },
        ],
      },
    },
    {
      id: "lisi",
      name: "Li Si",
      title: "Associate Chief Physician",
      department: "Neurology",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-zhangmei.png",
      cta: "Book Consultation",
      sections: {
        specialty: {
          title: "Specialties",
          body: "Dr. Li specializes in memory disorders, headache and dizziness, rare neurological conditions, and chronic neurological evaluation, combining early screening, imaging assessment, and follow-up care.",
        },
        associations: {
          title: "Academic Appointments",
          items: [
            "Young Member, Shanghai Neurology Society",
            "Member, Cognitive Disorder Standardized Care Collaborative Group",
            "Neurology Consultant, International Medical Department",
          ],
        },
        education: {
          title: "Education and Clinical Experience",
          items: [
            { period: "2008 - Present", text: "Associate Chief Physician, Shanghai Ninth People's Hospital" },
            { period: "2018 - 2019", text: "Visiting Doctor, King's College Hospital London" },
            { period: "2001 - 2008", text: "PhD in Neurology, Shanghai Jiao Tong University School of Medicine" },
          ],
        },
        publications: {
          title: "Publications and Awards",
          items: [
            '"Early Screening Pathway for Cognitive Disorders - 2023"',
            '"Outstanding Clinical Teacher, Shanghai Jiao Tong University School of Medicine (2021)"',
          ],
        },
      },
      schedule: {
        title: "Clinic Hours",
        button: "Book Online",
        items: [
          { time: "Tue PM", clinic: "Expert Clinic", location: "Building 1, 6F, Huangpu Campus" },
          { time: "Fri AM", clinic: "International Clinic", location: "International Medical Department 4F, Huangpu Campus" },
        ],
      },
    },
    {
      id: "wangqiang",
      name: "Wang Qiang",
      title: "Chief Physician",
      department: "Orthopedics",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-wangjianguo.png",
      cta: "Book Consultation",
      sections: {
        specialty: {
          title: "Specialties",
          body: "Dr. Wang focuses on degenerative joint disease, sports injuries, complex orthopedic conditions, joint replacement, rehabilitation planning, and perioperative management for elderly patients.",
        },
        associations: {
          title: "Academic Appointments",
          items: [
            "Member, Chinese Orthopaedic Association",
            "Member, Shanghai Sports Medicine Committee",
            "Orthopedics Specialist, International Patient Care Team",
          ],
        },
        education: {
          title: "Education and Clinical Experience",
          items: [
            { period: "2000 - Present", text: "Chief Physician, Shanghai Ninth People's Hospital" },
            { period: "2012 - 2013", text: "Visiting Scholar, Mayo Clinic Orthopedics" },
            { period: "1993 - 2000", text: "PhD in Orthopedics, Shanghai Second Medical University" },
          ],
        },
        publications: {
          title: "Publications and Awards",
          items: [
            '"Joint Replacement Pathways for Elderly Patients - 2021"',
            '"Shanghai Science and Technology Progress Award, Second Prize (2019)"',
          ],
        },
      },
      schedule: {
        title: "Clinic Hours",
        button: "Book Online",
        items: [
          { time: "Wed AM", clinic: "Special Clinic", location: "Building 1, 6F, Huangpu Campus" },
          { time: "Thu PM", clinic: "International Clinic", location: "International Medical Department 4F, Huangpu Campus" },
        ],
      },
    },
    {
      id: "limeihua",
      name: "Li Meihua",
      title: "Associate Chief Physician",
      department: "Plastic Surgery",
      avatar: "/61wling/shanghai_nine_hospital/assets/doctor-chenjing.png",
      cta: "Book Consultation",
      sections: {
        specialty: {
          title: "Specialties",
          body: "Dr. Li specializes in scar revision, facial rejuvenation, minimally invasive plastic surgery, and refined post-operative management with individualized treatment planning.",
        },
        associations: {
          title: "Academic Appointments",
          items: [
            "Member, Scar Medicine Branch of China Association of Plastics and Aesthetics",
            "Member, Shanghai Medical Aesthetics Society",
            "Plastic Surgery Consultant, International Medical Department",
          ],
        },
        education: {
          title: "Education and Clinical Experience",
          items: [
            { period: "2006 - Present", text: "Associate Chief Physician, Shanghai Ninth People's Hospital" },
            { period: "2016 - 2017", text: "Visiting Doctor, NYU Langone Health" },
            { period: "1999 - 2006", text: "PhD in Plastic Surgery, Shanghai Jiao Tong University School of Medicine" },
          ],
        },
        publications: {
          title: "Publications and Awards",
          items: [
            '"Refined Scar Revision and Aesthetic Reconstruction - 2022"',
            "\"Outstanding Young Physician, Shanghai Ninth People's Hospital (2020)\"",
          ],
        },
      },
      schedule: {
        title: "Clinic Hours",
        button: "Book Online",
        items: [
          { time: "Mon PM", clinic: "Expert Clinic", location: "Building 1, 7F, Huangpu Campus" },
          { time: "Fri PM", clinic: "International Clinic", location: "International Medical Department 4F, Huangpu Campus" },
        ],
      },
    },
  ],
};

export function getDoctor(locale: Locale, id: string) {
  return doctors[locale].find((doctor) => doctor.id === id);
}

export function getDoctorIds(locale: Locale) {
  return doctors[locale].map((doctor) => doctor.id);
}
