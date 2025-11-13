export const siteData = {
  company: {
    name: "Lub Plus Kazakhstan",
    logoText: "Lub Plus",
    phone: "+7 701 123 4567",
    email: "info@lubplus.kz",
  },

  menu: [
    { id: 0, label: "Главная", href: "#home" },
    { id: 1, label: "О нас", href: "#about" },
    { id: 2, label: "Преимущества", href: "#advantages" },
    { id: 3, label: "Продукция", href: "#products" },
    { id: 4, label: "Дилерам", href: "#dealers" },
    { id: 5, label: "Контакты", href: "#contacts" },
  ],

  categories: [
    {
      id: "car",
      title: "Легковые автомобили",
      image: "/images/hero/car.webp",
      link: "#catalog-car",
    },
    {
      id: "truck",
      title: "Грузовой транспорт",
      image: "/images/products/truck.webp",
      link: "#catalog-truck",
    },
    {
      id: "moto",
      title: "Мотоциклы и квадроциклы",
      image: "/images/products/bike.webp",
      link: "#catalog-bike",
    },
    {
      id: "industrial",
      title: "Промышленные масла",
      image: "/images/hero/industrial.webp",
      link: "#catalog-industrial",
    },
  ],
};
