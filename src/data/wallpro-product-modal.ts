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
      icon: asset("/images/product-modal/icons/phosphor-wrench.svg"),
      title: "Готовый декор на облицовке",
      description: "Декоративное покрытие уже нанесено на наружный слой облицовки. Дополнительный слой для отделки не требуется.",
    },
  ] satisfies WallProFeature[],
  constructions: {
    title: "Исполнения WallPro",
    caption:
      "Относ — расстояние между облицовками. Его выбирают от 50 до 200 мм. Цифра 50 в обозначении означает минимальный относ. Толщина ниже указана для относа 50 мм.",
    rows: [
      { label: "WallPro S50", chips: ["ГКЛ + ГКЛ", "112–114 мм", "EI60"] },
      { label: "WallPro M50", chips: ["ГКЛ + СМЛ", "111–113 мм", "EI90"] },
      { label: "WallPro L50", chips: ["СМЛ + СМЛ", "110–112 мм", "EI180"] },
    ],
  },
  assembly: {
    title: "Узлы, монтаж и покрытия",
    caption:
      "Для монтажа предусмотрены типовые узлы примыкания к полу, потолку и стенам, а также решения для дверных проёмов.",
    components: ["Металлический каркас", "WINAL™ Isol", "Облицовка ГКЛ и/или СМЛ"],
    specs: [
      { name: "Монтаж", value: "Сухая сборка" },
      { name: "Покрытия для всех исполнений", value: "Акрил, полимер, Артпринт НГ, ПВХ" },
      { name: "Дополнительно для M50 и L50", value: "HPL, шпон" },
    ] satisfies WallProSpecItem[],
  },
} as const;
