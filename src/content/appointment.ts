import type { Locale } from "@/content/home";

export type AppointmentContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tipsTitle: string;
  tips: string[];
  methodTitle: string;
  onlineMethod: {
    title: string;
    desc: string;
    button: string;
  };
  mobileMethod: {
    title: string;
    desc: string;
    qrLabel: string;
  };
  patientSection: string;
  appointmentSection: string;
  contactPreference: string;
  contactOptions: {
    email: string;
    phone: string;
  };
  submit: string;
  successTitle: string;
  successBody: string;
  fields: {
    lastName: string;
    firstName: string;
    middleName: string;
    gender: string;
    age: string;
    documentType: string;
    documentNumber: string;
    nationality: string;
    paymentType: string;
    insuranceNumber: string;
    inChina: string;
    phone: string;
    email: string;
    department: string;
    doctor: string;
    date: string;
    time: string;
    remarks: string;
  };
  placeholders: Record<keyof AppointmentContent["fields"], string>;
  options: {
    gender: string[];
    documentType: string[];
    nationality: string[];
    paymentType: string[];
    inChina: string[];
    department: string[];
    time: string[];
  };
};

export const appointmentContent: Record<Locale, AppointmentContent> = {
  zh: {
    eyebrow: "Appointment",
    title: "预约挂号",
    subtitle:
      "请选择您的预约方式，国际医疗部工作人员将在工作时间与您确认就诊安排",
    tipsTitle: "温馨提示",
    tips: [
      "请准确填写个人信息与预约申请信息，相关资料将用于院内建档与预约沟通",
      "预约申请提交后，请耐心等待，工作人员将在工作日及时处理并与您确认",
    ],
    methodTitle: "选择预约方式",
    onlineMethod: {
      title: "在线申请预约",
      desc: "填写个人信息与就诊意向，提交后客服将与您确认",
      button: "开始填写",
    },
    mobileMethod: {
      title: "手机自助预约",
      desc: "扫描二维码关注公众号，即可在线预约挂号",
      qrLabel: "上海第九人民医院国际部微信公众号",
    },
    patientSection: "个人基本信息",
    appointmentSection: "预约申请信息",
    contactPreference: "您希望我们通过什么方式联系您？",
    contactOptions: {
      email: "邮箱",
      phone: "电话（仅限中国大陆手机号）",
    },
    submit: "提交申请",
    successTitle: "预约申请已提交",
    successBody: "我们已收到您的申请，国际医疗部工作人员将在工作时间与您联系确认。",
    fields: {
      lastName: "姓",
      firstName: "名",
      middleName: "中间名",
      gender: "性别",
      age: "年龄",
      documentType: "证件类型",
      documentNumber: "证件号码",
      nationality: "所属国籍",
      paymentType: "费用类型",
      insuranceNumber: "商保编号",
      inChina: "您目前是否在中国境内",
      phone: "联系电话",
      email: "邮箱",
      department: "就诊科室",
      doctor: "医生名称",
      date: "期望预约日期",
      time: "期望预约时间",
      remarks: "补充说明",
    },
    placeholders: {
      lastName: "请输入姓",
      firstName: "请输入名",
      middleName: "请输入中间名",
      gender: "请选择性别",
      age: "请选择年龄",
      documentType: "请选择证件类型",
      documentNumber: "请输入证件号码",
      nationality: "请选择所属国籍",
      paymentType: "请选择费用类型",
      insuranceNumber: "请输入商保编号",
      inChina: "请选择当前所在地",
      phone: "请输入联系电话",
      email: "请输入邮箱",
      department: "请选择就诊科室",
      doctor: "请输入医生姓名",
      date: "请选择日期",
      time: "请选择时间",
      remarks: "可填写病情简述、语言需求或其他预约偏好",
    },
    options: {
      gender: ["男", "女", "其他"],
      documentType: ["身份证", "军官证", "港澳通行证", "护照", "台胞证"],
      nationality: ["中国", "美国", "英国", "加拿大", "澳大利亚", "新加坡", "日本", "韩国", "其他"],
      paymentType: ["商保", "自费", "医保", "企业合作"],
      inChina: ["境内", "境外"],
      department: ["口腔颌面外科", "整复外科", "辅助生殖中心", "皮肤科", "骨科", "内科", "神经内科"],
      time: ["上午", "下午", "全天均可"],
    },
  },
  en: {
    eyebrow: "Appointment",
    title: "Appointment Booking",
    subtitle:
      "Choose your preferred booking method. The International Medical Department will contact you during working hours.",
    tipsTitle: "Notes",
    tips: [
      "Please make sure your personal and appointment information is accurate. It will be used for hospital registration and scheduling.",
      "After submitting the request, our staff will review it on working days and contact you for confirmation.",
    ],
    methodTitle: "Choose Appointment Method",
    onlineMethod: {
      title: "Online Request",
      desc: "Fill in your personal information and visit preferences. Our staff will contact you to confirm after receiving your request.",
      button: "Start Filling",
    },
    mobileMethod: {
      title: "Mobile Self-Service",
      desc: "Scan the QR code below, follow our WeChat account to book appointments and access more doctor information.",
      qrLabel: "Shanghai Ninth People's Hospital International Dept.",
    },
    patientSection: "Personal Information",
    appointmentSection: "Appointment Details",
    contactPreference: "How would you prefer us to contact you?",
    contactOptions: {
      email: "Email",
      phone: "Phone (Mainland China number only)",
    },
    submit: "Submit Request",
    successTitle: "Request Submitted",
    successBody:
      "We have received your appointment request. Our International Medical Department will contact you during working hours.",
    fields: {
      lastName: "Last Name",
      firstName: "First Name",
      middleName: "Middle Name",
      gender: "Gender",
      age: "Age",
      documentType: "ID Type",
      documentNumber: "ID Number",
      nationality: "Nationality",
      paymentType: "Payment Type",
      insuranceNumber: "Insurance Number",
      inChina: "Are you currently in China?",
      phone: "Phone",
      email: "Email",
      department: "Department",
      doctor: "Doctor",
      date: "Preferred Date",
      time: "Preferred Time",
      remarks: "Notes",
    },
    placeholders: {
      lastName: "Enter last name",
      firstName: "Enter first name",
      middleName: "Enter middle name",
      gender: "Select gender",
      age: "Select age",
      documentType: "Select ID type",
      documentNumber: "Enter ID number",
      nationality: "Select nationality",
      paymentType: "Select payment type",
      insuranceNumber: "Please enter your insurance number",
      inChina: "Select location status",
      phone: "Enter phone number",
      email: "Enter email",
      department: "Select department",
      doctor: "Enter doctor name",
      date: "Select date",
      time: "Select time",
      remarks: "Add symptoms, language needs, or scheduling preferences",
    },
    options: {
      gender: ["Male", "Female", "Other"],
      documentType: ["Mainland ID", "Military Officer ID", "HK/Macao Travel Permit", "Passport", "Taiwan Compatriot Permit"],
      nationality: ["China", "United States", "United Kingdom", "Canada", "Australia", "Singapore", "Japan", "Korea", "Other"],
      paymentType: ["Insurance", "Self-Pay", "Public Insurance", "Corporate Partnership"],
      inChina: ["In China", "Outside China"],
      department: [
        "Oral and Maxillofacial Surgery",
        "Plastic Surgery",
        "Reproductive Medicine Center",
        "Dermatology",
        "Orthopedics",
        "Internal Medicine",
        "Neurology",
      ],
      time: ["Morning", "Afternoon", "Any Time"],
    },
  },
};
