// 照片為實際完工照（images/，WebP，-sm 為卡片縮圖）；坪數、預算等數字仍是範例，之後換成真實資料或改由 JSON 載入
// cover：卡片封面用第幾張（從 0 起算）
const CASES = [
  {
    title: '霧藍廚房的輕奢宅', style: '輕奢', size: '32 坪', age: '35 年', budget: '280 萬', period: '4 個月', logs: 18,
    cover: 1,
    photos: [
      { src: 'images/case-a-1', caption: '客餐廳：大理石紋中島連著客廳，格柵電視牆兼作玄關隔屏' },
      { src: 'images/case-a-2', caption: '開放式廚房與人字拼地板' },
      { src: 'images/case-a-3', caption: '霧藍色線板廚具搭配吧台與吊燈' },
      { src: 'images/case-a-4', caption: '陽台：調光簾與木棧板，角落做成休憩區' }
    ]
  },
  {
    title: '灰階木質的現代宅', style: '現代', size: '40 坪', age: '8 年', budget: '310 萬', period: '3.5 個月', logs: 15,
    cover: 0,
    photos: [
      { src: 'images/case-b-1', caption: '客廳：深色木紋電視牆整合收納，線型出風口藏在天花板' },
      { src: 'images/case-b-2', caption: '玄關：六角磚落塵區與木紋包覆的圓柱' },
      { src: 'images/case-b-3', caption: '走道串起餐廳，黑玻璃展示櫃收納杯具' },
      { src: 'images/case-b-4', caption: '玻璃拉門讓廚房光線進到客廳' }
    ]
  }
];

const STEPS = [
  { title: '丈量與需求訪談', desc: '現場丈量、了解生活習慣與預算', pay: '免費' },
  { title: '平面配置提案', desc: '2–3 種配置方案，確認動線', pay: '設計訂金 [N]%' },
  { title: '3D 與工程報價', desc: '完整視覺模擬與逐項報價單', pay: '設計尾款' },
  { title: '施工', desc: '每週上傳進度照片與工項紀錄', pay: '依工程節點分期' },
  { title: '驗收與保固', desc: '逐項驗收清單，提供 [N] 年保固', pay: '工程尾款' }
];

const REVIEWS = [
  { text: '[屋主評價內容範例：預算控制、溝通、施工品質的實際感受]', who: '[屋主暱稱]', caseName: '大安區老屋翻新' },
  { text: '[屋主評價內容範例]', who: '[屋主暱稱]', caseName: '文山區透天別墅' },
  { text: '[屋主評價內容範例]', who: '[屋主暱稱]', caseName: '中和新成屋' }
];
