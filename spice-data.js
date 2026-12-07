/* =====================================================================
   辛香料與應用資料層（可直接在 GitHub 上編輯）
   - 數值多為「常見約略範圍」或「定性評估」，上線給客戶前請由研發 / 品管確認。
   - 熱力圖分數：0 = 少用、1 = 偶爾、2 = 常用、3 = 主力應用。
   ===================================================================== */

/* ---------- 辛香料圖鑑 ---------- */
const SPICE_DB = [
  {id:"pepper", zh:"黑胡椒", en:"Black Pepper", vn:"Hồ tiêu", latin:"Piper nigrum", part:"果實（白胡椒為去皮種子）", col:"#8A8F98",
   compounds:["胡椒鹼 Piperine（辣感，非揮發）","β-石竹烯","檸檬烯","α/β-蒎烯"],
   profile:"辛辣、木質、柑橘感前調",
   forms:["整粒","碎粒","粉末","精油","油樹脂"],
   specs:[{k:"胡椒鹼",v:"約 4–9%"},{k:"揮發油",v:"約 1–3.5 ml/100g"},{k:"容重等級",v:"500 / 550 / 570 g/L 等"},{k:"水分",v:"約 ≤ 12.5–13%"}],
   origin:"多樂（Đắk Lắk）、多農（Đắk Nông）、嘉萊（Gia Lai）、平福（Bình Phước）、巴地頭頓（Bà Rịa–Vũng Tàu）",
   originSrc:"https://sansangxuatkhau.ppd.gov.vn/FileUpload/Documents/SanPhamTA/PEPPER.pdf",
   note:"越南是全球最大胡椒出口國，產量約占全球一半；2025 年出口約 24.6 萬噸、16.6 億美元，最大市場為美國。出口常以蒸汽殺菌降低沙門氏菌風險。",
   noteSrc:"https://en.vietnamplus.vn/pepper-exports-post-double-digit-growth-in-first-half-of-2026-post338922.vnp"},
  {id:"cassia", zh:"肉桂（越南桂）", en:"Vietnamese Cassia", vn:"Quế", latin:"Cinnamomum cassia / C. loureiroi", part:"樹皮", col:"#A0704F",
   compounds:["肉桂醛 Cinnamaldehyde","香豆素 Coumarin","丁香酚（少量）"],
   profile:"甜辛、溫暖、木質",
   forms:["桂皮捲/桂枝","碎片","粉末","精油","萃取物"],
   specs:[{k:"揮發油",v:"約 1–5%（越南桂偏高）"},{k:"香豆素",v:"需檢測（歐盟成品上限見下方）"},{k:"外觀等級",v:"捲度、長度、厚度"},{k:"水分",v:"約 ≤ 13–14%"}],
   origin:"安沛（Yên Bái）、廣義茶蓬（Trà Bồng）、廣南（Quảng Nam）等北部與中部山區",
   originSrc:"https://en.vietnamplus.vn/tra-bong-district-cinnamon-farmers-happy-with-bumper-crop-post172884.vnp",
   note:"Cassia 香豆素高於錫蘭肉桂。歐盟成品香豆素上限：標示肉桂的傳統/節慶烘焙 50 mg/kg、早餐穀物 20、一般精緻烘焙 15、甜點 5（歐盟 1334/2008 附件 III）。",
   noteSrc:"https://www.legislation.gov.uk/eur/2008/1334/annex/III/data.pdf"},
  {id:"anise", zh:"八角", en:"Star Anise", vn:"Hồi", latin:"Illicium verum", part:"果實", col:"#7B5E7B",
   compounds:["反式茴香腦 trans-Anethole（精油主成分）","莽草酸 Shikimic acid","檸檬烯"],
   profile:"甜、甘草、茴香",
   forms:["整朵","碎粒","粉末","精油","莽草酸萃取"],
   specs:[{k:"揮發油",v:"依等級檢測"},{k:"整朵率",v:"完整八角比例"},{k:"顏色",v:"紅褐、無黴斑"},{k:"水分",v:"約 ≤ 13%"}],
   origin:"諒山（Lạng Sơn）為主，廣寧（Quảng Ninh）、高平（Cao Bằng）、北件（Bắc Kạn）",
   originSrc:"https://www.tridge.com/intelligences/star-anise/VN/season",
   note:"需防混入有毒的日本莽草（Illicium anisatum）：美國 FDA 2003 年因八角茶造成約 40 人神經症狀（含 15 名嬰兒）發出警告。莽草酸是抗流感藥原料。",
   noteSrc:"https://www.nutraingredients.com/Article/2003/09/11/FDA-warning-on-star-anise-teas/"},
  {id:"chili", zh:"辣椒", en:"Chili", vn:"Ớt", latin:"Capsicum spp.", part:"果實", col:"#B5534A",
   compounds:["辣椒素 Capsaicin","二氫辣椒素","辣椒紅素 Capsanthin（色素）"],
   profile:"辣、果香、煙燻（乾製）",
   forms:["乾辣椒","辣椒片","粉末","油樹脂（辣度型／色素型）"],
   specs:[{k:"辣度",v:"SHU（史高維爾單位）"},{k:"色價",v:"ASTA 色價"},{k:"黴菌毒素",v:"黃麴毒素、赭麴毒素"},{k:"摻假",v:"蘇丹紅等工業染料"}],
   origin:"", originSrc:"", note:"辣度與色價是兩個獨立規格：要辣用辣度型，要紅用紅椒色素型油樹脂。"},
  {id:"ginger", zh:"薑", en:"Ginger", vn:"Gừng", latin:"Zingiber officinale", part:"根莖", col:"#C2A24F",
   compounds:["薑辣素 Gingerol","薑烯酚 Shogaol（乾燥/加熱生成，更辣）","薑烯 Zingiberene"],
   profile:"辛辣、溫熱、柑橘",
   forms:["鮮薑","薑片","粉末","精油","油樹脂"],
   specs:[{k:"揮發油",v:"依等級檢測"},{k:"薑辣素",v:"油樹脂常以 % 計價"},{k:"水分",v:"乾品約 ≤ 12%"},{k:"灰分",v:"含酸不溶灰分"}],
   origin:"", originSrc:"", note:"飲料常用萃取物；保健品以薑辣素含量計價。"},
  {id:"turmeric", zh:"薑黃", en:"Turmeric", vn:"Nghệ", latin:"Curcuma longa", part:"根莖", col:"#D4A72C",
   compounds:["薑黃素 Curcumin（色素）","芳薑黃酮 ar-Turmerone"],
   profile:"土質、微苦、溫和",
   forms:["粉末","油樹脂","薑黃素萃取（95%）"],
   specs:[{k:"薑黃素",v:"乾粉約 2–5%"},{k:"重金屬",v:"鉛（曾有鉻酸鉛摻假）"},{k:"色素",v:"做天然黃色色素"},{k:"水分",v:"約 ≤ 10–12%"}],
   origin:"", originSrc:"", note:"保健品常與胡椒鹼搭配提高吸收；同時是天然黃色色素。"},
  {id:"lemongrass", zh:"香茅", en:"Lemongrass", vn:"Sả", latin:"Cymbopogon citratus / flexuosus", part:"莖葉", col:"#8FA35A",
   compounds:["檸檬醛 Citral（精油主成分）","香葉醇 Geraniol","月桂烯"],
   profile:"檸檬、青草、清新",
   forms:["鮮品","乾片","粉末","精油"],
   specs:[{k:"精油檸檬醛",v:"依等級檢測"},{k:"水分",v:"乾品"},{k:"外觀",v:"色澤、無黴"},{k:"用途",v:"食品／驅蚊／日化"}],
   origin:"", originSrc:"", note:"同一種精油可賣食品、驅蚊與清潔用品三個市場。"},
  {id:"clove", zh:"丁香", en:"Clove", vn:"Đinh hương", latin:"Syzygium aromaticum", part:"花蕾", col:"#7A5240",
   compounds:["丁香酚 Eugenol（精油主成分）","β-石竹烯","乙酸丁香酚酯"],
   profile:"強烈辛香、藥感、微甜",
   forms:["整粒","粉末","精油"],
   specs:[{k:"揮發油",v:"含量高，依等級檢測"},{k:"丁香酚",v:"精油中占多數"},{k:"外觀",v:"花頭完整率"},{k:"水分",v:"約 ≤ 12%"}],
   origin:"", originSrc:"", note:"丁香酚兼具抗菌，用於口腔護理與天然防腐。"},
  {id:"nutmeg", zh:"肉豆蔻", en:"Nutmeg", vn:"Nhục đậu khấu", latin:"Myristica fragrans", part:"種子（假種皮為肉豆蔻皮）", col:"#9C7A5B",
   compounds:["肉豆蔻醚 Myristicin","檜烯 Sabinene","欖香素 Elemicin"],
   profile:"溫暖、甜辛、木質",
   forms:["整粒","粉末","精油","油樹脂"],
   specs:[{k:"揮發油",v:"依等級檢測"},{k:"黴菌毒素",v:"黃麴毒素風險高"},{k:"外觀",v:"無蟲蛀"},{k:"水分",v:"約 ≤ 10%"}],
   origin:"", originSrc:"", note:"肉品（香腸、火腿）經典香料；大量食用有毒性，用量需控制。"},
  {id:"tsaoko", zh:"草果", en:"Black Cardamom (Tsao-ko)", vn:"Thảo quả", latin:"Amomum tsao-ko", part:"果實", col:"#5E6B52",
   compounds:["1,8-桉葉素","香葉醛","反-2-十一烯醛"],
   profile:"煙燻、涼感、樟腦",
   forms:["整粒","粉末","精油"],
   specs:[{k:"揮發油",v:"依等級檢測"},{k:"外觀",v:"果實飽滿、完整"},{k:"水分",v:"乾品"},{k:"用途",v:"滷味、河粉湯底"}],
   origin:"", originSrc:"", note:"越南河粉湯底與中式滷包的關鍵香料。"},
];

