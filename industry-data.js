/* ============================================================
   Symrise 與主要競爭對手（資料截至 2026-12，來源見各項 src）
   數字皆取自公司年報／新聞稿；換算歐元為約略值，只供比較量級。
   ============================================================ */
const SY_SRC = {
  fy25:"https://www.symrise.com/newsroom/article/symrise-delivered-solid-organic-sales-growth-and-strong-profitability-improvement-for-2025/",
  invest:"https://www.symrise.com/investors/a-case-for-investment",
  history:"https://www.symrise.com/our-company/our-history",
  recipe:"https://www.symrise.com/taste-nutrition-health/food-beverage/our-unique-recipe/",
  mutares:"https://www.symrise.com/fileadmin/symrise/News/2026/pdf/260901_Symrise_PR_Mutares.pdf",
  ar25:"https://symrise.com/corporatereport/2025/home/Symrise_GB25_Lagebericht_EN_geschuetzt.pdf",
  tks:"https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20260515/20260514535908.pdf",
  hsg:"https://www2.jpx.co.jp/disc/49580/081220251106589718_tse-acedjpsm-49580-20251107349580-ixbrl.htm",
  hsgReg:"https://the-shashi.com/tse/4958/financials/region/",
  ogw:"https://job.mynavi.jp/28/pc/search/corp53569/outline.html",
  honey:"https://www.thgeyer.com/en/ingredients/shop/products/Honey-Flavour-SY655556",
  giv:"https://www.givaudan.com/files/giv-2025-financial-summary.pdf",
  iff:"https://www.businesswire.com/news/home/20260211087848/en/IFF-Reports-Fourth-Quarter-and-Full-Year-2025-Results",
  dsm:"https://our-company.dsm-firmenich.com/en/our-company/news/press-releases/2026/dsm-firmenich-reports-full-year-2025-results.html",
};

const SY_KPI = [
  {v:"€49.3 億",l:"2025 營收",s:"有機成長 +2.8%，匯率與出售業務拉低 €2.1 億",src:"fy25"},
  {v:"21.9%",l:"調整後 EBITDA 利潤率",s:"比 2024 高 1.2 個百分點",src:"fy25"},
  {v:"11%",l:"全球香精香料市占",s:"前四大合計超過 67%",src:"invest"},
  {v:">100",l:"生產據點",s:"40 多國設廠、超過 11,000 名員工、銷往 150+ 市場",src:"invest"},
];

// 主力香型平台（Food & Beverage），ev：證據強度 strong=官網直接列出，weak=只有經銷商頁面
const SY_PLATFORMS = [
  {zh:"inspiring citrus™",tag:"柑橘",use:"茶飲、檸檬水、冰淇淋、餅乾、醬料，也用於香水與口腔護理",pt:"強調天然、產地可追溯、保存穩定",ev:"strong"},
  {zh:"inspiring vanilla™",tag:"香草",use:"巧克力、開胃酒與各種甜食",pt:"1874 年首次合成香草醛；馬達加斯加自有產地與加工",ev:"strong"},
  {zh:"inspiring onion™",tag:"洋蔥（鹹味）",use:"湯、醬料、調理食品",pt:"洋蔥汁濃縮液為核心，從選種、種植到加工自己掌握",ev:"strong"},
  {zh:"inspiring chicken™ / beef™",tag:"雞肉、牛肉",use:"鹹味調理、肉類替代品",pt:"全球主廚網絡 Chefs United 協助開發地方菜風味",ev:"strong"},
  {zh:"Think mint™",tag:"薄荷",use:"糖果、口香糖、口腔護理",pt:"薄荷醇為市場領先產品之一（1973 年起合成薄荷醇）",ev:"strong"},
  {zh:"code of nature™",tag:"天然香料總平台",use:"全品類",pt:"約 400 種天然基礎原料供應用技師挑選",ev:"strong"},
  {zh:"symlife™",tag:"口感修飾",use:"減糖、蓋苦、碳酸刺激感、穀物味修飾",pt:"搭配 Diana 部門做減糖與營養改良",ev:"strong"},
  {zh:"evocore™",tag:"包埋技術",use:"需耐加工、控制釋放的產品",pt:"保護香氣撐過生產、運輸與保存",ev:"strong"},
  {zh:"Honey Flavour SY655556",tag:"蜂蜜",use:"烘焙、油脂夾心、硬糖 0.10%；冰淇淋 0.08%；甜點與乳品 0.05%",pt:"液態水溶，歐盟標示為「非天然」香料，保存 24 個月",ev:"weak"},
];

