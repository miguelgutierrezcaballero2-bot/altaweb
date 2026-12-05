export interface ProductReference {
  name: string;
  href: string;
  imageUrl: string;
  catalogProduct: {
    description: string;
    price: number;
    categorySlug: 'pollerias' | 'cafeterias' | 'pizzerias';
    sku: string;
    stock: number;
    rating: number;
  };
}

export const OFFER_PRODUCT_REFERENCES: ProductReference[] = [
  {
    name: 'Cargas Best Whip de óxido nitroso (N2O), 24 unidades',
    href: 'https://altacocina.com.pe/producto/cargas-best-whip-de-oxido-nitroso-n%e2%82%82o-24-und/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2025/07/Cargas-best-whip-1024x1024.webp',
    catalogProduct: {
      description:
        'Paquete de 24 cargas de óxido nitroso para sifones de cocina, ideal para montar crema y preparar espumas.',
      price: 145000,
      categorySlug: 'cafeterias',
      sku: 'BW-N2O-24',
      stock: 18,
      rating: 4.7,
    },
  },
  {
    name: 'Guantes Chef Master de alta temperatura 06030CM',
    href: 'https://altacocina.com.pe/producto/guantes-alta-temperatura-chef-master-06030cm/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2025/07/06030CM-1024x1024.webp',
    catalogProduct: {
      description:
        'Guantes Chef Master para proteger las manos al manipular utensilios y recipientes calientes en la cocina.',
      price: 125000,
      categorySlug: 'pollerias',
      sku: '06030CM',
      stock: 8,
      rating: 4.6,
    },
  },
  {
    name: 'Coche de servicio Cambro de 3 niveles BC340KD-110',
    href: 'https://altacocina.com.pe/producto/coche-de-servicio-cambro-3-niveles-bc340kd-110/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2025/08/BC340KD-110-1024x1024.webp',
    catalogProduct: {
      description:
        'Coche Cambro de tres niveles para organizar y trasladar vajilla, utensilios e insumos de servicio.',
      price: 680000,
      categorySlug: 'cafeterias',
      sku: 'BC340KD-110',
      stock: 6,
      rating: 4.8,
    },
  },
  {
    name: 'Vaso Cristar liso Lex bebida 8.5 oz, set de 48 (#0044AL)',
    href: 'https://altacocina.com.pe/producto/vaso-cristar-liso-lex-bebida-8-5-oz-252-ml-0044al-set-x48/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2025/09/0044al-1024x1024.webp',
    catalogProduct: {
      description:
        'Set de 48 vasos Cristar Lex de 8.5 oz (252 ml), pensado para servir bebidas.',
      price: 220000,
      categorySlug: 'cafeterias',
      sku: '0044AL-48',
      stock: 36,
      rating: 4.7,
    },
  },
  {
    name: 'Cuchara Cambro Deli perforada negra SPOP11CW-110',
    href: 'https://altacocina.com.pe/producto/cuchara-cambro-de-policarbonato-deli-perforada-negro-spop11cw-110/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/03/SPOP11CW-110-1024x1024.webp',
    catalogProduct: {
      description:
        'Cuchara perforada Cambro Deli en color negro para servir alimentos y escurrir líquidos.',
      price: 110000,
      categorySlug: 'cafeterias',
      sku: 'SPOP11CW-110',
      stock: 12,
      rating: 4.6,
    },
  },
];

export const PROMOTION_PRODUCT_REFERENCES: ProductReference[] = [
  {
    name: 'Samovar Baño María Tramontina de acero inoxidable con hornallas, 9.06 L',
    href: 'https://altacocina.com.pe/producto/samovar-bano-maria-tramontina-de-acero-inoxidable-con-hornallas-9-06-l-61045-210/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/12/61045210-300x300.webp',
    catalogProduct: {
      description:
        'Samovar Tramontina de acero inoxidable con capacidad de 9.06 L y hornallas para servicio tipo buffet.',
      price: 410000,
      categorySlug: 'cafeterias',
      sku: '61045-210',
      stock: 8,
      rating: 4.8,
    },
  },
  {
    name: 'Juego de vajilla Dulce Navidad Corona, 16 piezas',
    href: 'https://altacocina.com.pe/producto/juego-de-vajilla-dulce-navidad-16-piezas-vajillas-corona-vl184j040116/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/11/VL184J040116-300x300.webp',
    catalogProduct: {
      description:
        'Juego de vajilla Corona de 16 piezas con diseño Dulce Navidad para presentar comidas en celebraciones.',
      price: 280000,
      categorySlug: 'cafeterias',
      sku: 'VL184J040116',
      stock: 6,
      rating: 4.8,
    },
  },
  {
    name: 'Juego de vajilla Ho Ho Ho Corona, 16 piezas',
    href: 'https://altacocina.com.pe/producto/juego-de-vajilla-ho-ho-ho-de-16-piezas-corona-vl146l040116/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/11/VL146L040116-300x300.webp',
    catalogProduct: {
      description:
        'Juego de vajilla Corona de 16 piezas con diseño Ho Ho Ho para mesas de temporada.',
      price: 270000,
      categorySlug: 'cafeterias',
      sku: 'VL146L040116',
      stock: 6,
      rating: 4.7,
    },
  },
  {
    name: 'Canastilla Winco para tacos TB-8 de 6 pulgadas',
    href: 'https://altacocina.com.pe/producto/canastilla-winco-para-tacos-tb-8-de-6/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/07/Canastilla-winco-para-tacos-TB-8-de-6-300x300.jpg',
    catalogProduct: {
      description:
        'Canastilla Winco de 6 pulgadas para presentar tacos y mantenerlos listos para el servicio.',
      price: 115000,
      categorySlug: 'pizzerias',
      sku: 'TB-8-6',
      stock: 15,
      rating: 4.5,
    },
  },
  {
    name: 'Molinillo Tramontina Utilita de vidrio para sal o pimienta',
    href: 'https://altacocina.com.pe/producto/molinillo-de-sal-o-pimienta-tramontina-utilita-de-vidrio-con-molino-de-ceramica-25688-000/',
    imageUrl:
      'https://altacocina.com.pe/wp-content/uploads/2026/12/25688000-300x300.webp',
    catalogProduct: {
      description:
        'Molinillo Tramontina Utilità de vidrio con mecanismo cerámico para moler sal o pimienta.',
      price: 130000,
      categorySlug: 'cafeterias',
      sku: '25688-000',
      stock: 12,
      rating: 4.6,
    },
  },
];
