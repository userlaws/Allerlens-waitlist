/**
 * Allergy cards: a phrase to hand to restaurant staff, one page per language.
 *
 * Safety rule, same as the app's staffPhrase.ts: a card a stranger acts on must read right to a native speaker.
 * A language is published only when `reviewed` is true. Unreviewed languages build only with SHOW_DRAFT_CARDS=1,
 * carry a draft banner and are never indexed or listed in the sitemap.
 *
 * Spanish reuses the app's own sentence, allergen words and pronunciation (src/services/staffPhrase.ts in the app
 * repo). The cross-contact line and the menu notes are new and were written for this site.
 */

export type AllergenKey = "peanut" | "tree_nut" | "dairy" | "egg" | "gluten" | "soy" | "fish" | "shellfish" | "sesame"

export const ALLERGENS: { key: AllergenKey; en: string; inSentence: string }[] = [
  { key: "peanut", en: "Peanuts", inSentence: "peanuts" },
  { key: "tree_nut", en: "Tree nuts", inSentence: "tree nuts" },
  { key: "dairy", en: "Dairy", inSentence: "dairy" },
  { key: "egg", en: "Eggs", inSentence: "eggs" },
  { key: "gluten", en: "Gluten", inSentence: "gluten" },
  { key: "soy", en: "Soy", inSentence: "soy" },
  { key: "fish", en: "Fish", inSentence: "fish" },
  { key: "shellfish", en: "Shellfish", inSentence: "shellfish" },
  { key: "sesame", en: "Sesame", inSentence: "sesame" },
]

export type MenuWord = { word: string; en: string; allergen: AllergenKey }
export type DishNote = { name: string; note: string }

export type CardLanguage = {
  slug: string
  code: string
  name: string
  nativeName: string
  reviewed: boolean
  /** Where the card is useful, for the page intro. */
  where: string
  allergyWord: string
  /** Allergen names as headings on the card. */
  label: Record<AllergenKey, string>
  /** The full sentence for the chosen allergens, in profile order. */
  sentence: (allergens: AllergenKey[]) => string
  crossContact: string
  thanks: string
  /** How to say the sentence, for an English speaker. Only where it has been written by hand. */
  spoken?: (allergens: AllergenKey[]) => string
  menuWords: MenuWord[]
  dishes: DishNote[]
  /** Region notes that change what a word means. */
  wordNotes?: string[]
}

// ---- English, the translation printed under every card ----

const joinEn = (parts: string[]) =>
  parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`

export const englishSentence = (allergens: AllergenKey[]) =>
  `I'm allergic to ${joinEn(allergens.map((a) => ALLERGENS.find((x) => x.key === a)!.inSentence))}. Does this dish contain any of these ingredients?`
export const ENGLISH_CROSS_CONTACT =
  "Even a very small amount can make me ill. Please avoid utensils, pans and fryers that have been used with these ingredients."
export const ENGLISH_THANKS = "Thank you."

// ---- Spanish (from the app, reviewed) ----

