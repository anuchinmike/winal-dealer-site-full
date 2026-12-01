import { asset } from "@/lib/asset";
export type WallProFeature = {
  icon: string;
  title: string;
  description: string;
};

export type WallProSpecItem = {
  name: string;
  value: string;
};

const BASE = asset("/images/product-modal/wallpro");

const baseFinishes = ["Акрил", "Полимер", "Артпринт НГ", "ПВХ"] as const;
const extendedFinishes = [...baseFinishes, "HPL", "Натуральный шпон"] as const;

export const wallProExecutions = [
  {
    code: "S50", fire: "EI60", layers: "ГКЛ + ГКЛ", thickness: "112–114 мм",
    description: "Два слоя гипсокартона для перегородок с проектным требованием EI60.",
    finishes: baseFinishes, image: `${BASE}/section-s50.webp`,
  },
  {
    code: "M50", fire: "EI90", layers: "ГКЛ + СМЛ", thickness: "111–113 мм",
    description: "Внутренний слой из гипсокартона и наружный из стекломагниевого листа дают EI90. Наружный лист позволяет выбрать HPL или натуральный шпон.",
    finishes: extendedFinishes, image: `${BASE}/section-m50.webp`,
  },
  {
    code: "L50", fire: "EI180", layers: "СМЛ + СМЛ", thickness: "110–112 мм",
    description: "Два слоя стекломагниевого листа для участков, где проектом предусмотрен EI180. Это самый высокий предел огнестойкости в линейке WallPro.",
    finishes: extendedFinishes, image: `${BASE}/section-l50.webp`,
  },
] as const;

export const wallProLayers = [
  { name: "Наружный лист с декором", x: 31, y: 33 },
  { name: "Внутренний лист облицовки", x: 42, y: 56 },
  { name: "Заполнение WINAL™ Isol", x: 58, y: 44 },
  { name: "Металлический каркас", x: 74, y: 65 },
] as const;

export const WALLPRO_PRODUCT_MODAL_ID = "wallpro-product-modal";

export const wallProModalAssets = {
  gallery: [
    `${BASE}/office-v21-partition.webp`,
    `${BASE}/office-v21-overview.webp`,
    `${BASE}/office-v22-cutaway-overview.webp`,
    `${BASE}/office-v22-cutaway-detail.webp`,
  ] as const,
  closeIcon: asset("/images/product-modal/rythmwall/icon-close.webp"),
  arrows: {
    white: asset("/images/product-modal/rythmwall/arrow-white.svg"),
    blue: asset("/images/product-modal/rythmwall/arrow-blue.svg"),
  },
} as const;

export const wallProProductModal = {
  categoryLabel: "ГОТОВАЯ СИСТЕМА ПЕРЕГОРОДОК",
  title: "WINAL™ WallPro",
  description:
    "Система каркасных перегородок для зонирования помещений. В состав входят металлический каркас, звукоизоляционное заполнение WINAL™ Isol и облицовка из ГКЛ и/или СМЛ.",
  primaryCta: "Обсудить проект",
  secondaryCta: "Получить образцы",
  features: [
    {
      icon: asset("/images/product-modal/icons/phosphor-speaker-high.svg"),
      title: "Звукоизоляция Rw 58 дБ",
      description: "При относе 50 мм. При большем относе звукоизоляция растёт и зависит от конфигурации перегородки.",
    },
    {
      icon: asset("/images/product-modal/icons/winal-flame.svg"),
      title: "Огнестойкость до EI180",
      description: "Предел огнестойкости зависит от исполнения. S50 — EI60, M50 — EI90, L50 — EI180.",
    },
    {
      icon: asset("/images/product-modal/icons/phosphor-ruler.svg"),
      title: "Толщина 110–114 мм",
      description: "При минимальном относе 50 мм. Конкретная толщина зависит от облицовки.",
    },
    {
      icon: asset("/images/product-modal/icons/phosphor-stack.svg"),
      title: "Без третьего слоя",
      description: "Второй слой уже с покрытием. Отделку не подшивают поверх сертифицированной двуслойной конструкции.",
    },
  ] satisfies WallProFeature[],
  constructions: {
    title: "Исполнения WallPro",
    caption:
      "У WallPro три исполнения. Состав облицовки определяет предел огнестойкости и выбор покрытий. Для проекта подберите конструкцию с нужным EI и отделкой из ведомости материалов.",
    rows: wallProExecutions.map((item) => ({ label: `WallPro ${item.code}`, chips: [item.layers, item.thickness, item.fire] })),
  },
  assembly: {
    title: "Как устроена перегородка",
    caption:
      "Каркас заполняют минеральной ватой WINAL™ Isol и обшивают листами с двух сторон. Декор нанесён на наружный лист на заводе, поэтому отдельный слой чистовой отделки при монтаже не требуется.",
    components: ["Металлический каркас", "WINAL™ Isol", "Облицовка ГКЛ и/или СМЛ"],
    specs: [
      { name: "Относ", value: "от 50 до 200 мм" },
      { name: "Высота перегородки", value: "до 10 м" },
      { name: "Монтаж", value: "Сухая сборка" },
      { name: "Покрытия для всех исполнений", value: "Акрил, полимер, Артпринт НГ, ПВХ" },
      { name: "Дополнительно для M50 и L50", value: "HPL, шпон" },
    ] satisfies WallProSpecItem[],
    applications: ["Офисы", "Медицина", "Образование", "Гостиницы", "Спорт", "Общие зоны"],
  },
} as const;