/* ---------- 越南採收月曆（只放已查證來源的品項） ---------- */
// m: 1–12 月；main = 主要採收、minor = 次要採收
const HARVEST = [
  {id:"pepper", zh:"黑胡椒", main:[2,3,4], minor:[1,5], src:"https://vietnamagriculture.nongnghiep.vn/pepper-prices-surge-farmers-eagerly-begin-the-harvest-season-d421798.html",
   note:"嘉萊 2025 年 2 月開始採收；2–4 月為業界常說的高峰（待確認）"},
  {id:"cassia", zh:"肉桂", main:[3,4,9,10,11], minor:[], src:"https://www.tridge.com/insights/JOL-739A6F76",
   note:"兩批：3–4 月與 9–11 月，此時樹皮最好剝、精油最高"},
  {id:"anise", zh:"八角", main:[1,8], minor:[], src:"https://vietnamnet.vn/en/lang-son-province-kingdom-of-star-anise-in-vietnam-777478.html",
   note:"諒山一年兩季：8 月一季、1 月一季"},
];

/* ---------- 食品類別應用 ---------- */
// dose：常見「香精／香辛料製品」添加量（占成品 %），約略值；kind:"seasoning" 表示撒粉調味料用量
const FOOD_APPS = [
  {id:"seasoning", zh:"調味料與醬料", icon:"🍜", ex:"泡麵調味包、雞粉、火鍋湯底、沙茶、魚露、河粉湯底", spices:["pepper","anise","cassia","clove","chili","ginger","lemongrass","tsaoko","turmeric"], forms:"粉末、油樹脂、調味油、反應香精", dose:null, focus:"油樹脂比粉末顏色與強度穩定、微生物較低；複合調味料常含芹菜、芥末，屬歐盟需標示的過敏原"},
  {id:"snack", zh:"零食", icon:"🥔", ex:"洋芋片、米果、堅果、海苔", spices:["chili","pepper"], forms:"粉末撒粉", dose:{lo:6,typ:8,hi:10,kind:"seasoning"}, focus:"附著力、吸濕結塊、油炸後添加"},
  {id:"meat", zh:"肉品與水產加工", icon:"🌭", ex:"香腸、火腿、越式肉團、魚丸、蟹肉棒", spices:["pepper","nutmeg","clove","chili","ginger"], forms:"粉末、油樹脂、注射液用水溶型", dose:{lo:.2,typ:.5,hi:1}, focus:"迷迭香萃取兼抗氧化；微生物要低"},
  {id:"ready", zh:"即食與冷凍調理", icon:"🍱", ex:"便當、冷凍水餃、調理包", spices:["pepper","ginger","anise","chili","turmeric"], forms:"粉末、調味油", dose:null, focus:"蒸煮殺菌後香氣流失、凍藏氧化"},
  {id:"bev", zh:"飲料", icon:"🧋", ex:"手搖飲、即飲茶、能量飲、機能飲、咖啡", spices:["ginger","cassia","lemongrass"], forms:"水溶性、乳化香精", dose:{lo:.05,typ:.1,hi:.2}, focus:"澄清度、pH、光照降解"},
  {id:"alcohol", zh:"酒類", icon:"🍸", ex:"調酒、氣泡酒、精釀啤酒、利口酒", spices:["anise","cassia","ginger"], forms:"水溶性、浸漬萃取", dose:null, focus:"酒精濃度影響溶解度與香氣"},
  {id:"dairy", zh:"乳製品", icon:"🥛", ex:"優格、調味乳、冰淇淋、起司", spices:["cassia"], forms:"水溶性、乳化", dose:{lo:.05,typ:.1,hi:.2}, focus:"脂肪會吸附親脂香氣"},
  {id:"bakery", zh:"烘焙", icon:"🥐", ex:"麵包、餅乾、蛋糕、月餅", spices:["cassia","nutmeg","clove","ginger"], forms:"耐熱粉末、膠囊化", dose:{lo:.1,typ:.25,hi:.5}, focus:"180°C 以上烘烤損失大"},
  {id:"candy", zh:"糖果與口香糖", icon:"🍬", ex:"硬糖、軟糖、口香糖、巧克力", spices:["cassia","ginger"], forms:"油溶性、三乙酸甘油酯基底", dose:{lo:.1,typ:.2,hi:.5}, focus:"熬糖高溫；口香糖需長效釋放"},
  {id:"plant", zh:"植物基食品", icon:"🌱", ex:"植物肉、燕麥奶、豆奶", spices:["pepper","nutmeg"], forms:"粉末、液體", dose:null, focus:"遮蔽豆腥味與穀物味"},
  {id:"nutra", zh:"保健與運動營養", icon:"💊", ex:"蛋白粉、膠原蛋白、發泡錠、軟糖", spices:["ginger","turmeric","cassia"], forms:"粉末", dose:null, focus:"遮蔽苦味、魚腥味、維生素異味"},
  {id:"infant", zh:"嬰幼兒與醫療營養", icon:"🍼", ex:"嬰兒副食品、管灌配方", spices:[], forms:"粉末（極少量）", dose:null, focus:"法規最嚴，多數國家限制添加"},
];

