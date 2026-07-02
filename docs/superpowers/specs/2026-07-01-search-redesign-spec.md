# 综合搜索页面重新设计技术规约 (Search Page Redesign Specification)

本文档旨在详述上海第九人民医院国际医疗部综合搜索页面的视觉重构方案。

## 1. 目标与视觉基调
*   **深蓝主题 Banner**：原有的浅色渐变 Banner 替换为代表九院学术与专业医疗属性的深蓝色渐变背景，使搜索入口更为瞩目。
*   **极简初始状态**：清除首页默认加载全部科室、医生和文章的杂乱布局。初始状态仅保留“深蓝搜索 Banner”和“居中插画提示区”，还原纯粹的搜索体验。
*   **精美 SVG 插画**：通过 Inline SVG 绘制高保真、自适应的探索小男孩插画，代表“探索与检索”，契合“可输入医生 & 科室 & 资讯关键字搜索”的提示语。
*   **专注于搜索业务**：将『疾病首字母 (A-Z)』和『推荐检索』从综合搜索页中移除，避免信息过载。

---

## 2. 页面结构设计

### A. 头部导航 (SiteHeader)
*   为了配合深蓝色的 Search Banner，将综合搜索页面的 `SiteHeader` 的 `theme` 属性设为 `"blue"`，使其与 Banner 无缝融合，展现一致的高端品质感。

### B. 搜索 Banner (Hero Section)
*   **背景**：`bg-[linear-gradient(180deg,#004e9b_0%,#00366c_100%)] px-8 py-16 text-center text-white`
*   **标题**：`text-[36px] font-extrabold text-white max-sm:text-[28px]`
*   **胶囊型搜索框**：
    *   **容器**：`mx-auto mt-8 flex h-[54px] w-full max-w-[640px] items-center rounded-full bg-white/95 px-4 shadow-[0_12px_32px_rgba(0,0,0,0.15)] focus-within:ring-4 focus-within:ring-white/20 transition-all`
    *   **输入框**：`flex-1 text-[15px] font-semibold text-ink outline-none bg-transparent placeholder:text-placeholder`
    *   **清空按钮**：`text-muted hover:text-ink transition-colors`
    *   **圆形搜索按钮**：`h-9 w-9 bg-medical-blue hover:bg-blue-dark text-white rounded-full flex items-center justify-center transition-colors shrink-0`

### C. 初始状态 (Initial State View)
当搜索关键词 `query` 为空时，展示此视图：
*   **背景**：`bg-[#edf5fc]/60 min-h-[calc(100vh-270px)] flex flex-col items-center justify-center py-16`
*   **SVG 探索插画**：
    *   底衬圆盘：`#d0e5f9`
    *   小男孩头发：`#1e293b`
    *   小男孩脸部：`#fdd5bf`
    *   黑框眼镜
    *   小男孩衣服：`#4ec398` (带白色爱心)
    *   放大镜：手柄 `#64748b`，镜框与镜片 `#2491f2`
    *   浮动黄色问号：`#f5ba18`
*   **提示文本**：`mt-6 text-[16px] font-semibold text-muted max-sm:text-[14px]`

### D. 结果状态 (Results State View)
当 `query` 不为空时，展示分类结果：
*   **布局**：两列或单列卡片网格，展示匹配的医生、科室、健康资讯及疾病。
*   **未找到结果**：展示无匹配结果的清空状态。

---

## 3. 多语言支持 (zh / en)
*   **提示文案**：
    *   中文：`可输入医生 & 科室 & 资讯关键字搜索`
    *   英文：`Search doctors, departments, and health updates`
*   **占位符**：
    *   中文：`医生 & 科室 & 资讯`
    *   英文：`Doctors, departments, or updates`

---

## 4. 验证与构建计划
*   本地运行 `npm run dev` 或 `pnpm run dev`。
*   运行 `npx tsc --noEmit` 校验 TypeScript 语法。
*   通过 `browser_subagent` 录制视频或生成截图，人工核对页面样式是否 100% 还原图 1。
