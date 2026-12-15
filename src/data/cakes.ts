import { CakeProduct } from '../types';

export const HERO_CAKE_IMAGE = '/src/assets/images/hero_cream_cake_1796722466421.jpg';

export const CAKE_PRODUCTS: CakeProduct[] = [
  {
    id: 'blush-strawberry-chantilly',
    name: '初戀粉櫻草莓鮮奶油蛋糕',
    englishName: 'Blush Strawberry Chantilly',
    category: 'fruit',
    categoryLabel: '鮮果鮮奶油',
    image: '/src/assets/images/cake_strawberry_cream_1796722464980.jpg',
    featuredTag: '人氣首選',
    shortDescription: '粉嫩柔霧覆盆子生乳奶霜，包裹雙層大湖新鮮草莓與香草海綿。',
    fullDescription:
      '嚴選北海道十勝四葉鮮奶油融入天然覆盆子果泥，調和出如晨曦櫻花般的淡雅淺粉色。內餡夾入每日清晨產地直送的大湖甜草莓與滑順香草卡士達，口感輕盈不甜膩，如同初戀般溫柔心動。',
    flavorNotes: ['天然覆盆子粉奶霜', '雙層新鮮大湖草莓', '低糖蜂蜜香草戚風'],
    ingredients: '北海道十勝生乳鮮奶油、日本紫羅蘭低筋麵粉、放牧雞蛋、大湖草莓、法國發酵奶油',
    sizes: [
      { label: '4 吋', servings: '2–3 人享用', price: 980 },
      { label: '6 吋', servings: '4–6 人享用', price: 1480 },
      { label: '8 吋', servings: '8–10 人享用', price: 1980 },
    ],
  },
  {
    id: 'earl-grey-fig-honey',
    name: '伯爵紅茶無花果蜜語蛋糕',
    englishName: 'Earl Grey & Fresh Fig',
    category: 'tea',
    categoryLabel: '茶香大人味',
    image: '/src/assets/images/cake_earl_grey_fig_1796722465506.jpg',
    featuredTag: '主廚推薦',
    shortDescription: '現磨唐寧伯爵茶葉奶霜，搭配新鮮紫皮無花果與台灣龍眼蜜淋醬。',
    fullDescription:
      '將佛手柑香氣濃郁的伯爵茶葉細細研磨，低溫冷萃進鮮奶油與戚風蛋糕體中，呈現溫潤優雅的奶茶米色。頂層點綴清甜多汁的新鮮無花果與微香百里香，淋上琥珀色天然花蜜，散發靜謐午後的優雅氣息。',
    flavorNotes: ['佛手柑伯爵茶香', '新鮮紫無花果切片', '琥珀龍眼花蜜'],
    ingredients: '唐寧皇家伯爵茶葉、十勝鮮奶油、新鮮無花果、台灣龍眼花蜜、有機放牧蛋',
    sizes: [
      { label: '4 吋', servings: '2–3 人享用', price: 1050 },
      { label: '6 吋', servings: '4–6 人享用', price: 1580 },
      { label: '8 吋', servings: '8–10 人享用', price: 2120 },
    ],
  },
  {
    id: 'uji-matcha-white-choc',
    name: '宇治若竹抹茶雪韻蛋糕',
    englishName: 'Uji Matcha & White Cloud',
    category: 'tea',
    categoryLabel: '茶香大人味',
    image: '/src/assets/images/cake_matcha_yuzu_1796722466369.jpg',
    shortDescription: '奶油白奶霜手繪柔和抹茶雲紋，佐以法芙娜白巧克力薄片捲。',
    fullDescription:
      '取自京都宇治的丸久小山園若竹抹茶，微苦回甘的茶韻與醇厚北海道牛奶霜完美平衡。蛋糕外觀以韓系極簡抹面技法勾勒出如水墨般的青綠雲紋，頂端灑落輕盈入口即化的法國白巧克力絲絨碎。',
    flavorNotes: ['京都宇治丸久小山園抹茶', '馬達加斯加香草奶霜', '法芙娜白巧克力捲'],
    ingredients: '丸久小山園若竹抹茶粉、法芙娜白巧克力、十勝鮮奶油、馬斯卡彭起司',
    sizes: [
      { label: '4 吋', servings: '2–3 人享用', price: 1080 },
      { label: '6 吋', servings: '4–6 人享用', price: 1620 },
      { label: '8 吋', servings: '8–10 人享用', price: 2180 },
    ],
  },
  {
    id: 'cream-pearl-ribbon',
    name: '純白珍珠緞帶法式香草蛋糕',
    englishName: 'Ivory Pearl & Satin Ribbon',
    category: 'cream',
    categoryLabel: '韓系經典奶油',
    image: '/src/assets/images/cake_vanilla_ribbon_1796722464798.jpg',
    featuredTag: '紀念日指定',
    shortDescription: '細緻韓式珍珠花邊擠花，繫上溫柔乾燥玫瑰粉緞帶的浪漫獻禮。',
    fullDescription:
      '向韓系復古浪漫致敬的代表作。以細膩如絲緞的純淨奶油白抹面為底，手工擠出整圈精緻珍珠珠邊與蕾絲垂墜線條，最後繫上乾燥玫瑰粉色真絲緞帶。內餡為海鹽焦糖布丁與香草奶霜，溫柔而莊重。',
    flavorNotes: ['手工珍珠貝殼擠花', '法國海鹽焦糖布丁', '香草籽生乳戚風'],
    ingredients: '大溪地香草莢、法國鹽之花、十勝鮮奶油、手煮焦糖布丁、日本上白糖',
    sizes: [
      { label: '4 吋', servings: '2–3 人享用', price: 1120 },
      { label: '6 吋', servings: '4–6 人享用', price: 1680 },
      { label: '8 吋', servings: '8–10 人享用', price: 2250 },
    ],
  },
  {
    id: 'velvet-cocoa-raspberry',
    name: '微醺可可覆盆子乳酪蛋糕',
    englishName: 'Velvet Cocoa & Raspberry',
    category: 'fruit',
    categoryLabel: '鮮果鮮奶油',
    image: '/src/assets/images/cake_chocolate_berry_1796722467198.jpg',
    shortDescription: '比利時 70% 黑巧戚風夾層酸甜覆盆子果醬，外覆溫潤象牙奶霜。',
    fullDescription:
      '濃郁深沉的比利時 70% 苦甜可可戚風，層層夾入手工熬煮的法國覆盆子紅莓果醬與輕盈象牙白香草乳酪霜。外柔內醇的對比口感，搭配手工捲製的黑巧克力薄片與新鮮紅寶石覆盆子，甜而不膩的微熟風味。',
    flavorNotes: ['比利時 70% 莊園黑可可', '手工覆盆子紅莓庫利', '輕盈馬斯卡彭奶霜'],
    ingredients: '嘉麗寶 70.5% 黑巧克力、法國覆盆子果泥、馬斯卡彭乳酪、十勝鮮奶油',
    sizes: [
      { label: '4 吋', servings: '2–3 人享用', price: 1020 },
      { label: '6 吋', servings: '4–6 人享用', price: 1520 },
      { label: '8 吋', servings: '8–10 人享用', price: 2050 },
    ],
  },
  {
    id: 'double-tier-rose-melody',
    name: '雙層初雪玫瑰草莓慶典蛋糕',
    englishName: 'Two-Tier Rose Melody',
    category: 'cream',
    categoryLabel: '韓系經典奶油',
    image: '/src/assets/images/hero_cream_cake_1796722466421.jpg',
    featuredTag: '派對雙層',
    shortDescription: '奶油白雙層戚風點綴玫瑰粉流動波浪奶霜，獻給最珍貴的慶祝時刻。',
    fullDescription:
      '專為生日派對、求婚與週年慶典打造的雙層典藏款。下層 6 吋搭配上層 4 吋的黃金比例，以奶油白生乳包覆如雲朵般的淺粉波浪抹紋，佐以新鮮整顆草莓與可食用小花，為您的幸福日記寫下最璀璨的一頁。',
    flavorNotes: ['雙層黃金比例設計', '淺粉玫瑰波浪鮮奶油', '草莓白桃雙重內餡'],
    ingredients: '北海道十勝生乳、日本白桃果泥、大湖草莓、大溪地香草戚風',
    sizes: [
      { label: '雙層 4+6 吋', servings: '8–10 人派對', price: 2680 },
      { label: '雙層 6+8 吋', servings: '14–18 人盛會', price: 3580 },
    ],
  },
];