/* ---------- 跨產業機會 ---------- */
const INDUSTRIES = [
  {id:"feed", zh:"畜禽飼料（植物性添加劑）", icon:"🐖", level:"低", use:"取代抗生素促生長、改善採食與腸道健康", mats:"肉桂醛、百里酚、香芹酚、辣椒素、大蒜素", note:"越南畜牧與飼料業規模大，可直接用精油與油樹脂", spices:["cassia","chili","clove"]},
  {id:"aqua", zh:"水產飼料", icon:"🦐", level:"低", use:"誘食劑，讓蝦、魚吃得更快", mats:"大蒜、魚蝦水解物風味、胺基酸類誘食劑", note:"越南蝦與巴沙魚養殖是重要產業；以大蒜與水解物為主，辛香料用量少", spices:[]},
  {id:"pet", zh:"寵物食品", icon:"🐈", level:"中", use:"適口性增強劑、遮蔽異味、主人聞得到的香氣", mats:"肝臟水解物、肉味反應香精、迷迭香萃取（抗氧化）", note:"要注意對貓狗有害的品項（如洋蔥、大蒜）", spices:["turmeric"]},
  {id:"color", zh:"天然色素", icon:"🎨", level:"低", use:"用香辛料萃取物取代人工色素", mats:"紅椒油樹脂、薑黃素", note:"「清潔標示」趨勢帶動需求", spices:["chili","turmeric"]},
  {id:"preserve", zh:"天然防腐與抗氧化", icon:"🛡️", level:"中", use:"延長油脂與肉品保存期", mats:"迷迭香萃取、丁香酚、肉桂醛", note:"可用「天然來源」作為標示訴求", spices:["clove","cassia"]},
  {id:"pharma", zh:"醫藥", icon:"⚕️", level:"高", use:"兒童糖漿與咀嚼錠遮味、喉糖、貼布", mats:"薄荷醇、果香香精、辣椒素貼布、八角提取莽草酸", note:"需藥用規格與 GMP 文件", spices:["anise","chili","clove"]},
  {id:"nutraIng", zh:"保健食品原料", icon:"🧴", level:"中", use:"提高吸收率、機能成分", mats:"胡椒鹼（常與薑黃素搭配）、薑辣素、肉桂萃取", note:"以活性成分 % 計價，附加價值高", spices:["pepper","turmeric","ginger","cassia"]},
  {id:"oral", zh:"口腔護理", icon:"🪥", level:"中", use:"牙膏、漱口水、口氣清新劑", mats:"薄荷、留蘭香、丁香酚、肉桂、冷感劑", note:"雖不吞食仍依口腔產品法規管理", spices:["clove","cassia","anise"]},
  {id:"cosme", zh:"化妝品與個人護理", icon:"💄", level:"中", use:"護唇膏用食用香精、香氛、草本訴求", mats:"香草、薄荷、薑黃與薑萃取、香茅", note:"需化妝品法規（如過敏原標示）", spices:["turmeric","ginger","lemongrass"]},
  {id:"tobacco", zh:"菸草、加熱菸、電子菸、尼古丁袋", icon:"🚬", level:"高", use:"調味與遮蔽刺激感", mats:"薄荷醇、香草、水果與甜味香精", note:"各國管制嚴格，部分國家禁止調味；雙乙醯被英國主管機關（MHRA）指引列為電子菸液不應使用", spices:["clove"]},
  {id:"incense", zh:"薰香、線香、蠟燭", icon:"🕯️", level:"低", use:"宗教用線香、香氛", mats:"肉桂、八角、沉香、香茅", note:"可用次級品或下腳料，提高原料利用率", spices:["cassia","anise","lemongrass"]},
  {id:"agri", zh:"農業與居家驅蟲", icon:"🦟", level:"中", use:"天然驅蚊、生物農藥、穀倉防蟲", mats:"香茅油、丁香油、肉桂油", note:"多數國家需登記為農藥或環境用藥", spices:["lemongrass","clove","cassia"]},
  {id:"bait", zh:"釣餌", icon:"🎣", level:"低", use:"魚餌誘食", mats:"大蒜、八角、茴香、水果香精", note:"量小但門檻低", spices:["anise"]},
];

