import { Category } from "@/types/Product";

export const truckData: Category = {
  id: "truck",
  title: "Грузовой транспорт",
  description:
    "Моторные масла Heavy-Duty серии Challenger для тяжёлых дизельных двигателей и коммерческой техники — максимальная защита и стабильность.",
  products: [
    {
      id: "challenger-15w40",
      title: "Challenger 15W-40",
      viscosity: "15W-40",
      specification: "ACEA E7/E9 • API CI-4 Plus",
      volume: "1L / 4L",
      image: "/images/products/trucks/15W-40.webp",
      popup: {
        intro:
          "Challenger 15W-40 CI-4 — высококачественное масло для тяжёлых дизельных двигателей в условиях повышенных нагрузок и на протяжении всего года. Обеспечивает оптимальную защиту от износа даже при тяжёлых режимах эксплуатации. :contentReference[oaicite:1]{index=1}",
        features: [
          "Отличная защита от износа",
          "Улучшенная экономия топлива и снижение расхода масла",
          "Отличная окислительная и термическая стабильность",
          "Предотвращает образование шлама",
        ],
        specs: {
          api: "CI-4 Plus",
          acea: "E7 / E9",
          type: "Полусинтетическое",
        },
      },
    },
    {
      id: "challenger-20w50",
      title: "Challenger 20W-50",
      viscosity: "20W-50",
      specification: "Mixed Fleet • API CI-4+ / SL",
      volume: "1L / 4L",
      image: "/images/products/trucks/20W-50.webp",
      popup: {
        intro:
          "Challenger 20W-50 CI-4+/SL — универсальное масло для смешанных автопарков, с высокими требованиями к производительности в тяжёлых условиях. :contentReference[oaicite:2]{index=2}",
        features: [
          "Контроль сажи и продлённые интервалы замены",
          "Высокая стойкость сдвига вязкости",
          "Отличная дисперсность и моющие свойства — не образует отложений",
          "Подходит как для дизелей, так и бензиновых двигателей тяжёлой техники",
        ],
        specs: {
          api: "CI-4+ / SL",
          acea: "E7",
          type: "Минеральное",
        },
      },
    },
    {
      id: "challenger-15w40-cf4",
      title: "Challenger 15W-40 CF-4",
      viscosity: "15W-40",
      specification: "API CF-4",
      volume: "1L / 4L",
      image: "/images/products/trucks/15W-40-CF-4.webp",
      popup: {
        intro:
          "Challenger 15W-40 CF-4 — для дизельных двигателей старых поколений, обеспечивает надёжную работу и защиту при использовании минеральной базы. :contentReference[oaicite:3]{index=3}",
        features: [
          "Минеральная база — надёжная защита",
          "Подходит для тяжёлой техники с длительной эксплуатацией",
          "Оптимальна для старых двигателей и простых условий",
        ],
        specs: {
          api: "CF-4",
          type: "Минеральное",
        },
      },
    },
    {
      id: "challenger-monograde-40",
      title: "Challenger Monograde 40",
      viscosity: "Monograde 40",
      specification: "API CF",
      volume: "1L / 4L",
      image: "/images/products/trucks/40.webp",
      popup: {
        intro:
          "Challenger Monograde 40 — одноразовое моногрейд масло для тяжёлой техники, обеспечивает стабильную работу при жарком климате и высоких нагрузках. :contentReference[oaicite:4]{index=4}",
        features: [
          "Моногрейдная формула — стабильная вязкость",
          "Минимальные утечки и угар масла",
          "Для старой техники, автопарков и спецтехники",
        ],
        specs: {
          api: "CF",
          type: "Минеральное",
        },
      },
    },
    {
      id: "challenger-monograde-50",
      title: "Challenger Monograde 50",
      viscosity: "Monograde 50",
      specification: "API CF",
      volume: "1L / 4L",
      image: "/images/products/trucks/50.webp",
      popup: {
        intro:
          "Challenger Monograde 50 — высокая вязкость для тяжелых условий и экстремальных температур при эксплуатации тяжёлой техники. :contentReference[oaicite:5]{index=5}",
        features: [
          "Высокая вязкость для жарких условий",
          "Устойчивость к старению масла",
          "Для спецтехники, карьерных машин, автопарков",
        ],
        specs: {
          api: "CF",
          type: "Минеральное",
        },
      },
    },
    {
      id: "challenger-10w40",
      title: "Challenger 10W-40",
      viscosity: "10W-40",
      specification: "ACEA E7/E9 • API CI-4 Plus",
      volume: "1L / 4L",
      image: "/images/products/trucks/10W-40.webp",
      popup: {
        intro:
          "Challenger 10W-40 — масло для тяжёлых дизельных двигателей и коммерческой техники с пониженной вязкостью для умеренного климата. :contentReference[oaicite:6]{index=6}",
        features: [
          "Оптимальна вязкость 10W-40 — компромисс защиты и текучести",
          "Подходит для умеренного климата и смешанных условий",
          "Защита от износа и стабильность работы",
        ],
        specs: {
          api: "CI-4 Plus",
          acea: "E7 / E9",
          type: "Полусинтетическое",
        },
      },
    },
  ],
};
