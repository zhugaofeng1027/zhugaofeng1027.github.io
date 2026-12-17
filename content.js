// 编辑这个文件即可更新主页。所有文字均按纯文本显示。
window.HOMEPAGE = {
  profile: {
    name: "Gaofeng Zhu",
    nativeName: "朱高峰",
    position: "北京邮电大学\n硕士研究生二年级",
    avatar: "assets/photo.jpg",
    email: "zhugaofeng1027@gmail.com",
    github: "https://github.com/zhugaofeng1027",
    scholar: "https://scholar.google.com/citations?hl=zh-CN&user=x18yhSwAAAAJ&view_op=list_works&sortby=title",
    description: "Gaofeng Zhu（朱高峰）的个人学术主页，北京邮电大学硕士研究生。研究方向包括智能体记忆和递归自进化。",
  },

  about: ["博主很懒，还没想好个人简介QAQ"],
  interests: ["Agent Memory（智能体记忆）", "RSI（递归自进化）", "等等"],

  // 可选的研究目标与补充说明。留空时不显示。
  goal: "",
  note: "",

  // 以下暂未填写的栏目在源码和导航模板中均保留。
  // 取消示例行开头的 // 并换成自己的内容后，栏目和导航会自动显示。
  // News（动态）
  news: [
    // { date: "YYYY.MM", text: "动态内容", url: "" },
  ],

  // type 决定条目显示在哪个栏目：publication = 论文，preprint = 预印本，report = 技术报告。
  publications: [
    {
      title: "PV-WSI: Rethinking Pseudo-Video Learning for Whole Slide Image Segmentation via Spatial Discontinuity Modeling",
      venue: "ICLR 2027",
      year: "2027",
      type: "publication",
      contribution: "第三作者",
      status: "Accepted",
    },
    {
      title: "Mask-Guided Clothes-Irrelevant and Background-Irrelevant Network with Knowledge Propagation for Cloth-Changing Person Re-identification",
      venue: "PRCV 2024",
      year: "2024",
      type: "publication",
      contribution: "第一作者",
      status: "Accepted",
    },
    {
      title: "Adaptive data association for enhanced multi-object tracking and segmentation with pre-matching and selective association",
      venue: "ICPR 2024",
      year: "2024",
      type: "publication",
      contribution: "第三作者",
      status: "Accepted",
    },
    // Selected Preprints（精选预印本）
    // { type: "preprint", title: "预印本标题", authors: "作者列表", paper: "" },
    // Technical Reports（技术报告）
    // { type: "report", title: "报告标题", authors: "作者列表", paper: "" },
  ],

  experience: [
    { dates: "2026.10–至今", organization: "百度" },
    { dates: "2025.10–2026.03", organization: "字节跳动" },
  ],

  education: [
    { dates: "2025.06–至今", institution: "北京邮电大学 · 人工智能学院", degree: "人工智能" },
    { dates: "2021.09–2025.06", institution: "华侨大学 · 工学院", degree: "数据科学与大数据技术" },
  ],

  // Honors & Awards（荣誉与奖项）
  // category 可填 "Grants"（资助）、"Scholarships"（奖学金）或 "Competitions"（竞赛）。
  awards: [
    // { category: "Scholarships", year: "YYYY", title: "奖项名称", organization: "颁发单位", url: "" },
  ],

  // Invited Talks（受邀报告）
  talks: [
    // { date: "YYYY.MM", title: "报告标题", venue: "活动或主办单位", url: "" },
  ],

  // Academic Services（学术服务）
  services: [
    // { role: "Journal Reviewer", description: "期刊名称" },
    // { role: "Program Committee Member / Reviewer", description: "会议名称" },
  ],
};
