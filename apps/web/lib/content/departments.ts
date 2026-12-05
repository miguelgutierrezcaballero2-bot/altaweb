/**
 * Merchandising departments — curated navigation layer over the REAL catalog.
 *
 * The product contract has no department field yet (recorded as a domain
 * follow-up in odd/tasks/webstaurant-ux-alignment.md), so the grouping lives
 * here as storefront content, keyed by real SKUs. A department with no SKUs
 * renders the honest empty state on /products — never fabricated products.
 *
 * A product may belong to several departments (a samovar is bar and cafeteria
 * equipment); the mapping is merchandising, not the product's own category.
 */

export interface Department {
  slug: string;
  name: string;
  description: string;
  /** Real product SKUs that belong to this department. */
  skus: string[];
}

export const DEPARTMENTS: Department[] = [
  {
    slug: 'bar',
    name: 'Bar',
    description:
      'Dispensadores, samovares y contenedores para la barra y el servicio de bebidas.',
    skus: ['CAF-DIS-001', 'CAF-SAM-001', 'CAF-CON-001', 'CAF-SIF-001'],
  },
  {
    slug: 'cafeteria',
    name: 'Cafetería',
    description:
      'Máquinas de café, molinos, pavas y vitrinas para tu cafetería.',
    skus: [
      'CAF-MQE-001',
      'CAF-MOL-001',
      'CAF-PAV-001',
      'CAF-SIF-001',
      'CAF-EXH-001',
      'CAF-ORG-001',
    ],
  },
  {
    slug: 'cocina',
    name: 'Cocina',
    description:
      'Cocción, preparación y corte para el día a día de la cocina.',
    skus: [
      'POL-FRE-001',
      'PZX-QUI-001',
      'POL-SAR-001',
      'POL-ABL-001',
      'POL-PRE-001',
      'POL-PPW-001',
      'PZX-IMP-001',
      'PZX-ESP-001',
      'POL-REB-001',
      'POL-EXT-001',
    ],
  },
  {
    slug: 'comedor-servicio',
    name: 'Comedor Y Servicios',
    description:
      'Vajilla, bowls y cestos para el salón y el servicio en mesa.',
    skus: ['CAF-PLA-001', 'CAF-BOW-001', 'CAF-CAM-001', 'CAF-CON-001'],
  },
  {
    slug: 'cristaleria',
    name: 'Cristalería',
    description: 'Vasos y copas para el servicio de bebidas.',
    skus: [],
  },
  {
    slug: 'vajilla',
    name: 'Vajilla',
    description: 'Platos y bowls para presentar y servir alimentos.',
    skus: ['CAF-PLA-001', 'CAF-BOW-001'],
  },
  {
    slug: 'cuberteria',
    name: 'Cubertería',
    description: 'Cubiertos para el servicio en mesa.',
    skus: [],
  },
  {
    slug: 'equipos',
    name: 'Equipos',
    description:
      'Equipamiento eléctrico y a gas: freidoras, hornos, refrigeración y extracción.',
    skus: [
      'POL-FRE-001',
      'POL-SPV-001',
      'POL-VIT-001',
      'POL-REF-001',
      'POL-REB-001',
      'POL-EXT-001',
      'CAF-MQE-001',
      'CAF-MOL-001',
      'CAF-PAV-001',
      'CAF-EXH-001',
      'CAF-SAM-001',
      'PZX-HOR-001',
      'PZX-AMA-001',
      'PZX-QUI-001',
      'PZX-IMP-001',
    ],
  },
  {
    slug: 'insumos',
    name: 'Insumos',
    description:
      'Materias primas y consumibles para la producción de tu negocio.',
    skus: [],
  },
  {
    slug: 'limpieza',
    name: 'Limpieza',
    description:
      'Lavado, cestos y organización para mantener la higiene del local.',
    skus: ['CAF-CAM-001'],
  },
  {
    slug: 'panaderia-reposteria',
    name: 'Panadería y Repostería',
    description:
      'Amasadoras y exhibidoras para panadería, pastelería y repostería.',
    skus: ['PZX-AMA-001', 'CAF-EXH-001'],
  },
];

export function findDepartment(slug: string): Department | undefined {
  return DEPARTMENTS.find((department) => department.slug === slug);
}