/* ---------- 熱力圖：產業／食品 × 辛香料（定性 0–3） ---------- */
const HEAT_COLS = ["pepper","cassia","anise","chili","ginger","turmeric","lemongrass","clove","nutmeg","tsaoko"];
const HEAT = {
  // 食品
  seasoning:{pepper:3,cassia:2,anise:3,chili:3,ginger:2,turmeric:2,lemongrass:2,clove:2,nutmeg:1,tsaoko:2},
  snack:    {pepper:2,cassia:0,anise:0,chili:3,ginger:1,turmeric:1,lemongrass:1,clove:0,nutmeg:0,tsaoko:0},
  meat:     {pepper:3,cassia:1,anise:1,chili:2,ginger:2,turmeric:1,lemongrass:1,clove:2,nutmeg:3,tsaoko:1},
  ready:    {pepper:3,cassia:1,anise:2,chili:2,ginger:2,turmeric:2,lemongrass:1,clove:1,nutmeg:1,tsaoko:1},
  bev:      {pepper:0,cassia:2,anise:1,chili:0,ginger:3,turmeric:1,lemongrass:2,clove:1,nutmeg:0,tsaoko:0},
  alcohol:  {pepper:0,cassia:2,anise:2,chili:1,ginger:2,turmeric:0,lemongrass:1,clove:1,nutmeg:1,tsaoko:0},
  dairy:    {pepper:0,cassia:2,anise:0,chili:0,ginger:1,turmeric:1,lemongrass:0,clove:0,nutmeg:1,tsaoko:0},
  bakery:   {pepper:0,cassia:3,anise:1,chili:0,ginger:2,turmeric:0,lemongrass:0,clove:2,nutmeg:2,tsaoko:0},
  candy:    {pepper:0,cassia:2,anise:1,chili:0,ginger:2,turmeric:0,lemongrass:0,clove:1,nutmeg:0,tsaoko:0},
  plant:    {pepper:2,cassia:0,anise:0,chili:1,ginger:1,turmeric:1,lemongrass:0,clove:0,nutmeg:2,tsaoko:0},
  nutra:    {pepper:1,cassia:2,anise:0,chili:1,ginger:2,turmeric:3,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
  // 產業
  feed:     {pepper:1,cassia:3,anise:1,chili:2,ginger:1,turmeric:1,lemongrass:1,clove:2,nutmeg:0,tsaoko:0},
  aqua:     {pepper:0,cassia:1,anise:1,chili:0,ginger:1,turmeric:1,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
  pet:      {pepper:0,cassia:0,anise:0,chili:0,ginger:1,turmeric:2,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
  color:    {pepper:0,cassia:0,anise:0,chili:3,ginger:0,turmeric:3,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
  preserve: {pepper:0,cassia:2,anise:0,chili:0,ginger:0,turmeric:1,lemongrass:1,clove:3,nutmeg:0,tsaoko:0},
  pharma:   {pepper:1,cassia:1,anise:3,chili:2,ginger:1,turmeric:1,lemongrass:0,clove:2,nutmeg:0,tsaoko:0},
  nutraIng: {pepper:3,cassia:2,anise:0,chili:1,ginger:2,turmeric:3,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
  oral:     {pepper:0,cassia:2,anise:2,chili:0,ginger:0,turmeric:0,lemongrass:0,clove:3,nutmeg:0,tsaoko:0},
  cosme:    {pepper:0,cassia:1,anise:0,chili:0,ginger:2,turmeric:2,lemongrass:2,clove:1,nutmeg:0,tsaoko:0},
  tobacco:  {pepper:0,cassia:1,anise:1,chili:0,ginger:0,turmeric:0,lemongrass:0,clove:2,nutmeg:0,tsaoko:0},
  incense:  {pepper:0,cassia:3,anise:2,chili:0,ginger:0,turmeric:0,lemongrass:2,clove:1,nutmeg:0,tsaoko:1},
  agri:     {pepper:0,cassia:2,anise:0,chili:1,ginger:0,turmeric:0,lemongrass:3,clove:2,nutmeg:0,tsaoko:0},
  bait:     {pepper:0,cassia:0,anise:2,chili:0,ginger:0,turmeric:0,lemongrass:0,clove:0,nutmeg:0,tsaoko:0},
};

/* ---------- 原料流向（桑基圖）：原料 → 型態 → 產業，權重為定性 1–3 ---------- */
const FLOW_NODES = {
  src:[{id:"pepper",zh:"黑胡椒"},{id:"cassia",zh:"肉桂"},{id:"anise",zh:"八角"},{id:"chili",zh:"辣椒"},{id:"turmeric",zh:"薑黃"},{id:"lemongrass",zh:"香茅"}],
  form:[{id:"whole",zh:"整粒／碎粒"},{id:"powder",zh:"粉末"},{id:"oil",zh:"精油"},{id:"oleo",zh:"油樹脂"},{id:"extract",zh:"萃取物／單離成分"}],
  ind:[{id:"food",zh:"調味與加工食品"},{id:"bevb",zh:"飲料與烘焙糖果"},{id:"feedI",zh:"飼料與水產"},{id:"health",zh:"醫藥與保健"},{id:"care",zh:"口腔與化妝品"},{id:"colorI",zh:"色素與防腐"},{id:"home",zh:"薰香與驅蟲"}],
};
const FLOW_LINKS = [
  ["pepper","whole",3],["pepper","powder",3],["pepper","oleo",2],["pepper","extract",1],["pepper","oil",1],
  ["cassia","whole",3],["cassia","powder",2],["cassia","oil",2],
  ["anise","whole",3],["anise","powder",1],["anise","oil",2],["anise","extract",1],
  ["chili","whole",2],["chili","powder",3],["chili","oleo",3],
  ["turmeric","powder",3],["turmeric","oleo",1],["turmeric","extract",2],
  ["lemongrass","whole",1],["lemongrass","oil",3],
  ["whole","food",3],["whole","home",2],["whole","bevb",1],
  ["powder","food",3],["powder","bevb",2],["powder","feedI",2],["powder","colorI",1],
  ["oil","bevb",2],["oil","care",3],["oil","feedI",2],["oil","home",2],["oil","health",1],
  ["oleo","food",3],["oleo","colorI",2],["oleo","health",1],
  ["extract","health",3],["extract","colorI",2],["extract","feedI",1],
];

/* ---------- 製程溫度與時間地圖 ---------- */
// t：°C；s：秒（對數軸）
const PROCESSES = [
  {id:"past",  zh:"巴氏殺菌",   tLo:72, tHi:85,  sLo:15,   sHi:1800, col:"#6B7FA3", form:"水溶性／乳化香精即可"},
  {id:"hot",   zh:"熱充填",     tLo:85, tHi:95,  sLo:30,   sHi:300,  col:"#7A9E87", form:"水溶性香精，避免高揮發酯類過多"},
  {id:"uht",   zh:"UHT 超高溫", tLo:135,tHi:150, sLo:2,    sHi:8,    col:"#A87BA8", form:"耐熱型或補香"},
  {id:"retort",zh:"殺菌釜（罐頭／調理包）",tLo:115,tHi:125,sLo:900,sHi:3600,col:"#C4A882",form:"耐熱型、油樹脂、反應香精"},
  {id:"extr",  zh:"擠壓膨發",   tLo:120,tHi:180, sLo:20,   sHi:120,  col:"#8AA8A8", form:"後段撒粉為主；膠囊化粉末"},
  {id:"fry",   zh:"油炸",       tLo:160,tHi:190, sLo:60,   sHi:600,  col:"#B5534A", form:"炸後撒粉；油溶性油樹脂入油"},
  {id:"bake",  zh:"烘焙",       tLo:160,tHi:230, sLo:600,  sHi:3600, col:"#A89B7A", form:"耐熱粉末、膠囊化、油樹脂"},
];

/* ---------- 食品安全風險（定性 1 低 – 3 高） ---------- */
const RISK_DIMS = [
  {id:"micro",zh:"微生物"},{id:"myco",zh:"黴菌毒素"},{id:"pest",zh:"農藥殘留"},
  {id:"eto",zh:"環氧乙烷"},{id:"adult",zh:"摻假"},{id:"metal",zh:"重金屬"},
];
const RISK = {
  pepper:    {micro:3,myco:2,pest:2,eto:2,adult:2,metal:1, note:"美國 FDA 檢出進口香料批次約 6.6% 帶沙門氏菌（不分品項），胡椒是主要受檢香料之一；曾有木瓜籽摻假。", src:"https://www.fda.gov/food/cfsan-risk-safety-assessments/questions-answers-improving-safety-spices"},
  cassia:    {micro:2,myco:1,pest:1,eto:2,adult:2,metal:1, note:"雷達之外最重要的是香豆素：出口歐盟要以成品上限回推用量。另注意二氧化硫與以其他樹皮混充。", src:"https://www.legislation.gov.uk/eur/2008/1334/annex/III/data.pdf"},
  anise:     {micro:1,myco:2,pest:1,eto:1,adult:3,metal:1, note:"混入日本莽草會造成神經毒性，需做鑑別（FDA 2003 年警告）。", src:"https://www.nutraingredients.com/Article/2003/09/11/FDA-warning-on-star-anise-teas/"},
  chili:     {micro:2,myco:3,pest:3,eto:2,adult:3,metal:1, note:"黃麴毒素、赭麴毒素與蘇丹紅等染料是重點檢驗項目。"},
  ginger:    {micro:2,myco:2,pest:2,eto:1,adult:1,metal:1, note:"乾薑粉需注意黴菌毒素與農藥。"},
  turmeric:  {micro:2,myco:2,pest:1,eto:1,adult:3,metal:3, note:"孟加拉曾有以鉻酸鉛（工業黃色顏料）增色，Stanford 研究追溯到民眾血鉛偏高；需檢測鉛。", src:"https://news.stanford.edu/stories/2019/09/lead-found-turmeric"},
  lemongrass:{micro:1,myco:1,pest:2,eto:1,adult:1,metal:1, note:"鮮品重點在農藥；精油重點在檸檬醛含量。"},
  clove:     {micro:1,myco:1,pest:1,eto:1,adult:2,metal:1, note:"曾有以已萃油的丁香混充。"},
  nutmeg:    {micro:2,myco:3,pest:1,eto:1,adult:1,metal:1, note:"黃麴毒素是最主要的退貨原因。"},
  tsaoko:    {micro:1,myco:2,pest:1,eto:1,adult:1,metal:1, note:"注意乾燥與儲存條件，避免發黴。"},
};

/* ---------- 名詞白話 ---------- */
const GLOSSARY = [
  {k:"OTV 氣味閾值",v:"人鼻子能聞到的最低濃度。數字越小，代表一點點就聞得到。"},
  {k:"Log P",v:"分子「喜歡油還是喜歡水」。大於 2 偏油，放進清澈飲料容易混濁或浮油。"},
  {k:"VP 蒸氣壓",v:"分子多容易飛出來。越高越香得快，但也越容易在加熱時跑掉。"},
  {k:"ppm",v:"百萬分之一。1 ppm = 每公斤成品 1 毫克。"},
  {k:"FEMA GRAS",v:"美國香料業協會評估「一般認為安全」的香料清單，附各食品類別的參考用量；不是法定上限。"},
  {k:"精油",v:"用蒸餾取出的揮發性香氣部分，香但不含辣味成分。"},
  {k:"油樹脂 Oleoresin",v:"用溶劑萃取，同時含香氣與辣味、色素，強度是粉末的數倍到數十倍，品質穩定、微生物低。"},
  {k:"噴霧乾燥／微膠囊",v:"把液體香精包進澱粉或膠的外殼變成粉末，耐熱、耐氧化、方便乾粉產品使用。"},
  {k:"乳化香精",v:"把油溶性香氣做成能分散在水中的乳液，常用於果汁、汽水，帶有混濁感。"},
  {k:"ASTA 色價",v:"美國香料貿易協會的顏色單位，數字越高越紅。常用於紅椒與辣椒。"},
  {k:"SHU 辣度",v:"史高維爾辣度單位，數字越高越辣。"},
  {k:"揮發油含量",v:"每 100 克香料可蒸出的精油毫升數，代表香氣強度，是胡椒、肉桂、八角常見的計價指標。"},
  {k:"Cost-in-use 使用成本",v:"每公斤成品多花多少錢 = 香料單價 × 添加量。客戶真正比較的是這個，不是每公斤香料單價。"},
  {k:"梅納反應",v:"糖與胺基酸加熱產生烤香、肉香的反應，也是「反應香精」的原理。"},
  {k:"席夫鹼反應",v:"醛類香料與蛋白質結合，造成香氣消失與變色。"},
  {k:"活度係數",v:"香氣分子在溶劑中「想不想逃出來」。大於 1 容易逸出，小於 1 被溶劑留住。"},
  {k:"適口性增強劑",v:"寵物食品噴在外層，讓貓狗更愛吃的風味料。"},
  {k:"環氧乙烷 EtO",v:"一種燻蒸殺菌劑。歐盟不允許作植物保護用途；2020 年印度芝麻因殘留在歐洲大量召回。香辛料出口歐盟前建議檢測，並改用蒸汽殺菌。"},
];

/* ---------- 型態選擇決策 ---------- */
const TREE_Q = [
  {id:"matrix", q:"產品主要是哪一種基質？", opts:[
    {v:"water",l:"水相（飲料、醬汁）"},{v:"oil",l:"油相（調味油、巧克力、油炸）"},
    {v:"dry",l:"乾粉／麵團（撒粉、烘焙、沖泡粉）"},{v:"meat",l:"肉品（醃漬、注射、絞肉）"}]},
  {id:"clear", q:"成品需要清澈透明嗎？", opts:[{v:"yes",l:"要透明"},{v:"no",l:"可以混濁或不透明"}], when:a=>a.matrix==="water"},
  {id:"heat", q:"製程最高溫度？", opts:[{v:"low",l:"100°C 以下或不加熱"},{v:"mid",l:"100–150°C 短時間"},{v:"high",l:"150°C 以上或長時間（烘焙、殺菌釜）"}]},
  {id:"label", q:"標示上需要「天然」或「清潔標示」嗎？", opts:[{v:"yes",l:"需要"},{v:"no",l:"不限"}]},
];
function treeAdvice(a){
  const r={form:"",why:[],avoid:""};
  if(a.matrix==="water"){
    if(a.clear==="yes"){r.form="水溶性香精（PG／乙醇基底）或水溶性萃取物";r.why.push("透明飲料不能有油滴");r.avoid="避免精油與油樹脂直接加入，會浮油白濁";}
    else{r.form="乳化香精";r.why.push("可分散油溶性香氣，帶自然混濁感");r.avoid="乳化穩定性需做離心與經時測試";}
  } else if(a.matrix==="oil"){r.form="油溶性香精、精油或油樹脂";r.why.push("香氣溶在油中最穩定");r.avoid="水溶性香精在油中會分層";}
  else if(a.matrix==="dry"){r.form="粉末香料、噴霧乾燥香精或微膠囊";r.why.push("乾燥系統需要粉末，混合均勻");r.avoid="液體香精直接加入易結塊、分布不均";}
  else if(a.matrix==="meat"){r.form="油樹脂撒在鹽或糖上（Plated）或水溶性香辛料萃取";r.why.push("顏色與強度穩定、微生物比生粉低，適合注射與醃漬");r.avoid="生粉微生物高，可能縮短保存期";}
  if(a.heat==="high"){r.form+="；選耐熱型或膠囊化";r.why.push("高溫長時間會讓前調香氣大量流失");}
  else if(a.heat==="mid"){r.why.push("短時間高溫可在配方中略增加用量補償");}
  if(a.label==="yes"){r.why.push("選天然香料或天然萃取物；溶劑與載體也要符合天然標示規定");}
  return r;
}

/* ---------- 果汁：糖酸比（°Brix / 酸度） ---------- */
// FAO《Fruit and vegetable processing》表列果汁飲料常用糖酸比；柳橙另附 Tetra Pak Orange Book 與 USDA Grade A
const JUICE_RATIO = [
  {id:"orange",zh:"柳橙（果汁飲料）",lo:10,hi:14,ideal:12,src:"FAO"},
  {id:"orangeTP",zh:"柳橙汁（美國 A 級）",lo:12.5,hi:20.5,ideal:15,src:"TP"},
  {id:"apple",zh:"蘋果",lo:10,hi:18,ideal:15,src:"FAO"},
  {id:"pineapple",zh:"鳳梨",lo:10,hi:16,ideal:16,src:"FAO"},
  {id:"passion",zh:"百香果（加糖稀釋）",lo:8,hi:15,ideal:null,src:"FAO"},
  {id:"guava",zh:"芭樂",lo:5,hi:12,ideal:null,src:"FAO"},
  {id:"mango",zh:"芒果（常需加酸）",lo:30,hi:50,ideal:null,src:"FAO"},
];
const JUICE_SRC = {
  FAO:"https://www.fao.org/3/Y2515E/y2515e10.htm",
  TP:"https://orangebook.tetrapak.com/chapter/orange-juice-quality-and-categories",
};

/* ---------- 殺菌後香氣保留（示意值） ---------- */
// ret：殺菌當下保留 %；k：25°C、pH 4 時每月衰減速率（一階）；acid：是否對酸特別敏感（pH 越低衰減越快）
const STERIL = [
  {id:"past",zh:"巴氏殺菌",cond:"72–85°C，15 秒–30 分"},
  {id:"hot", zh:"熱充填",  cond:"85–95°C，30 秒–5 分＋冷卻"},
  {id:"uht", zh:"UHT",     cond:"135–150°C，2–8 秒"},
  {id:"retort",zh:"殺菌釜",cond:"115–125°C，15–60 分"},
];
const AROMA_GROUPS = [
  {id:"ester", zh:"酯類（果香前調）",   ex:"丁酸乙酯、乙酸異戊酯", col:"#7A9E87", ret:{past:85,hot:72,uht:70,retort:25}, k:.045, acid:true,  note:"最易揮發也最易水解，酸性下會產生丁酸等異味"},
  {id:"green", zh:"青香醇醛",           ex:"順-3-己烯醇",         col:"#5A8A8A", ret:{past:80,hot:68,uht:65,retort:20}, k:.02,  acid:false, note:"「現榨感」來源，加熱後最先消失"},
  {id:"citral",zh:"檸檬醛（柑橘）",     ex:"檸檬醛",              col:"#C4C470", ret:{past:90,hot:80,uht:78,retort:40}, k:.08,  acid:true,  warn:true, note:"酸性下會環化降解，產生藥味、老化味。⚠ 實際流失可能比此模型快很多（酸性飲料常數週即明顯劣化），請以保存試驗校正"},
  {id:"terp",  zh:"萜烯（柑橘皮油）",   ex:"檸檬烯",              col:"#D9A53F", ret:{past:88,hot:80,uht:80,retort:45}, k:.03,  acid:false, note:"易氧化，也會被 PET 瓶與瓶蓋吸附（風味吸附）"},
  {id:"terpol",zh:"萜醇（花香）",       ex:"芳樟醇、香葉醇",      col:"#6B7FA3", ret:{past:90,hot:84,uht:82,retort:50}, k:.02,  acid:true,  note:"酸性下會轉成其他萜醇，花香變調"},
  {id:"lact",  zh:"內酯（桃、椰）",     ex:"γ-壬內酯",            col:"#8AA8A8", ret:{past:95,hot:92,uht:90,retort:75}, k:.01,  acid:false, note:"耐熱，適合當殺菌後仍要保留的骨架"},
  {id:"furan", zh:"呋喃酮／香草醛（甜感）",ex:"草莓呋喃酮、香草醛",col:"#A87BA8", ret:{past:97,hot:95,uht:93,retort:80}, k:.006, acid:false, note:"最耐熱；但長期保存可能褐變"},
];

/* ---------- 法規與資料來源 ---------- */
const REG_SOURCES = [
  {t:"歐盟 1334/2008 附件 III",url:"https://www.legislation.gov.uk/eur/2008/1334/annex/III/data.pdf",d:"香料法規；含香豆素等物質在各類食品的上限"},
  {t:"英國 MHRA 電子菸成分指引",url:"https://www.gov.uk/government/publications/chapter-6-ingredient-guidance-northern-ireland/advice-on-ingredients-in-nicotine-containing-liquids-in-electronic-cigarettes-and-refill-containers",d:"列出雙乙醯、2,3-戊二酮等不應用於電子菸液的成分（指引，非法條）"},
  {t:"美國 FDA 香料安全問答",url:"https://www.fda.gov/food/cfsan-risk-safety-assessments/questions-answers-improving-safety-spices",d:"進口香料批次沙門氏菌約 6.6%"},
  {t:"Food Safety News：芝麻環氧乙烷召回",url:"https://www.foodsafetynews.com/2020/09/multi-country-recalls-due-to-ethylene-oxide-in-sesame-seeds/",d:"2020 年歐洲因印度芝麻環氧乙烷殘留大規模召回"},
  {t:"FAO 果蔬加工手冊",url:"https://www.fao.org/3/Y2515E/y2515e10.htm",d:"果汁飲料常用糖酸比"},
  {t:"Tetra Pak Orange Book",url:"https://orangebook.tetrapak.com/chapter/orange-juice-quality-and-categories",d:"柳橙汁糖酸比偏好與美國 A 級範圍"},
  {t:"台灣《食品添加物使用範圍及限量暨規格標準》",url:"",d:"台灣香料與添加物的使用範圍，請至衛福部食藥署查最新版"},
  {t:"越南衛生部 Circular 24/2019/TT-BYT",url:"",d:"越南食品添加物管理規定，請查最新修訂"},
];