export const CUSTOM_SIZES = [
  { id: '4inch', label: '4 吋迷你款', servings: '約 2–3 人', price: 980, scale: 0.86 },
  { id: '6inch', label: '6 吋經典款', servings: '約 4–6 人', price: 1480, scale: 1 },
  { id: '8inch', label: '8 吋歡聚款', servings: '約 8–10 人', price: 1980, scale: 1.12 },
];

export const CUSTOM_SPONGES = [
  { id: 'vanilla', label: '經典香草蜂蜜戚風', priceAdd: 0, spongeHex: '#F3E5C8' },
  { id: 'earl-grey', label: '法式皇家伯爵茶戚風', priceAdd: 80, spongeHex: '#D8C3A8' },
  { id: 'matcha', label: '宇治丸久抹茶戚風', priceAdd: 80, spongeHex: '#A7BA97' },
  { id: 'cocoa', label: '比利時 70% 黑可可', priceAdd: 100, spongeHex: '#684B41' },
];

export const CUSTOM_FILLINGS = [
  { id: 'strawberry-pudding', label: '大湖新鮮草莓 × 手工布丁', priceAdd: 0 },
  { id: 'taro-cream', label: '大甲綿密芋泥 × 十勝奶霜', priceAdd: 60 },
  { id: 'mixed-fruit', label: '季節綜合鮮果 × 香草卡士達', priceAdd: 40 },
  { id: 'salted-caramel', label: '海鹽焦糖脆片 × 伯爵奶凍', priceAdd: 80 },
];

export const CUSTOM_FROSTINGS = [
  {
    id: 'cream-white',
    label: '純淨奶油白',
    hex: '#FFFDF8',
    pipingHex: '#F5E8DC',
    textHex: '#6B4F46',
    ribbonHex: '#D8A2A2',
  },
  {
    id: 'blush-pink',
    label: '柔霧淺櫻粉',
    hex: '#F7E3E3',
    pipingHex: '#FFF9F7',
    textHex: '#7A494E',
    ribbonHex: '#C28287',
  },
  {
    id: 'oat-beige',
    label: '暖焙燕麥米',
    hex: '#EFE4D6',
    pipingHex: '#FCF8F2',
    textHex: '#59443A',
    ribbonHex: '#B68E79',
  },
];

export const PICKUP_TIME_SLOTS = [
  '12:00 – 14:00',
  '14:00 – 16:00',
  '16:00 – 18:00',
  '18:00 – 20:00',
];
