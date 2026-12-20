import { FoodItem, Lang } from '../types';

export const BUILTIN_FOODS: FoodItem[] = [
  // Daily Protein & Staples
  {
    id: 'dry_oats',
    category: 'staples',
    nameKa: 'შვრია (მშრალი)',
    nameEn: 'Dry Oats',
    servingLabelKa: '50 გ',
    servingLabelEn: '50 g',
    servingAmount: 50,
    unit: 'g',
    kcal: 190,
    protein: 6.5,
    carbs: 34,
    fat: 3.5,
  },
  {
    id: 'matsoni_32',
    category: 'staples',
    nameKa: 'მაწონი (3.2%)',
    nameEn: 'Matsoni (3.2%)',
    servingLabelKa: '275 გ (250–300 გ)',
    servingLabelEn: '275 g (250–300 g)',
    servingAmount: 275,
    unit: 'g',
    kcal: 175,
    protein: 10,
    carbs: 13,
    fat: 8.8,
  },
  {
    id: 'cottage_cheese',
    category: 'staples',
    nameKa: 'ხაჭო (5% / უცხიმო)',
    nameEn: 'Cottage Cheese (5% / low-fat)',
    servingLabelKa: '200 გ',
    servingLabelEn: '200 g',
    servingAmount: 200,
    unit: 'g',
    kcal: 220,
    protein: 32,
    carbs: 6,
    fat: 8,
  },
  {
    id: 'bio_skyr',
    category: 'staples',
    nameKa: 'ბიო-სკირი / ექსპონენტა',
    nameEn: 'Bio-Skyr / Exponenta',
    servingLabelKa: '1 ბოთლი / ჭიქა (~250 გ)',
    servingLabelEn: '1 bottle / cup (~250 g)',
    servingAmount: 250,
    unit: 'g',
    kcal: 150,
    protein: 27.5,
    carbs: 9,
    fat: 0.5,
  },
  {
    id: 'chicken_breast',
    category: 'staples',
    nameKa: 'მოხარშული ქათმის ფილე',
    nameEn: 'Boiled Chicken Breast',
    servingLabelKa: '150 გ (მოხარშული)',
    servingLabelEn: '150 g (cooked)',
    servingAmount: 150,
    unit: 'g',
    kcal: 245,
    protein: 46,
    carbs: 0,
    fat: 5,
  },
  {
    id: 'boiled_eggs',
    category: 'staples',
    nameKa: 'მოხარშული კვერცხი',
    nameEn: 'Hard-Boiled Eggs',
    servingLabelKa: '2 დიდი (~100 გ)',
    servingLabelEn: '2 large (~100 g)',
    servingAmount: 100,
    unit: 'g',
    kcal: 155,
    protein: 13,
    carbs: 1,
    fat: 11,
  },
  {
    id: 'black_coffee',
    category: 'staples',
    nameKa: 'შავი ყავა (უშაქრო)',
    nameEn: 'Black Coffee (unsweetened)',
    servingLabelKa: '1 ჭიქა (240 მლ)',
    servingLabelEn: '1 cup (240 ml)',
    servingAmount: 240,
    unit: 'ml',
    kcal: 3,
    protein: 0.3,
    carbs: 0,
    fat: 0,
  },

  // Georgian Favorites & Hearty Meals
  {
    id: 'mtsvadi',
    category: 'georgian',
    nameKa: 'მწვადი (ღორის / მჭლე)',
    nameEn: 'Mtsvadi (pork / lean skewers)',
    servingLabelKa: '200 გ (შემწვარი)',
    servingLabelEn: '200 g (cooked)',
    servingAmount: 200,
    unit: 'g',
    kcal: 485,
    protein: 40,
    carbs: 2,
    fat: 35,
  },
  {
    id: 'lobio',
    category: 'georgian',
    nameKa: 'ლობიო (ამოლესილი)',
    nameEn: 'Lobio (stewed kidney beans)',
    servingLabelKa: '1 თასი (250 გ)',
    servingLabelEn: '250 g bowl',
    servingAmount: 250,
    unit: 'g',
    kcal: 305,
    protein: 16,
    carbs: 45,
    fat: 6.5,
  },
  {
    id: 'mchadi',
    category: 'georgian',
    nameKa: 'მჭადი',
    nameEn: 'Mchadi (cornbread)',
    servingLabelKa: '1 საშუალო (~120 გ)',
    servingLabelEn: '1 medium (~120 g)',
    servingAmount: 120,
    unit: 'g',
    kcal: 280,
    protein: 5,
    carbs: 50,
    fat: 5,
  },
  {
    id: 'tkemali',
    category: 'georgian',
    nameKa: 'ტყემალი',
    nameEn: 'Tkemali (sour plum sauce)',
    servingLabelKa: '2 ს.კ. (~35 გ)',
    servingLabelEn: '2 tbsp (~35 g)',
    servingAmount: 35,
    unit: 'g',
    kcal: 25,
    protein: 0.5,
    carbs: 6,
    fat: 0,
  },
  {
    id: 'fried_potatoes',
    category: 'georgian',
    nameKa: 'შემწვარი კარტოფილი',
    nameEn: 'Fried Potatoes (pan-fried)',
    servingLabelKa: '250 გ',
    servingLabelEn: '250 g',
    servingAmount: 250,
    unit: 'g',
    kcal: 450,
    protein: 5,
    carbs: 57.5,
    fat: 20,
  },
  {
    id: 'khachapuri_slice',
    category: 'georgian',
    nameKa: 'ხაჭაპური (1 ნაჭერი)',
    nameEn: 'Khachapuri (1 slice)',
    servingLabelKa: '1 ნაჭერი (~150 გ)',
    servingLabelEn: '1 slice (~150 g)',
    servingAmount: 150,
    unit: 'g',
    kcal: 400,
    protein: 14,
    carbs: 38,
    fat: 18,
  },
  {
    id: 'khachapuri_whole',
    category: 'georgian',
    nameKa: 'ხაჭაპური (მთლიანი)',
    nameEn: 'Khachapuri (whole)',
    servingLabelKa: '1 მთლიანი (~400 გ)',
    servingLabelEn: '1 whole (~400 g)',
    servingAmount: 400,
    unit: 'g',
    kcal: 1050,
    protein: 36,
    carbs: 95,
    fat: 50,
  },
  {
    id: 'lobiani_slice',
    category: 'georgian',
    nameKa: 'ლობიანი (1 ნაჭერი)',
    nameEn: 'Lobiani (1 slice)',
    servingLabelKa: '1 ნაჭერი (~150 გ)',
    servingLabelEn: '1 slice (~150 g)',
    servingAmount: 150,
    unit: 'g',
    kcal: 360,
    protein: 11,
    carbs: 52,
    fat: 9,
  },
  {
    id: 'lobiani_whole',
    category: 'georgian',
    nameKa: 'ლობიანი (მთლიანი)',
    nameEn: 'Lobiani (whole)',
    servingLabelKa: '1 მთლიანი (~450 გ)',
    servingLabelEn: '1 whole (~450 g)',
    servingAmount: 450,
    unit: 'g',
    kcal: 1050,
    protein: 33,
    carbs: 155,
    fat: 27,
  },

  // Sweets & Occasional Treats
  {
    id: 'churchkhela',
    category: 'treats',
    nameKa: 'ჩურჩხელა',
    nameEn: 'Churchkhela (walnut & grape)',
    servingLabelKa: '1 სტანდარტული (~100 გ)',
    servingLabelEn: '1 standard (~100 g)',
    servingAmount: 100,
    unit: 'g',
    kcal: 400,
    protein: 7.5,
    carbs: 47.5,
    fat: 20,
  },
  {
    id: 'dark_chocolate_70',
    category: 'treats',
    nameKa: 'შავი შოკოლადი (~70%)',
    nameEn: 'Dark Chocolate (~70% cacao)',
    servingLabelKa: '1 ფილა (80 გ)',
    servingLabelEn: '1 bar (80 g)',
    servingAmount: 80,
    unit: 'g',
    kcal: 450,
    protein: 6,
    carbs: 38,
    fat: 31,
  },
  {
    id: 'white_chocolate',
    category: 'treats',
    nameKa: 'თეთრი შოკოლადი',
    nameEn: 'White Chocolate',
    servingLabelKa: '1 ფილა (80 გ)',
    servingLabelEn: '1 bar (80 g)',
    servingAmount: 80,
    unit: 'g',
    kcal: 440,
    protein: 5,
    carbs: 47,
    fat: 26,
  },
  {
    id: 'siraki_sf',
    category: 'treats',
    nameKa: 'უშაქრო სირაკი (ხაჭოს ბატონი)',
    nameEn: 'Sugar-Free Siraki (curd bar)',
    servingLabelKa: '1 ბატონი (~42 გ)',
    servingLabelEn: '1 bar (~42 g)',
    servingAmount: 42,
    unit: 'g',
    kcal: 120,
    protein: 6.5,
    carbs: 6,
    fat: 8,
  },
  {
    id: 'waffles_cake',
    category: 'treats',
    nameKa: 'ვაფლი / ნამცხვრის ნაჭერი',
    nameEn: 'Waffles / Cake Slice',
    servingLabelKa: '1 პორცია (~100 გ)',
    servingLabelEn: '1 portion (~100 g)',
    servingAmount: 100,
    unit: 'g',
    kcal: 415,
    protein: 5,
    carbs: 54,
    fat: 21,
  },
  {
    id: 'ice_cream',
    category: 'treats',
    nameKa: 'ნაყინი',
    nameEn: 'Ice Cream',
    servingLabelKa: '1 ბურთულა / ჭიქა (~100 გ)',
    servingLabelEn: '1 scoop / cup (~100 g)',
    servingAmount: 100,
    unit: 'g',
    kcal: 215,
    protein: 3.5,
    carbs: 24,
    fat: 11,
  },
];

