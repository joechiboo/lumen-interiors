// 範例資料：之後換成真實案例，或改由後端 / JSON 載入
const CASES = [
  { title: '大安區老屋翻新', style: '北歐', size: '32 坪', age: '35 年', budget: '280 萬', period: '4 個月', logs: 18, bg: '#D8CFC1' },
  { title: '文山區透天別墅', style: '現代', size: '58 坪', age: '22 年', budget: '520 萬', period: '6 個月', logs: 26, bg: '#C9C2B6' },
  { title: '中和新成屋', style: '日式', size: '25 坪', age: '新屋', budget: '160 萬', period: '2.5 個月', logs: 11, bg: '#D3D6C8' },
  { title: '信義區小宅', style: '現代', size: '18 坪', age: '12 年', budget: '120 萬', period: '2 個月', logs: 9, bg: '#CBC5BC' },
  { title: '新店電梯大樓', style: '北歐', size: '40 坪', age: '8 年', budget: '310 萬', period: '3.5 個月', logs: 15, bg: '#DCD4C7' },
  { title: '永和三代同堂', style: '日式', size: '45 坪', age: '28 年', budget: '380 萬', period: '5 個月', logs: 21, bg: '#CED2C3' }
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