const SY_RAW = [
  {zh:"香草",o:"馬達加斯加",d:"2006 年起重整當地香草業務，自稱第一家擁有整合式永續香草供應鏈的公司，並把這套模式複製到其他關鍵原料。"},
  {zh:"柑橘",o:"多產地",d:"從原料挑選、種植到加工都自己管控，副產物也拿來利用。"},
  {zh:"洋蔥",o:"多產地",d:"洋蔥汁濃縮液是天然鹹味的核心原料。"},
  {zh:"天然基礎原料",o:"全球",d:"約 400 種，強調後向整合、可追溯與第三方永續認證。"},
];

const SY_TIMELINE = [
  {y:1874,s:"H&R 創立",t:"Haarmann & Reimer 創立",d:"首次合成香草醛，霍爾茨明登（Holzminden）設第一座工廠，至今仍是總部"},
  {y:1919,s:"Dragoco 創立",t:"Dragoco 創立",d:"同樣位於霍爾茨明登"},
  {y:1954,s:"拜耳收購",t:"拜耳收購 H&R",d:"仍獨立營運"},
  {y:2003,s:"合併成 Symrise",t:"H&R + Dragoco 合併為 Symrise",d:""},
  {y:2006,s:"上市",t:"法蘭克福上市",d:""},
  {y:2014,s:"併 Diana",t:"收購 Diana 集團",d:"跨入寵物食品適口性、食品原料；同年取得益生菌公司 Probi 多數股權"},
  {y:2015,s:"併 Pinova",t:"收購 Pinova",d:"松節油系香料化學品（萜烯）"},
  {y:2020,s:"併 Sensient 部門",t:"收購 Sensient 香精與芳香化學品業務",d:""},
  {y:2022,s:"併寵物食品",t:"收購 Wing Pet Food 等",d:"加碼寵物食品"},
  {y:2025,s:"轉型＋減損",t:"ONE Symrise 轉型",d:"提列萜烯業務 €1.48 億、Swedencare €1.5 億減損"},
  {y:2026,s:"出售萜烯",t:"出售萜烯業務",d:"AmeriTerpenes 賣給 Mutares，預計認列數千萬歐元出售損失"},
];

const SY_SW = {
  s:[
    ["規模與市占","全球市占 11%，屬前四大；前四大合計超過 67%。",["invest"]],
    ["領先利基","嬰兒食品、寵物食品、香水原料、薄荷醇、口腔護理都是市場領先。",["invest"]],
    ["後向整合原料","香草、柑橘、洋蔥自己掌握產地與加工，可追溯性是賣點。",["recipe"]],
    ["獲利改善","2025 調整後 EBITDA 利潤率 21.9%，風味與營養部門 23.8%。",["fy25"]],
    ["客戶結構","約三分之二營收來自地方與區域型客戶，不只靠大品牌。",["invest"]],
  ],
  w:[
    ["芳香化學品被亞洲擠壓","Aroma Molecules 只成長低個位數，公司直接點名亞洲競爭。",["fy25"]],
    ["寵物食品停滯","2025 寵物食品營收持平，受年初漲價影響。",["fy25"]],
    ["化妝品原料下滑","UV 濾劑前一年基期高，2025 低個位數下滑。",["fy25"]],
    ["併購踩雷","萜烯業務減損 €1.48 億後出售並再認列損失；Swedencare 減損 €1.5 億。",["fy25","mutares"]],
    ["匯率與需求","匯率與出售業務讓營收少了 €2.1 億；公司預告 2026 年第一季有機營收低個位數下滑。",["fy25"]],
    ["反壟斷調查","2025 年仍有反壟斷調查相關支出（€300 萬）。",["fy25"]],
  ],
};

const SY_FUTURE = [
  ["ONE Symrise 策略","成長、投資組合、效率三大支柱；砍掉非核心（萜烯、水產飼料）專注核心平台。"],
  ["2026 年展望","有機成長 2–4%，調整後 EBITDA 利潤率 21.5–22.5%，自由現金流率 >14%。"],
  ["2028 年中期目標","有機營收年複合成長 5–7%，EBITDA 利潤率 21–23%，自由現金流率 >14%。"],
  ["傳統香精以外","益生菌、寵物食品、高端營養、化妝品原料約占三分之一業務，是差異化來源。"],
  ["成長亮點","2025 年食品飲料中個位數成長；天然與鹹味香料中個位數成長；香水高個位數成長。"],
];

