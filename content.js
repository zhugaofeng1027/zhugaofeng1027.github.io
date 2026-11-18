// 只需修改这个文件即可填写主页内容。空字符串会显示对应占位文字。
// 所有文字均按纯文本显示，不需要写 HTML。列表项目可以直接复制、增加或删除。
window.HOMEPAGE = {
  profile: {
    name: "",
    nativeName: "",
    // 在这里一起填写身份和单位，例如 "Ph.D. Student @ [University]"。
    position: "",
    // 将照片放在 assets/ 中，然后填写相对路径，例如 "assets/photo.jpg"。
    avatar: "",
    email: "",
    x: "",
    github: "https://github.com/zhugaofeng1027",
    scholar: "",
    dblp: "",
    orcid: "",
    xiaohongshu: "",
    wechat: "",
    // 将简历 PDF 放在 assets/ 中，例如 "assets/cv.pdf"。
    cv: "",
    description: "",
  },

  // 每一项是一段个人简介。
  about: ["", ""],

  interests: ["", "", ""],

  goal: "",

  // 可选：合作意向、招生或求职信息。为空时不显示。
  note: "",

  // 建议按时间倒序排列。动态区域与参考站一样，超出高度后可在区域内滚动。
  news: [
    { date: "", text: "", url: "" },
    { date: "", text: "", url: "" },
    { date: "", text: "", url: "" },
  ],

  publications: [
    {
      title: "",
      authors: "",
      venue: "",
      year: "",
      // 支持 "publication"、"preprint"、"report"。
      type: "publication",
      paper: "",
      code: "",
      project: "",
      abstract: "",
      bibtex: "",
    },
    {
      title: "",
      authors: "",
      venue: "",
      year: "",
      type: "preprint",
      paper: "",
      code: "",
      project: "",
      abstract: "",
      bibtex: "",
    },
    {
      title: "",
      authors: "",
      venue: "",
      year: "",
      type: "report",
      paper: "",
      code: "",
      project: "",
      abstract: "",
      bibtex: "",
    },
  ],

  experience: [
    { dates: "", organization: "", role: "", description: "", url: "" },
  ],

  education: [
    { dates: "", institution: "", degree: "", description: "", url: "" },
    { dates: "", institution: "", degree: "", description: "", url: "" },
  ],

  awards: [
    { category: "Grants", year: "", title: "", organization: "", url: "" },
    { category: "Scholarships", year: "", title: "", organization: "", url: "" },
    { category: "Competitions", year: "", title: "", organization: "", url: "" },
  ],

  talks: [
    { date: "", title: "", venue: "", url: "" },
  ],

  services: [
    { role: "", description: "" },
    { role: "", description: "" },
    { role: "", description: "" },
  ],
};
