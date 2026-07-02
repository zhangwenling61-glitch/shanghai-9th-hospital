import type { Locale } from "@/content/home";

export type HealthCategory = "all" | "news" | "tips" | "announcements";

export type HealthArticle = {
  id: string;
  title: string;
  category: "news" | "tips" | "announcements";
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
  tags: string[];
};

export type HealthInfoContent = {
  title: string;
  intro: string;
  searchPlaceholder: string;
  searchButton: string;
  listTitle: string;
  totalText: string;
  detailLabel: string;
  endOfList: string;
  categories: { value: HealthCategory; label: string }[];
  featuredBadge: string;
  backToList: string;
  relatedTitle: string;
  publishDateLabel: string;
  readTimeLabel: string;
  articles: HealthArticle[];
};

export const healthInfoContent: Record<Locale, HealthInfoContent> = {
  zh: {
    title: "健康资讯与公告",
    intro: "为您提供前沿医疗动态、科学实用的健康科普宣教，以及国际诊疗中心最新服务通知公告",
    searchPlaceholder: "搜索资讯标题、标签或关键字...",
    searchButton: "搜索",
    listTitle: "资讯列表",
    totalText: "共发现 {count} 篇相关资讯",
    detailLabel: "阅读全文",
    endOfList: "已展示全部健康资讯",
    featuredBadge: "精选推荐",
    backToList: "返回健康资讯列表",
    relatedTitle: "相关推荐",
    publishDateLabel: "发布日期",
    readTimeLabel: "阅读时间",
    categories: [
      { value: "all", label: "全部资讯" },
      { value: "news", label: "医疗动态" },
      { value: "tips", label: "科普宣教" },
      { value: "announcements", label: "通知公告" },
    ],
    articles: [
      {
        id: "academic-exchange-2026",
        title: "九院整复外科专家团队赴海外参加国际学术交流会议",
        category: "news",
        date: "2026-05-20",
        readTime: "5 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/medical-conference.png",
        summary: "我院整复外科代表团就“显微外科技术在复杂组织修复中的应用”进行了主题演讲，详细分享了九院近年来在复杂皮瓣移植、数字化精准修复及显微淋巴外科领域的突破性成果与宝贵临床经验，获得与会国际专家的高度赞誉与广泛关注。",
        content: `
          <p>近日，上海交通大学医学院附属第九人民医院整复外科的专家代表团受邀前往海外，参加了备受瞩目的国际整形与显微重建外科年会。本次会议汇集了来自全球50多个国家和地区的顶尖医学专家，共同探讨和分享了整形美容、复杂创伤修复以及显微重建外科的前沿理论与创新技术。</p>
          
          <h3>显微外科技术的数字化精准突破</h3>
          <p>在大会的主题发言环节，我院代表团详细介绍了数字化技术在显微外科术前规划、术中定位以及术后精细修复中的完整工作流。结合3D打印和混合现实（MR）导航，医生能够为复杂骨缺损 and 软组织畸形的患者进行精确到毫米的皮瓣切取与移植规划，不仅缩短了手术时间，更大幅提高了血管吻合成功率与术后功能重建的契合度。</p>
          
          <h3>显微淋巴外科领域的九院经验</h3>
          <p>此外，专家团重点分享了九院在显微淋巴外科——特别是乳腺癌术后上肢淋巴水肿及妇科肿瘤术后下肢淋巴水肿治疗方面的丰硕成果。通过超显微淋巴管-静脉吻合术（LVA），利用口径仅为0.2-0.3毫米的超细缝线进行精确吻合，极大地改善了患者的生活质量，为该领域的国际治疗标准贡献了独到的“九院智慧”。</p>
          
          <p>代表团领队表示：“上海九院整复外科在百年底蕴上不断创新，始终致力于将前沿科研转化为临床疗效。通过此类高水平的国际学术对话，我们不仅展示了中国的临床实力，更汲取了全球智慧，以期为国际患者提供更高标准的个性化诊疗服务。”</p>
        `,
        tags: ["整复外科", "学术交流", "显微外科"],
      },
      {
        id: "tonetti-joining",
        title: "国际顶级牙科专家 Maurizio Tonetti 教授加盟九院国际医疗部",
        category: "news",
        date: "2026-06-15",
        readTime: "4 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/treatment-room.png",
        summary: "世界著名的牙科专家、牙周病学与种植学泰斗 Maurizio Tonetti 教授正式加盟我院国际诊疗中心。他的加入将全面提升我院口腔种植与复杂牙周系统治疗的国际化诊疗水平，使国内外的患者在家门口就能享受世界顶尖的口腔诊疗服务。",
        content: `
          <p>为了进一步推进临床医疗的国际化接轨，上海交通大学医学院附属第九人民医院国际诊疗中心迎来重磅人才加盟——世界牙周病学与口腔种植学泰斗、欧洲牙周病学联合会（EFP）前主席 <strong>Maurizio Tonetti</strong> 教授正式投入国际部临床工作与学术指导。</p>
          
          <h3>泰斗级专家简介</h3>
          <p>Tonetti 教授是全球口腔医学界最具影响力的学者之一，致力于牙周再生、牙周炎与全身健康关系、口腔种植修复设计等方向的研究。他主持制定了多项全球临床共识与牙周病诊疗指南，其发表的数百篇高水平学术论文被广泛引用，对现代口腔临床治疗规范的建立起到了决定性作用。</p>
          
          <h3>服务国际患者，开展多学科协作</h3>
          <p>在九院国际医疗部，Tonetti 教授将领衔多学科联合口腔门诊，主要针对重度牙周炎、牙骨质缺损、复杂种植体周围炎以及多颗牙缺失的疑难病例进行会诊与定制化诊疗。他的诊疗环境完全契合双语标准，并利用国际诊疗中心配备的高水准软硬件设施（如水激光、显微系统、数字化导板等），为外籍人士和有高端需求的人群提供无缝衔接的顶尖口腔医疗照护。</p>
          
          <p>国际医疗部主任指出：“Tonetti 教授的加盟是九院吸引国际高端顶尖人才的又一里程碑。这不仅能让我们直接服务好国际患者，更将以点带面，加速我们青年医师团队在国际规范化牙周、种植领域的成长，为医院的国际化建设增添强劲动能。”</p>
        `,
        tags: ["口腔科", "专家引进", "种植牙"],
      },
      {
        id: "dental-implant-care",
        title: "种植牙术后维护与日常保洁指南：如何延长种植牙寿命",
        category: "tips",
        date: "2026-06-10",
        readTime: "6 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/dept-dental.png",
        summary: "种植牙虽然不是真牙，但同样会受到“牙周炎”（种植体周围炎）的威胁。本文详细科普了种植牙术后不同阶段的牙齿清洁、日常养护规范及科学复诊计划，为您长久锁住健康笑容提供专业指导。",
        content: `
          <p>很多人认为种植牙是一劳永逸的，手术做完就万事大吉。然而，临床数据表明，种植牙的“寿命”在很大程度上取决于术后的个人维护。如果忽视日常清洁，种植体周围同样会积聚菌斑，导致种植体周围炎，最终可能造成植体松动脱落。以下是九院口腔科专家为您整理的种植牙科学保洁与维护指南：</p>
          
          <h3>一、 术后恢复期（1-3个月）的注意事项</h3>
          <ul>
            <li><strong>避免过度刺激：</strong> 种植术后24小时内不要刷牙和漱口，可在饭后使用医生开具的专用漱口水轻轻含漱。</li>
            <li><strong>调整饮食硬度：</strong> 术后两周内以软食、半流质为主。在植体与骨结合的初级（3个月内），切勿咬硬骨头、坚果或用种植牙开瓶盖，避免侧向剪切力影响骨结合。</li>
          </ul>
          
          <h3>二、 日常居家清洁的“金标准”</h3>
          <p>种植牙的冠部与牙龈连接处最易藏污纳垢，日常清洁应做到以下几点：</p>
          <ol>
            <li><strong>选对工具：</strong> 建议使用刷毛偏软的牙刷，倾斜45度清洁牙龈边缘。配合使用牙间隙刷（间隙刷刷毛需包裹涂塑，防止金属裸露划伤种植体金属表面）。</li>
            <li><strong>利用水牙线（冲牙器）：</strong> 冲牙器能够利用脉冲水流冲走盲区内的食物残渣，是种植牙患者的最佳伴侣，建议在每餐后使用。</li>
            <li><strong>牙线清洁：</strong> 每天至少使用一次牙线，打圈穿过邻面，带走附着在冠面底部的软垢。</li>
          </ol>
          
          <h3>三、 专业的医院随访与洁治</h3>
          <p>即便个人清洁做得再好，牙石的累积也是不可避免的。种植牙患者应当每半年至一年进行一次定期复诊，由专业牙医检查骨吸收情况和咬合关系。在清除种植体结石时，必须使用专用的<strong>碳纤维或塑料工作尖洁治器</strong>，避免使用普通超声波金属工作尖，以防划伤种植体表面，造成细菌二次附着。</p>
          
          <p>只要做好细致的自我清洁并按时复诊，您的种植牙使用寿命完全可以达到20年以上甚至终身。</p>
        `,
        tags: ["口腔科普", "日常保健", "术后维护"],
      },
      {
        id: "plastic-surgery-recovery",
        title: "面部整形术后消肿与防晒护理的专业恢复建议",
        category: "tips",
        date: "2026-06-08",
        readTime: "5 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/dept-plastic.png",
        summary: "整形手术的成功不仅在于手术室内的精确操作，更离不开术后精细的康复护理。特别是面部手术后，如何科学消肿、规避色素沉着，是决定最终美学效果的关键。来看看整复外科专家的专业解答。",
        content: `
          <p>面部整形手术（如眼睑整形、鼻整形、面部年轻化拉皮等）之后，求美者往往对术后的恢复期充满了焦虑。其实，了解面部软组织的修复规律，掌握科学的家庭护理方法，可以让您以更轻松的心态迎接美丽蜕变。以下是九院整复外科护理团队给出的核心建议：</p>
          
          <h3>一、 科学消肿：冷敷与热敷的黄金时机</h3>
          <p>面部手术后的肿胀在术后72小时内达到高峰，这是正常的炎症反应。消肿应分阶段进行：</p>
          <ul>
            <li><strong>术后48-72小时（冷敷期）：</strong> 此阶段伤口微血管仍在恢复中，冰敷可使血管收缩，减少出血与组织液渗出，有效控制肿胀。冰袋需用干净毛巾包裹，每次冰敷15-20分钟，严防冰水渗入伤口导致感染。</li>
            <li><strong>术后72小时以后（热敷期）：</strong> 此时毛细血管出血已停止，热敷可促进面部局部的血液循环与淋巴回流，加速淤青和肿胀的吸收。热敷温度不宜过高（控制在40℃左右），面部对温度感知较敏感，应谨防烫伤。</li>
          </ul>
          
          <h3>二、 防晒隔离：预防切口瘢痕与色素沉着</h3>
          <p>新生皮肤组织和愈合中的创口切口对紫外线极其敏感。紫外线会刺激黑色素细胞过度活跃，导致切口处出现深色的色素沉着，大大影响美学效果。</p>
          <ul>
            <li><strong>物理防晒为主：</strong> 术后一个月内，尤其是创口未完全愈合前，不宜直接在伤口上涂抹防晒霜。建议出门佩戴宽檐遮阳帽、墨镜，并撑防紫外线遮阳伞。</li>
            <li><strong>涂抹温和防晒：</strong> 术后两周切口拆线且皮肤完全愈合后，可以开始在切口及周围涂抹医用物理防晒霜（建议SPF30以上、PA+++），并在回家后及时使用温和洁面乳清洗。</li>
          </ul>
          
          <h3>三、 保持创口干燥与科学涂抹祛疤药</h3>
          <p>在切口拆线前，应保持手术区域绝对干燥，避免洗脸水溅入。拆线24小时后方可沾水。在术后两周，瘢痕增生期开始时，在医生的指导下科学使用硅酮类祛疤凝胶或贴片，坚持使用3-6个月，能够极大程度减轻切口瘢痕的红肿和硬化。</p>
        `,
        tags: ["整复外科", "术后消肿", "防晒护理"],
      },
      {
        id: "summer-appointment-guide",
        title: "口腔颌面科暑期专家门诊预约及错峰就诊指南",
        category: "announcements",
        date: "2026-05-15",
        readTime: "3 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/dept-detail-implant-hero.png",
        summary: "暑期将至，为了满足广大学生及患者的口腔诊疗需求，上海九院口腔颌面科特对暑期号源投放和就诊流程进行升级优化。本文提供正畸、拔牙专科的详细号源投放时间及国际医疗部快捷通道指南。",
        content: `
          <p>每年的7月至8月是学生群体扎堆进行牙齿正畸（箍牙）、阻生智齿拔除以及龋齿治疗的高峰期。为了保障患者的诊疗质量，减少在院盲目排队等候的时间，上海九院口腔科已全面优化暑期门诊排班，特此发布官方就诊指南：</p>
          
          <h3>一、 暑期新增及优化号源说明</h3>
          <p>我院在暑期将增加口腔正畸科、口腔种植科以及牙体牙髓科的专家门诊和特需门诊频次。其中，<strong>正畸科</strong>将增派资深高年资主治及以上医师坐诊，以方便学生群体在暑假完成拍片、方案制定 and 戴矫治器的核心步骤。</p>
          
          <h3>二、 预约渠道与号源投放时间</h3>
          <p>为了维护公平的就诊秩序，九院门诊实施<strong>全预约、分时段就诊</strong>制度。具体预约细则如下：</p>
          <ol>
            <li><strong>放号规则：</strong> 门诊号源提前14天在官方服务号投放（每天上午8:00起更新）。</li>
            <li><strong>线上渠道：</strong> 请关注“上海交通大学医学院附属第九人民医院”官方微信小程序进行实名制预约。</li>
            <li><strong>国际部热线：</strong> 国际医疗部（浦东院区）开通专线预约通道（拨打 021-53314069），配备双语客服为商业险及高端特需患者安排指定专家，提供尊贵私密的错峰就诊方案。</li>
          </ol>
          
          <h3>三、 错峰就诊温情提示</h3>
          <p>阻生齿拔除手术建议避开上午最拥挤的时段，选择下午13:30-15:00就诊，此时检查检验报告出具较快。进行牙齿矫正初诊的患者，请提前准备好近期在其他三甲医院拍摄的头颅正侧位片及全景片，如有互认标识的胶片，我院将予以认可，无需重复拍摄。</p>
        `,
        tags: ["预约指南", "口腔科", "暑期专场"],
      },
      {
        id: "holiday-schedule-2026",
        title: "国际诊疗中心 2026 年国庆节假期门诊排班及预约服务公告",
        category: "announcements",
        date: "2026-06-25",
        readTime: "2 分钟",
        image: "/61wling/shanghai_nine_hospital/assets/premium-area.png",
        summary: "为保障国庆节长假期间中外患者的紧急就医需求，上海九院国际诊疗中心公布2026年国庆假期的门诊、急诊排班详情。请患者朋友们提前查阅开诊科室与预约电话，以便合理安排行程。",
        content: `
          <p>尊敬的患者朋友及合作伙伴：</p>
          <p>2026年国庆节假期即将来临。为了方便广大患者在假期期间的合理就诊，上海交通大学医学院附属第九人民医院国际诊疗中心（高科西路院区）特将假期期间的开诊时间及预约工作安排公告如下：</p>
          
          <h3>一、 门诊开诊排班表</h3>
          <div className="overflow-x-auto my-4">
            <table className="min-w-full border-collapse border border-line text-[14px]">
              <thead>
                <tr className="bg-section text-ink">
                  <th className="border border-line px-4 py-2 text-left">日期</th>
                  <th className="border border-line px-4 py-2 text-left">开诊科室</th>
                  <th className="border border-line px-4 py-2 text-left">门诊类型</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">10月1日 - 10月3日</td>
                  <td className="border border-line px-4 py-2 text-muted">全院门诊停诊</td>
                  <td className="border border-line px-4 py-2 text-muted">仅开放急诊绿色通道</td>
                </tr>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">10月4日 - 10月5日</td>
                  <td className="border border-line px-4 py-2">口腔科、整复外科、眼科</td>
                  <td className="border border-line px-4 py-2">上午特需门诊 (08:30-11:30)</td>
                </tr>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">10月6日 - 10月7日</td>
                  <td className="border border-line px-4 py-2">各科室逐步恢复常规门诊</td>
                  <td className="border border-line px-4 py-2">全天门诊开放 (08:00-17:00)</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h3>二、 急诊及住院服务</h3>
          <p>国庆假期期间，国际诊疗中心的住院病房及手术室照常运行，由总值班专家与值班医护团队24小时在岗。若遇到突发的口腔颌面创伤、急性牙髓炎等紧急情况，可通过总院急诊通道进行预检，符合条件的急诊患者将由绿色通道引导至国际部值班室处理。</p>
          
          <h3>三、 预约与咨询热线服务时间</h3>
          <p>假期的前三天（10月1日-10月3日），国际部双语客服电话将暂停人工预约服务，自助语音留言通道正常开放。10月4日起，人工热线（021-53314069）恢复运营（服务时间 08:30-16:30），您可以正常拨打进行假期后期及节后门诊的定位预约。</p>
          
          <p>敬请各位患者及家属提前做好就医规划，祝大家度过一个健康、详和的国庆佳节！</p>
        `,
        tags: ["门诊排班", "国庆假期", "预约公告"],
      },
    ],
  },
  en: {
    title: "Health Info & Announcements",
    intro: "Get the latest medical news, practical wellness and post-op guidelines, and official announcements from the International Medical Center.",
    searchPlaceholder: "Search articles by title, tags or keywords...",
    searchButton: "Search",
    listTitle: "Articles",
    totalText: "{count} related article(s) found",
    detailLabel: "Read More",
    endOfList: "All articles displayed",
    featuredBadge: "Featured",
    backToList: "Back to Health Info",
    relatedTitle: "Recommended Articles",
    publishDateLabel: "Published",
    readTimeLabel: "Read Time",
    categories: [
      { value: "all", label: "All Topics" },
      { value: "news", label: "Medical News" },
      { value: "tips", label: "Health Education" },
      { value: "announcements", label: "Announcements" },
    ],
    articles: [
      {
        id: "academic-exchange-2026",
        title: "Expert Team Attends International Academic Exchange",
        category: "news",
        date: "2026-05-20",
        readTime: "5 mins",
        image: "/61wling/shanghai_nine_hospital/assets/medical-conference.png",
        summary: "Our dynamic team from the Department of Plastic and Reconstructive Surgery delivered keynote presentations on 'Microsurgery in Complex Tissue Repair', sharing recent breakthroughs and clinical experiences with global specialists.",
        content: `
          <p>Recently, the expert delegation from the Department of Plastic and Reconstructive Surgery of Shanghai Ninth People's Hospital was invited to attend the prestigious annual meeting of the International Society of Plastic and Reconstructive Microsurgery. The congress gathered leading medical figures from over 50 nations to share theories and innovative techniques in cosmetic reconstructive surgery.</p>
          
          <h3>Digital Precision in Microsurgery</h3>
          <p>During the keynote session, our delegation detailed the comprehensive digital workflow spanning pre-operative planning, intra-operative navigation, and refined micro-reconstruction. Integrating 3D printing and Mixed Reality (MR) navigation allows surgeons to map bone and soft tissue flaps with millimeter precision, minimizing surgery times and maximizing vascular anastomosis success rates.</p>
          
          <h3>The 'Ninth Hospital' Expertise in Lymphatic Reconstruction</h3>
          <p>Additionally, our specialists presented significant clinical outcomes in supermicrosurgery for lymphedema—particularly breast cancer-related upper extremity lymphedema and gynecological cancer-related lower extremity lymphedema. Utilizing supermicrosurgical Lymphaticovenous Anastomosis (LVA) with ultra-fine sutures (0.2–0.3 mm) has significantly improved patients' post-operative quality of life, offering a benchmark clinical methodology globally.</p>
          
          <p>"Shanghai Ninth People's Hospital continues to drive clinical translation based on a century of medical excellence," noted the head of the delegation. "Global dialogues like this allow us to contribute Chinese medical insights to the international community while integrating global advances to treat our international patients at the highest level."</p>
        `,
        tags: ["Reconstructive Surgery", "Academic Exchange", "Microsurgery"],
      },
      {
        id: "tonetti-joining",
        title: "World-Class Dental Specialist Prof. Tonetti Joins International Medical Department",
        category: "news",
        date: "2026-06-15",
        readTime: "4 mins",
        image: "/61wling/shanghai_nine_hospital/assets/treatment-room.png",
        summary: "Renowned dental expert and pioneer in periodontology and implant dentistry, Prof. Maurizio Tonetti, has officially joined our clinical team at the International Medical Center, bringing top-tier dental services to international patients in Shanghai.",
        content: `
          <p>To further advance internationalized clinical care, the International Medical Center of Shanghai Ninth People's Hospital is proud to welcome <strong>Prof. Maurizio Tonetti</strong>, a preeminent authority in global periodontology and oral implantology, and former President of the European Federation of Periodontology (EFP).</p>
          
          <h3>About Professor Maurizio Tonetti</h3>
          <p>Prof. Tonetti is among the most influential dental scholars worldwide, pioneering research in periodontal regeneration, the relationship between periodontal disease and systemic health, and advanced implant restoration. He has chaired multiple global consensus workshops and co-authored international clinical guidelines that form the backbone of modern dental practices.</p>
          
          <h3>Serving International Patients with Multi-Disciplinary Care</h3>
          <p>At the International Medical Department, Prof. Tonetti will lead a multidisciplinary oral consultation clinic focusing on severe periodontitis, complex implantitis, and aesthetic tooth restorations. Operating in a fully bilingual English environment and backed by our state-of-the-art facilities (such as water lasers and advanced microscopes), he offers seamless premium dental care to expatriates and patients seeking high-end treatments.</p>
          
          <p>"Welcoming Prof. Tonetti marks a milestone in our pursuit of clinical excellence," stated the director of the International Medical Department. "His presence not only directly benefits our international patients but also accelerates the development of our young clinical faculty in adopting top-tier periodontology and implant standards."</p>
        `,
        tags: ["Stomatology", "Expert Addition", "Dental Implant"],
      },
      {
        id: "dental-implant-care",
        title: "Dental Implant Post-op Care Guide: How to Extend Implant Lifespan",
        category: "tips",
        date: "2026-06-10",
        readTime: "6 mins",
        image: "/61wling/shanghai_nine_hospital/assets/dept-dental.png",
        summary: "Implants are durable, but require diligent care to prevent 'peri-implantitis'—the primary cause of implant failure. Learn the professional techniques for oral care, cleaning tools, and routine dental visits.",
        content: `
          <p>While dental implants behave like natural teeth, they are not immune to oral hygiene problems. Plaque build-up can lead to peri-implantitis, a disease that causes bone loss around the implant and can lead to eventual failure. Here is a professional guide from our stomatologists on keeping your implants clean and healthy for a lifetime:</p>
          
          <h3>1. Initial Post-Operative Period (1-3 Months)</h3>
          <ul>
            <li><strong>Gentle Care:</strong> Do not brush or rinse vigorously in the first 24 hours. Use the prescribed antiseptic mouthwash gently after meals.</li>
            <li><strong>Soft Diet:</strong> Maintain a soft diet for the first two weeks. In the first three months of osseointegration, avoid chewing hard foods, ice, or bones on the implant site to prevent excessive shear forces.</li>
          </ul>
          
          <h3>2. Daily Home Care Gold Standard</h3>
          <p>The margin where the implant crown meets the gums is highly vulnerable to plaque. Implement the following cleaning regime:</p>
          <ol>
            <li><strong>Use Soft-Bristle Brushes:</strong> Brush at a 45-degree angle toward the gum line. Use plastic-coated interdental brushes to avoid scratching the titanium implant post.</li>
            <li><strong>Water Flossers:</strong> A water flosser is excellent for flushing out food debris in hard-to-reach areas under the implant crown. Use it after every meal.</li>
            <li><strong>Dental Floss:</strong> Floss daily using specialized implant floss or thick floss, wrapping it around the neck of the implant crown to wipe away plaque.</li>
          </ol>
          
          <h3>3. Professional Cleanings and Check-ups</h3>
          <p>Visit your dentist every 6 to 12 months for clinical check-ups and radiographs to evaluate bone levels. When cleaning implants, dentists must use specialized <strong>carbon fiber or plastic-tipped instruments</strong>. Standard ultrasonic metal tips must be avoided as they can scratch the implant surface, creating micro-grooves where bacteria can easily colonize.</p>
        `,
        tags: ["Stomatology", "Patient Guide", "Post-op Care"],
      },
      {
        id: "plastic-surgery-recovery",
        title: "Professional Advice on Post-Op Swelling and Sun Protection After Facial Plastic Surgery",
        category: "tips",
        date: "2026-06-08",
        readTime: "5 mins",
        image: "/61wling/shanghai_nine_hospital/assets/dept-plastic.png",
        summary: "Recovery is an integral part of plastic surgery. Our clinical specialists outline the proper timeline for cold and warm compresses, wound hygiene, and sun block techniques to minimize swelling and scarring.",
        content: `
          <p>Post-operative care plays a crucial role in the final aesthetic outcome of facial plastic surgery (such as blepharoplasty, rhinoplasty, or facelifts). Understanding the healing process and following medical instructions can greatly reduce swelling and prevent complications. Here are the core guidelines from our nursing team:</p>
          
          <h3>1. Managing Swelling: Cold vs. Warm Compress Timeline</h3>
          <p>Facial swelling typically peaks within 72 hours post-surgery. Manage it using these steps:</p>
          <ul>
            <li><strong>First 48-72 Hours (Cold Compress):</strong> Applying cold compresses constricts blood vessels, reducing bleeding and fluid buildup. Wrap the ice pack in a clean, dry towel and apply for 15-20 minutes. Ensure no water touches the surgical incision.</li>
            <li><strong>After 72 Hours (Warm Compress):</strong> Once bleeding has fully stopped, transition to warm compresses. The gentle heat dilates blood vessels, boosting blood and lymphatic circulation to clear bruising. The compress should be comfortably warm (around 40°C), not hot, to prevent burns on sensitive skin.</li>
          </ul>
          
          <h3>2. Absolute Sun Protection to Prevent Pigmentation</h3>
          <p>New skin tissue and healing surgical incisions are highly sensitive to ultraviolet (UV) radiation. UV rays trigger excess melanin production, causing permanent hyperpigmentation along the scar line.</p>
          <ul>
            <li><strong>Physical Barriers First:</strong> In the first month, avoid applying sunscreen directly to unhealed incisions. Wear wide-brimmed hats, UV-blocking sunglasses, and carry a parasol when outdoors.</li>
            <li><strong>Sunscreen after Healing:</strong> Once sutures are removed and the skin has completely closed (usually around 2 weeks), apply a gentle physical sunscreen (SPF 30+ / PA+++) daily. Wash off with a mild cleanser at night.</li>
          </ul>
          
          <h3>3. Wound Dryness and Scar Management</h3>
          <p>Keep the surgical site completely dry until sutures are removed. Once healed, applying a thin layer of medical-grade silicone scar gel or sheets for 3 to 6 months can significantly minimize scar redness, elevation, and firmness.</p>
        `,
        tags: ["Plastic Surgery", "Swelling", "Sun Protection"],
      },
      {
        id: "summer-appointment-guide",
        title: "Summer Expert Outpatient Appointment Guide",
        category: "announcements",
        date: "2026-05-15",
        readTime: "3 mins",
        image: "/61wling/shanghai_nine_hospital/assets/dept-detail-implant-hero.png",
        summary: "To accommodate students and families during the summer holidays, our stomatology department has updated booking allocations and introduced convenient bilingual booking pathways.",
        content: `
          <p>Summer (July and August) is the busiest time for dental treatments, particularly teeth straightening (orthodontics), wisdom teeth extraction, and pediatric cavity restorations. To ensure high-quality patient experiences and reduce wait times, we have optimized our scheduling and appointments process:</p>
          
          <h3>1. Increased Booking Slots</h3>
          <p>We have increased the frequency of expert and special outpatient clinics in orthodontics, implant dentistry, and pediatric stomatology. Additional clinical personnel will be deployed to assist students in completing diagnostic imaging, consultations, and appliance fittings within their holidays.</p>
          
          <h3>2. Booking Channels and Timing</h3>
          <p>Our outpatient system operates on a <strong>pre-booked, timed-entry</strong> basis. Please note the reservation rules:</p>
          <ol>
            <li><strong>Release Schedule:</strong> General appointments are released 14 days in advance starting at 8:00 AM daily.</li>
            <li><strong>Online Portal:</strong> Domestic patients can book appointments via our official WeChat mini-program.</li>
            <li><strong>International Hotline:</strong> Expatriates and international patients can call our dedicated bilingual booking hotline at <strong>021-53314069</strong>. Our customer coordinators will handle expert allocations and scheduling.</li>
          </ol>
          
          <h3>3. Tips for a Smooth Visit</h3>
          <p>For complex procedures like wisdom teeth extraction, booking afternoon slots (1:30 PM - 3:00 PM) is recommended as diagnostic testing and recovery times are faster. If you have recent dental radiographs (panoramic or CBCT) from other Grade A hospitals in Shanghai, please bring them; we recognize standardized files to prevent unnecessary radiation exposure.</p>
        `,
        tags: ["Appointment Guide", "Stomatology", "Summer Clinic"],
      },
      {
        id: "holiday-schedule-2026",
        title: "2026 National Day Holiday Clinic Schedule Announcement",
        category: "announcements",
        date: "2026-06-25",
        readTime: "2 mins",
        image: "/61wling/shanghai_nine_hospital/assets/premium-area.png",
        summary: "In observance of the 2026 National Day, the clinic hours of the International Medical Department have been modified. Read the full announcement for opening departments and hotline hours.",
        content: `
          <p>Dear Patients and Partners,</p>
          <p>In observance of the upcoming 2026 National Day holiday, the outpatient services and hotlines at the International Medical Center of Shanghai Ninth People's Hospital (Gaoke West Road Campus) will operate on the following modified schedule:</p>
          
          <h3>1. Outpatient Schedule</h3>
          <div className="overflow-x-auto my-4">
            <table className="min-w-full border-collapse border border-line text-[14px]">
              <thead>
                <tr className="bg-section text-ink">
                  <th className="border border-line px-4 py-2 text-left">Dates</th>
                  <th className="border border-line px-4 py-2 text-left">Departments Open</th>
                  <th className="border border-line px-4 py-2 text-left">Clinic Type</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">Oct 1 - Oct 3</td>
                  <td className="border border-line px-4 py-2 text-muted">All Clinics Closed</td>
                  <td className="border border-line px-4 py-2 text-muted">Emergency Green Channel Only</td>
                </tr>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">Oct 4 - Oct 5</td>
                  <td className="border border-line px-4 py-2">Stomatology, Plastic Surgery, Ophthalmology</td>
                  <td className="border border-line px-4 py-2">Morning Special Clinics (08:30 - 11:30)</td>
                </tr>
                <tr>
                  <td className="border border-line px-4 py-2 font-semibold">Oct 6 - Oct 7</td>
                  <td className="border border-line px-4 py-2">All Departments</td>
                  <td className="border border-line px-4 py-2">Full-Day Outpatient (08:00 - 17:00)</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <h3>2. Emergency and Inpatient Services</h3>
          <p>Our inpatient wards, intensive care unit, and emergency operating theatres will remain fully operational 24/7 throughout the holiday, staffed by our senior consultants and nursing teams. For acute maxillofacial trauma or severe dental infections, patients can proceed to our Emergency Department, where direct billing patients will be fast-tracked to the international duty clinic.</p>
          
          <h3>3. Customer Support Hotlines</h3>
          <p>From Oct 1 to Oct 3, our bilingual phone lines will be closed. Automated voicemail services will remain active. Live telephone booking (021-53314069) will resume on Oct 4 (8:30 AM - 4:30 PM) for bookings during the remainder of the holiday and the following weeks.</p>
          
          <p>We advise you to plan your consultations in advance. Wishing you a healthy and pleasant National Day holiday!</p>
        `,
        tags: ["Schedule", "Holiday Clinic", "Announcement"],
      },
    ],
  },
};

export function getArticle(locale: Locale, id: string) {
  return healthInfoContent[locale].articles.find((a) => a.id === id);
}

export function getArticleIds(locale: Locale) {
  return healthInfoContent[locale].articles.map((a) => a.id);
}
