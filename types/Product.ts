export interface ProductPopup {
  intro: string;
  features: string[];
  specs: {
    api?: string;
    acea?: string;
    jaso?: string;
    type?: string;
  };
}

export interface Product {
  id: string;
  title: string;
  viscosity?: string;
  specification?: string;
  volume?: string;
  image: string;
  popup?: ProductPopup;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  products: Product[];
}
