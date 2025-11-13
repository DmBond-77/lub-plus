import { Category } from "@/types/Product";

export const industrialData: Category = {
  id: "industrial",
  title: "Промышленные масла",
  description:
    "Масла для компрессоров и гидравлики, обеспечивают защиту оборудования и стабильность работы в любых условиях.",
  products: [
    {
      id: "compressor-oil-100",
      title: "Compressor Oil 100",
      viscosity: "ISO VG 100",
      specification: "Compressor Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Compressor Oil 100 — масло для смазки воздушных компрессоров, обеспечивает отличную защиту от износа и окислительную стабильность при высоких температурах.",
        features: [
          "Быстрое выделение воздуха и пены",
          "Защита от коррозии и ржавчины",
          "Быстро отделяется от воды",
          "Не агрессивно к цветным металлам",
          "Формула против износа, позволяет увеличивать интервалы замены масла",
        ],
        specs: {
          api: "ISO VG 100",
          type: "Минеральное",
        },
      },
    },
    {
      id: "compressor-oil-150",
      title: "Compressor Oil 150",
      viscosity: "ISO VG 150",
      specification: "Compressor Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Compressor Oil 150 — масло для смазки компрессоров с повышенной вязкостью, обеспечивает длительный срок службы оборудования.",
        features: [
          "Отличная защита от износа",
          "Стабильность при высоких температурах",
          "Снижает образование отложений",
          "Продлевает интервалы замены масла",
        ],
        specs: {
          api: "ISO VG 150",
          type: "Минеральное",
        },
      },
    },
    {
      id: "compressor-oil-32",
      title: "Compressor Oil 32",
      viscosity: "ISO VG 32",
      specification: "Compressor Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Compressor Oil 32 — лёгкое масло для компрессоров, обеспечивает быструю смазку и стабильную работу оборудования.",
        features: [
          "Защита от коррозии",
          "Хорошее отделение воды",
          "Снижение образования отложений",
          "Продлевает срок службы компрессора",
        ],
        specs: {
          api: "ISO VG 32",
          type: "Минеральное",
        },
      },
    },
    {
      id: "compressor-oil-46",
      title: "Compressor Oil 46",
      viscosity: "ISO VG 46",
      specification: "Compressor Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Compressor Oil 46 — стандартное масло для промышленных компрессоров, обеспечивает защиту оборудования при умеренных нагрузках.",
        features: [
          "Стабильность при высоких температурах",
          "Защита от коррозии и износа",
          "Минимизирует образование шлама",
        ],
        specs: {
          api: "ISO VG 46",
          type: "Минеральное",
        },
      },
    },
    {
      id: "compressor-oil-68",
      title: "Compressor Oil 68",
      viscosity: "ISO VG 68",
      specification: "Compressor Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Compressor Oil 68 — высоковязкое масло для промышленных компрессоров, обеспечивает надёжную защиту и стабильную работу.",
        features: [
          "Отличная защита от износа",
          "Снижает образование отложений",
          "Стабильность работы при высоких температурах",
        ],
        specs: {
          api: "ISO VG 68",
          type: "Минеральное",
        },
      },
    },
    {
      id: "hydraulic-oil-10",
      title: "Hydraulic Oil 10",
      viscosity: "ISO VG 10",
      specification: "Hydraulic Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/industrials/industrial.png",
      popup: {
        intro:
          "Hydraulic Oil 10 — гидравлическое масло низкой вязкости для точного оборудования и систем с высокой скоростью работы.",
        features: [
          "Стабильная вязкость при работе оборудования",
          "Защита от коррозии",
          "Продлевает срок службы гидросистем",
        ],
        specs: {
          api: "ISO VG 10",
          type: "Минеральное",
        },
      },
    },
    {
      id: "hydraulic-oil-22",
      title: "Hydraulic Oil 22",
      viscosity: "ISO VG 22",
      specification: "Hydraulic Oil",
      volume: "1L / 20L / 205L",
      image: "/images/products/Industrials/industrial.png",
      popup: {
        intro:
          "Hydraulic Oil 22 — стандартное гидравлическое масло для систем с умеренной нагрузкой и температурой.",
        features: [
          "Стабильная вязкость",
          "Защита от износа",
          "Снижение трения и износа",
        ],
        specs: {
          api: "ISO VG 22",
          type: "Минеральное",
        },
      },
    },
  ],
};