const ES_IN_SENTENCE: Record<AllergenKey, string> = {
  peanut: "los cacahuetes",
  tree_nut: "los frutos secos",
  dairy: "los lácteos",
  egg: "los huevos",
  gluten: "el gluten",
  soy: "la soja",
  fish: "el pescado",
  shellfish: "los mariscos",
  sesame: "el sésamo",
}
const ES_SPOKEN: Record<AllergenKey, string> = {
  peanut: "lohs kah-kah-WEH-tehs",
  tree_nut: "lohs FROO-tohs SEH-kohs",
  dairy: "lohs LAHK-teh-ohs",
  egg: "lohs WEH-vohs",
  gluten: "el GLOO-ten",
  soy: "lah SOH-hah",
  fish: "el pes-KAH-doh",
  shellfish: "lohs mah-REES-kohs",
  sesame: "el SEH-sah-moh",
}
const joinWith = (parts: string[], and: string) =>
  parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} ${and} ${parts[parts.length - 1]}`

const spanish: CardLanguage = {
  slug: "spanish",
  code: "es",
  name: "Spanish",
  nativeName: "Español",
  reviewed: true,
  where: "Spain, Mexico and the rest of Latin America",
  allergyWord: "ALERGIA",
  label: {
    peanut: "Cacahuetes (maní)",
    tree_nut: "Frutos secos",
    dairy: "Lácteos",
    egg: "Huevos",
    gluten: "Gluten",
    soy: "Soja (soya)",
    fish: "Pescado",
    shellfish: "Mariscos",
    sesame: "Sésamo (ajonjolí)",
  },
  // "Tengo alergia a…" because "Soy alérgico/a" is gendered. "a el" contracts to "al".
  sentence: (allergens) => {
    const list = joinWith(
      allergens.map((a) => ES_IN_SENTENCE[a]),
      "y",
    )
    const opener = list.startsWith("el ") ? `al ${list.slice(3)}` : `a ${list}`
    return `Tengo alergia ${opener}. ¿Este plato contiene alguno de estos ingredientes?`
  },
  crossContact:
    "Incluso una cantidad muy pequeña puede hacerme daño. Por favor, eviten los utensilios, sartenes y freidoras que se hayan usado con estos ingredientes.",
  thanks: "Muchas gracias.",
  spoken: (allergens) => {
    const list = joinWith(
      allergens.map((a) => ES_SPOKEN[a]),
      "ee",
    )
    const opener = list.startsWith("el ") ? `ahl ${list.slice(3)}` : `ah ${list}`
    return `TENG-goh ah-LEHR-hee-ah ${opener}. ESS-teh PLAH-toh kon-tee-EH-neh al-GOO-noh deh ESS-tohs een-greh-dee-EN-tehs?`
  },
  wordNotes: [
    "Peanuts are cacahuetes in Spain, cacahuates in Mexico and maní in much of South America and the Caribbean. The card gives two of them.",
    "Sesame is sésamo in Spain and ajonjolí in much of Latin America.",
    "Cream is nata in Spain and crema in Latin America.",
    "Mariscos covers both shellfish like prawns and crab and molluscs like mussels, clams and squid.",
  ],
  menuWords: [
    { word: "cacahuete, cacahuate, maní", en: "peanut", allergen: "peanut" },
    { word: "almendra", en: "almond", allergen: "tree_nut" },
    { word: "avellana", en: "hazelnut", allergen: "tree_nut" },
    { word: "nuez, nueces", en: "walnut", allergen: "tree_nut" },
    { word: "pistacho", en: "pistachio", allergen: "tree_nut" },
    { word: "leche", en: "milk", allergen: "dairy" },
    { word: "nata, crema", en: "cream", allergen: "dairy" },
    { word: "mantequilla", en: "butter", allergen: "dairy" },
    { word: "queso", en: "cheese", allergen: "dairy" },
    { word: "huevo", en: "egg", allergen: "egg" },
    { word: "mayonesa", en: "mayonnaise", allergen: "egg" },
    { word: "trigo, harina", en: "wheat, flour", allergen: "gluten" },
    { word: "pan rallado", en: "breadcrumbs", allergen: "gluten" },
    { word: "rebozado, empanado", en: "battered, breaded", allergen: "gluten" },
    { word: "salsa de soja, salsa de soya", en: "soy sauce", allergen: "soy" },
    { word: "anchoas, bacalao, atún", en: "anchovies, salt cod, tuna", allergen: "fish" },
    { word: "gambas, langostinos, camarones", en: "prawns, shrimp", allergen: "shellfish" },
    { word: "mejillones, almejas", en: "mussels, clams", allergen: "shellfish" },
    { word: "calamar, pulpo", en: "squid, octopus", allergen: "shellfish" },
    { word: "ajonjolí, tahini", en: "sesame, sesame paste", allergen: "sesame" },
  ],
  dishes: [
    { name: "Romesco", note: "A Catalan sauce made with almonds or hazelnuts, and often bread." },
    { name: "Ajoblanco", note: "A cold soup of almonds, garlic and bread." },
    { name: "Mole", note: "Many Mexican moles use peanuts, sesame seeds, other nuts and bread or tortilla." },
    { name: "Pipián", note: "A Mexican sauce based on pumpkin seeds that can also include sesame or peanuts." },
    { name: "Alioli", note: "The old recipe is garlic and oil, but many restaurants make it with egg like a mayonnaise." },
    { name: "Croquetas", note: "Made with milk and wheat flour, coated in breadcrumbs, often with egg." },
    { name: "Gazpacho and salmorejo", note: "Often thickened with bread. Salmorejo usually comes topped with egg." },
    { name: "Paella", note: "Seafood paella has shellfish, and other paellas can be cooked in fish or shellfish stock." },
    { name: "Tortilla española", note: "A potato omelette, so mostly egg." },
    { name: "Flan", note: "Eggs and milk." },
    { name: "Churros", note: "Wheat dough, deep fried. Ask what else goes in the same fryer." },
  ],
}

// ---- Drafts: written for this site, not yet read by a native speaker ----

const french: CardLanguage = {
  slug: "french",
  code: "fr",
  name: "French",
  nativeName: "Français",
  reviewed: false,
  where: "France, Belgium, Switzerland and Quebec",
  allergyWord: "ALLERGIE",
  label: {
    peanut: "Arachides (cacahuètes)",
    tree_nut: "Fruits à coque (noix)",
    dairy: "Produits laitiers",
    egg: "Œufs",
    gluten: "Gluten",
    soy: "Soja",
    fish: "Poisson",
    shellfish: "Fruits de mer",
    sesame: "Sésame",
  },
  sentence: (allergens) => {
    const withPrep: Record<AllergenKey, string> = {
      peanut: "aux arachides",
      tree_nut: "aux fruits à coque",
      dairy: "aux produits laitiers",
      egg: "aux œufs",
      gluten: "au gluten",
      soy: "au soja",
      fish: "au poisson",
      shellfish: "aux fruits de mer",
      sesame: "au sésame",
    }
    return `Je suis allergique ${joinWith(
      allergens.map((a) => withPrep[a]),
      "et",
    )}. Ce plat contient-il l’un de ces ingrédients ?`
  },
  crossContact:
    "Même une toute petite quantité peut me rendre malade. Merci d’éviter les ustensiles, poêles et friteuses qui ont servi pour ces ingrédients.",
  thanks: "Merci beaucoup.",
  menuWords: [
    { word: "arachide, cacahuète", en: "peanut", allergen: "peanut" },
    { word: "amande, noisette, noix, pistache", en: "almond, hazelnut, walnut, pistachio", allergen: "tree_nut" },
    { word: "praliné", en: "praline paste (hazelnuts or almonds)", allergen: "tree_nut" },
    { word: "lait, crème, beurre, fromage", en: "milk, cream, butter, cheese", allergen: "dairy" },
    { word: "œuf, mayonnaise", en: "egg, mayonnaise", allergen: "egg" },
    { word: "blé, farine, chapelure", en: "wheat, flour, breadcrumbs", allergen: "gluten" },
    { word: "sauce soja", en: "soy sauce", allergen: "soy" },
    { word: "anchois, cabillaud, thon", en: "anchovies, cod, tuna", allergen: "fish" },
    { word: "crevettes, moules, huîtres, homard", en: "prawns, mussels, oysters, lobster", allergen: "shellfish" },
    { word: "sésame", en: "sesame", allergen: "sesame" },
  ],
  dishes: [
    { name: "Béarnaise and hollandaise", note: "Sauces made from egg yolks and butter." },
    { name: "Crêpes and galettes", note: "Crêpes use wheat flour, eggs and milk. Buckwheat galettes are often cooked on the same griddle." },
    { name: "Quiche", note: "Pastry, eggs and cream." },
    { name: "Macarons, financiers, frangipane", note: "Made with ground almonds." },
    { name: "Bouillabaisse", note: "A fish stew that often includes shellfish." },
    { name: "Gratin dauphinois", note: "Potatoes baked in milk or cream." },
  ],
}

const italian: CardLanguage = {
  slug: "italian",
  code: "it",
  name: "Italian",
  nativeName: "Italiano",
  reviewed: false,
  where: "Italy and the Italian-speaking part of Switzerland",
  allergyWord: "ALLERGIA",
  label: {
    peanut: "Arachidi",
    tree_nut: "Frutta a guscio",
    dairy: "Latte e latticini",
    egg: "Uova",
    gluten: "Glutine",
    soy: "Soia",
    fish: "Pesce",
    shellfish: "Crostacei e molluschi",
    sesame: "Sesamo",
  },
  // "Ho un'allergia" sidesteps the gendered "allergico/allergica".
  sentence: (allergens) => {
    const withPrep: Record<AllergenKey, string> = {
      peanut: "alle arachidi",
      tree_nut: "alla frutta a guscio",
      dairy: "al latte e ai latticini",
      egg: "alle uova",
      gluten: "al glutine",
      soy: "alla soia",
      fish: "al pesce",
      shellfish: "ai crostacei e ai molluschi",
      sesame: "al sesamo",
    }
    return `Ho un’allergia ${joinWith(
      allergens.map((a) => withPrep[a]),
      "e",
    )}. Questo piatto contiene uno di questi ingredienti?`
  },
  crossContact:
    "Anche una quantità piccolissima può farmi male. Per favore, evitate utensili, padelle e friggitrici usati con questi ingredienti.",
  thanks: "Grazie mille.",
  menuWords: [
    { word: "arachidi", en: "peanuts", allergen: "peanut" },
    { word: "mandorle, nocciole, noci, pistacchi", en: "almonds, hazelnuts, walnuts, pistachios", allergen: "tree_nut" },
    { word: "latte, panna, burro, formaggio, parmigiano", en: "milk, cream, butter, cheese, parmesan", allergen: "dairy" },
    { word: "uova, all’uovo", en: "eggs, made with egg", allergen: "egg" },
    { word: "farina, grano, pangrattato", en: "flour, wheat, breadcrumbs", allergen: "gluten" },
    { word: "salsa di soia", en: "soy sauce", allergen: "soy" },
    { word: "acciughe, alici, tonno", en: "anchovies, tuna", allergen: "fish" },
    { word: "gamberi, scampi, cozze, vongole", en: "prawns, langoustines, mussels, clams", allergen: "shellfish" },
    { word: "calamari, polpo, seppia", en: "squid, octopus, cuttlefish", allergen: "shellfish" },
    { word: "sesamo", en: "sesame", allergen: "sesame" },
  ],
  dishes: [
    { name: "Pesto alla genovese", note: "Pine nuts and parmesan. Some versions swap in walnuts or cashews." },
    { name: "Fresh pasta", note: "Pasta fresca and pasta all’uovo are usually made with egg." },
    { name: "Carbonara", note: "Egg, cheese and wheat pasta." },
    { name: "Tiramisù", note: "Egg, mascarpone and ladyfinger biscuits." },
    { name: "Vitello tonnato", note: "The sauce is tuna, anchovies and mayonnaise." },
    { name: "Gelato", note: "Most flavours have milk, and scoops move between nut flavours and the rest." },
    { name: "Fritto misto", note: "Battered fish and seafood, so ask what else shares the fryer." },
  ],
}

const japanese: CardLanguage = {
  slug: "japanese",
  code: "ja",
  name: "Japanese",
  nativeName: "日本語",
  reviewed: false,
  where: "Japan",
  allergyWord: "アレルギー",
  label: {
    peanut: "落花生（ピーナッツ）",
    tree_nut: "ナッツ類",
    dairy: "乳製品",
    egg: "卵",
    gluten: "小麦（グルテン）",
    soy: "大豆",
    fish: "魚",
    shellfish: "えび・かに・貝類",
    sesame: "ごま",
  },
  sentence: (allergens) => {
    const word: Record<AllergenKey, string> = {
      peanut: "落花生（ピーナッツ）",
      tree_nut: "ナッツ類",
      dairy: "乳製品",
      egg: "卵",
      gluten: "小麦",
      soy: "大豆",
      fish: "魚",
      shellfish: "えび・かに・貝類",
      sesame: "ごま",
    }
    return `私は${allergens.map((a) => word[a]).join("、")}のアレルギーがあります。この料理にこれらの食材は入っていますか？`
  },
  crossContact: "ごく少量でも体調が悪くなります。これらの食材に使った調理器具、フライパン、揚げ油は使わないでください。",
  thanks: "よろしくお願いします。",
  menuWords: [
    { word: "落花生、ピーナッツ", en: "peanut", allergen: "peanut" },
    { word: "くるみ、アーモンド、カシューナッツ", en: "walnut, almond, cashew", allergen: "tree_nut" },
    { word: "牛乳、バター、チーズ、生クリーム", en: "milk, butter, cheese, cream", allergen: "dairy" },
    { word: "卵、玉子、マヨネーズ", en: "egg, mayonnaise", allergen: "egg" },
    { word: "小麦、小麦粉、パン粉", en: "wheat, flour, breadcrumbs", allergen: "gluten" },
    { word: "醤油", en: "soy sauce (soy and usually wheat)", allergen: "soy" },
    { word: "味噌、豆腐", en: "miso, tofu", allergen: "soy" },
    { word: "だし、かつお節", en: "dashi stock, bonito flakes", allergen: "fish" },
    { word: "えび、かに、貝、いか、たこ", en: "prawn, crab, shellfish, squid, octopus", allergen: "shellfish" },
    { word: "ごま、ごま油", en: "sesame, sesame oil", allergen: "sesame" },
  ],
  dishes: [
    { name: "Soy sauce", note: "Usually made from soy and wheat, and it goes into most sauces and marinades." },
    { name: "Dashi", note: "The stock behind miso soup, noodle broths and many sauces, usually made with bonito, a fish." },
    { name: "Tempura", note: "Wheat and egg batter, fried in oil shared with prawns and fish." },
    { name: "Tonkatsu", note: "Coated in wheat flour, egg and breadcrumbs." },
    { name: "Goma-ae and sesame dressing", note: "Ground sesame." },
    { name: "Okonomiyaki", note: "Wheat and egg batter, often with seafood and bonito flakes on top." },
  ],
}

const chinese: CardLanguage = {
  slug: "chinese",
  code: "zh",
  name: "Chinese",
  nativeName: "中文（简体）",
  reviewed: false,
  where: "mainland China, Singapore and Chinese restaurants around the world",
  allergyWord: "过敏",
  label: {
    peanut: "花生",
    tree_nut: "坚果（树坚果）",
    dairy: "乳制品（奶制品）",
    egg: "蛋类",
    gluten: "麸质（小麦）",
    soy: "大豆（黄豆）",
    fish: "鱼类",
    shellfish: "虾蟹贝类",
    sesame: "芝麻",
  },
  sentence: (allergens) => {
    const word: Record<AllergenKey, string> = {
      peanut: "花生",
      tree_nut: "坚果",
      dairy: "奶制品",
      egg: "蛋类",
      gluten: "麸质（小麦）",
      soy: "大豆",
      fish: "鱼类",
      shellfish: "虾蟹贝类",
      sesame: "芝麻",
    }
    return `我对${allergens.map((a) => word[a]).join("、")}过敏。这道菜里有这些食材吗？`
  },
  crossContact: "哪怕一点点也会让我过敏。请不要使用接触过这些食材的餐具、锅和炸油。",
  thanks: "谢谢！",
  menuWords: [
    { word: "花生、花生油", en: "peanut, peanut oil", allergen: "peanut" },
    { word: "腰果、核桃", en: "cashew, walnut", allergen: "tree_nut" },
    { word: "牛奶、奶油、黄油、芝士", en: "milk, cream, butter, cheese", allergen: "dairy" },
    { word: "鸡蛋、蛋", en: "egg", allergen: "egg" },
    { word: "面粉、面、小麦", en: "flour, noodles, wheat", allergen: "gluten" },
    { word: "酱油、豆腐、豆瓣酱", en: "soy sauce, tofu, bean paste", allergen: "soy" },
    { word: "鱼、鱼露", en: "fish, fish sauce", allergen: "fish" },
    { word: "虾、蟹、蚝油", en: "shrimp, crab, oyster sauce", allergen: "shellfish" },
    { word: "芝麻、麻油、芝麻酱", en: "sesame, sesame oil, sesame paste", allergen: "sesame" },
  ],
  dishes: [
    { name: "Kung pao chicken (宫保鸡丁)", note: "Made with peanuts." },
    { name: "Dan dan noodles (担担面)", note: "Wheat noodles with sesame paste, often with peanuts." },
    { name: "Oyster sauce stir-fries", note: "Oyster sauce comes from oysters, a shellfish, and goes into many vegetable and meat dishes." },
    { name: "Soy sauce", note: "Usually brewed from soy and wheat." },
    { name: "Sesame oil", note: "Often added at the end to dishes you would not expect." },
    { name: "Cashew shrimp (腰果虾仁)", note: "Cashews and shrimp." },
  ],
}

const thai: CardLanguage = {
  slug: "thai",
  code: "th",
  name: "Thai",
  nativeName: "ภาษาไทย",
  reviewed: false,
  where: "Thailand",
  allergyWord: "แพ้อาหาร",
  label: {
    peanut: "ถั่วลิสง",
    tree_nut: "ถั่วเปลือกแข็ง",
    dairy: "นมและผลิตภัณฑ์จากนม",
    egg: "ไข่",
    gluten: "กลูเตน (แป้งสาลี)",
    soy: "ถั่วเหลือง",
    fish: "ปลา (รวมน้ำปลา)",
    shellfish: "กุ้ง ปู หอย",
    sesame: "งา",
  },
  sentence: (allergens) => {
    const word: Record<AllergenKey, string> = {
      peanut: "ถั่วลิสง",
      tree_nut: "ถั่วเปลือกแข็ง",
      dairy: "นม",
      egg: "ไข่",
      gluten: "แป้งสาลี",
      soy: "ถั่วเหลือง",
      fish: "ปลาและน้ำปลา",
      shellfish: "กุ้ง ปู หอย",
      sesame: "งา",
    }
    const parts = allergens.map((a) => word[a])
    const list = parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(" ")} และ${parts[parts.length - 1]}`
    return `ฉันแพ้${list} อาหารจานนี้มีส่วนผสมเหล่านี้ไหม`
  },
  crossContact: "แม้เพียงเล็กน้อยก็ทำให้ฉันป่วยได้ กรุณาอย่าใช้อุปกรณ์ กระทะ หรือน้ำมันทอดที่ใช้กับวัตถุดิบเหล่านี้",
  thanks: "ขอบคุณมาก",
  menuWords: [
    { word: "ถั่วลิสง", en: "peanut", allergen: "peanut" },
    { word: "มะม่วงหิมพานต์", en: "cashew", allergen: "tree_nut" },
    { word: "นม, เนย", en: "milk, butter", allergen: "dairy" },
    { word: "ไข่", en: "egg", allergen: "egg" },
    { word: "แป้งสาลี, บะหมี่", en: "wheat flour, egg noodles", allergen: "gluten" },
    { word: "ซีอิ๊ว, เต้าหู้", en: "soy sauce, tofu", allergen: "soy" },
    { word: "น้ำปลา", en: "fish sauce", allergen: "fish" },
    { word: "กะปิ", en: "shrimp paste", allergen: "shellfish" },
    { word: "กุ้ง, ปู, หอย, น้ำมันหอย", en: "shrimp, crab, shellfish, oyster sauce", allergen: "shellfish" },
    { word: "งา", en: "sesame", allergen: "sesame" },
  ],
  dishes: [
    { name: "Fish sauce", note: "Goes into most Thai savoury dishes, dressings and dipping sauces." },
    { name: "Curry pastes", note: "Most red and green curry pastes contain shrimp paste." },
    { name: "Pad thai", note: "Usually peanuts, egg and fish sauce, often dried shrimp." },
    { name: "Som tam", note: "Papaya salad pounded with fish sauce, often with peanuts and dried shrimp." },
    { name: "Satay", note: "Served with peanut sauce." },
    { name: "Massaman curry", note: "Often made with peanuts." },
    { name: "Stir-fries", note: "Many use oyster sauce, which is made from oysters." },
  ],
}

export const CARD_LANGUAGES: CardLanguage[] = [spanish, french, italian, japanese, chinese, thai]

/** Languages that build. Drafts only with SHOW_DRAFT_CARDS=1 (local review), never on the live site. */
export const BUILT_LANGUAGES = CARD_LANGUAGES.filter((l) => l.reviewed || process.env.SHOW_DRAFT_CARDS === "1")
export const PUBLISHED_LANGUAGES = CARD_LANGUAGES.filter((l) => l.reviewed)

export const findLanguage = (slug: string) => BUILT_LANGUAGES.find((l) => l.slug === slug)