// 競爭對手（FY2025）。eurBn 為風味相關部門換算歐元約值，只供比較量級
const COMPETITORS = [
  {id:"giv",zh:"Givaudan 奇華頓",hq:"瑞士",tot:"CHF 74.7 億",seg:"Taste & Wellbeing CHF 38.3 億",eurBn:4.1,margin:"EBITDA 23.4%",
    s:"全球最大香精香料公司，風味部門比香水部門大，利潤率最高。",w:"財報摘要未點出明顯弱項；規模最大，是最難正面對抗的對手。",col:"#7A9E87",src:"giv"},
  {id:"dsm",zh:"dsm-firmenich 帝斯曼芬美意",hq:"瑞士／荷蘭",tot:"持續營運 €90.3 億",seg:"Taste, Texture & Health €31.5 億（有機 +4%）",eurBn:3.15,margin:"—",
    s:"風味加上質地、營養原料一起賣，能給客戶整套解決方案。",w:"仍在出售動物營養業務（給 CVC，企業價值約 €22 億），組織重整中。",col:"#A87BA8",src:"dsm"},
  {id:"sym",zh:"Symrise",hq:"德國",tot:"€49.3 億",seg:"Taste, Nutrition & Health €30.3 億（有機 +2.6%）",eurBn:3.03,margin:"EBITDA 21.9%",
    s:"寵物食品、嬰兒食品、薄荷醇等利基領先，原料後向整合。",w:"寵物食品持平、芳香化學品受亞洲擠壓、併購減損。",col:"#D97706",src:"fy25"},
  {id:"iff",zh:"IFF 國際香料香精",hq:"美國",tot:"US$108.9 億（報告 −5%，可比 +2%）",seg:"Taste US$24.8 億（可比 +4%）",eurBn:2.2,margin:"—",
    s:"總營收最大，另有食品原料、生物科技、香水部門。",w:"持續出售非核心事業，報告營收下滑。",col:"#6B9AC4",src:"iff"},
  // 日系前三大（依營收）。日圓以約 ¥165/€ 換算
  {id:"tks",jp:true,zh:"高砂香料 Takasago",hq:"日本（東京）",tot:"¥2,251 億（2026/3 年度，−1.8%）",seg:"香料（Flavor）¥1,226 億；香水 ¥758 億；芳香原料 ¥162 億；精細化學 ¥91 億",eurBn:.74,margin:"營業利益 ¥81 億（−47%）",
    s:"日本最大、全球第一梯隊之後的領頭羊；香料、香水、芳香原料、精細化學（不對稱合成、薄荷醇）一條龍；營收分布：日本 34%、美洲 25%、亞太 22%、歐非中東 19%。",
    w:"獲利大幅下滑：營業利益減少 47%，美洲營收 −11%、精細化學 −8.7%；公司預估 2026 年度營收 ¥2,400 億、營業利益回升到 ¥110 億。",col:"#E5484D",src:"tks"},
  {id:"hsg",jp:true,zh:"長谷川香料 T. Hasegawa",hq:"日本（東京）",tot:"¥735 億（2025/9 年度，+2.6%）",seg:"以食品香料為主（未公開部門拆分，圖中用總營收）",eurBn:.45,margin:"營業利益率 11.6%",
    s:"財務非常穩健（自有資本比率 83.5%）；海外約占一半：美國 20%、中國 17%、其他亞洲 11%；新增中國平湖子公司。",
    w:"賺錢能力變弱：營業利益 −9.1%，利益率從 13.1% 降到 11.6%；日本本業只成長 0.4%。",col:"#F2C14E",src:"hsg"},
  {id:"ogw",jp:true,zh:"小川香料 Ogawa",hq:"日本（東京）",tot:"集團 ¥445 億（2025/12 年度）",seg:"食品飲料香料為主，另有日用品香精與香料原料（圖中用集團營收）",eurBn:.27,margin:"未上市，未公開",
    s:"1893 年創業的老牌；東南亞布局深：印尼、泰國、新加坡、台灣、上海子公司，胡志明市與馬尼拉設辦事處；2026 年新設岡山第二工廠。",
    w:"三家中規模最小、未上市，公開財務資訊少（數字取自官方徵才頁）。",col:"#7CC47F",src:"ogw"},
];

const SY_VN = [
  ["他們重視可追溯原料","Symrise 把香草的整合供應鏈模式推到其他關鍵原料。越南胡椒、肉桂、八角若能提供產地、批次、農藥殘留與永續認證文件，就更容易進入他們的原料採購名單。"],
  ["他們同時是客戶也是對手","大廠會向產地買原料或精油、油樹脂，再做成香精賣給食品廠。對大廠賣原料要拼規格穩定與文件；直接賣食品廠時，則是跟他們的成品香精競爭。"],
  ["天然與鹹味在成長","2025 年 Symrise 的天然與鹹味香料中個位數成長，正好是辛香料油樹脂、精油的主場。"],
  ["寵物食品是大廠重押的領域","Diana 部門做寵物適口性，辛香料萃取物（抗氧化、風味）有切入空間，但 2025 年市場持平，要挑對產品。"],
  ["日系廠就在我們旁邊","小川香料在胡志明市有辦事處、在印尼與泰國有子公司；長谷川有一成營收來自中國以外的亞洲。日系廠重視規格一致與文件，是可以開發的原料客戶，也是當地成品香精的競爭者。"],
  ["避開大宗芳香化學品","芳香化學品連 Symrise 都被亞洲廠商擠壓，越南公司不宜在這裡硬拚價格，應強調天然、產地與獨特性。"],
];