export const BUILTIN_FOOD_ID_SET = new Set(BUILTIN_FOODS.map((f) => f.id));

export function getFoodDisplayName(food: FoodItem, lang: Lang): string {
  return lang === 'ka' ? food.nameKa || food.nameEn : food.nameEn || food.nameKa;
}

export function getFoodServingLabel(food: FoodItem, lang: Lang): string {
  const custom = lang === 'ka' ? food.servingLabelKa : food.servingLabelEn;
  if (custom) return custom;
  const u =
    food.unit === 'ml'
      ? lang === 'ka'
        ? 'მლ'
        : 'ml'
      : food.unit === 'pc'
      ? lang === 'ka'
        ? 'ც.'
        : 'pc'
      : lang === 'ka'
      ? 'გ'
      : 'g';
  return `${food.servingAmount} ${u}`;
}

export function getMergedFoodLibrary(
  customFoods: FoodItem[],
  hiddenBuiltInFoodIds: string[]
): FoodItem[] {
  const hidden = new Set(hiddenBuiltInFoodIds);
  const overrideMap = new Map<string, FoodItem>();
  const extraCustom: FoodItem[] = [];

  for (const item of customFoods) {
    if (BUILTIN_FOOD_ID_SET.has(item.id)) {
      overrideMap.set(item.id, item);
    } else {
      extraCustom.push(item);
    }
  }

  const baseList: FoodItem[] = [];
  for (const builtIn of BUILTIN_FOODS) {
    if (hidden.has(builtIn.id)) continue;
    baseList.push(overrideMap.get(builtIn.id) ?? builtIn);
  }

  return [...extraCustom, ...baseList];
}

export function scaleFoodMacros(
  food: FoodItem,
  amount: number
): { kcal: number; protein: number; carbs: number; fat: number } {
  const safeBase = Math.max(0.01, food.servingAmount);
  const ratio = Math.max(0, amount) / safeBase;
  return {
    kcal: Math.round(food.kcal * ratio),
    protein: Number((food.protein * ratio).toFixed(1)),
    carbs: Number((food.carbs * ratio).toFixed(1)),
    fat: Number((food.fat * ratio).toFixed(1)),
  };
}
