import { BusinessPreview } from '../models/ui-preview.models';
import { businessImagePath } from '../constants/asset-paths.constants';

/**
 * Demo businesses for UI navigation (Phase 2).
 * Numeric values are fictional placeholders — not real market data.
 */
export const MOCK_BUSINESSES: readonly BusinessPreview[] = [
  {
    id: 'carpentry',
    name: 'Carpintería',
    shortDescription: 'Muebles a medida y trabajos en madera.',
    description:
      'Administrá un taller de carpintería: pedidos, materiales y reputación en el barrio.',
    imagePath: businessImagePath('carpinteria', 'cover.svg'),
    accentColor: '#8b5e3c',
    initialCapital: 450_000,
    initialCustomers: 18,
    initialReputation: 3,
  },
  {
    id: 'cafe',
    name: 'Cafetería',
    shortDescription: 'Café de especialidad y panadería casera.',
    description:
      'Gestioná una cafetería de barrio: carta, personal y la fidelidad de tus clientes.',
    imagePath: businessImagePath('cafeteria', 'cover.svg'),
    accentColor: '#6f4e37',
    initialCapital: 380_000,
    initialCustomers: 42,
    initialReputation: 3.5,
  },
  {
    id: 'clothing',
    name: 'Tienda de ropa',
    shortDescription: 'Moda local con temporada y escaparate.',
    description:
      'Armá el local, elegí stock y cuidá la experiencia de compra.',
    imagePath: businessImagePath('tienda-ropa', 'cover.svg'),
    accentColor: '#3d5a80',
    initialCapital: 520_000,
    initialCustomers: 30,
    initialReputation: 3,
  },
  {
    id: 'mechanic',
    name: 'Taller mecánico',
    shortDescription: 'Servicio automotor confiable del barrio.',
    description:
      'Organizá turnos, repuestos y la confianza de quienes dejan su auto.',
    imagePath: businessImagePath('taller-mecanico', 'cover.svg'),
    accentColor: '#4a5568',
    initialCapital: 600_000,
    initialCustomers: 22,
    initialReputation: 3,
  },
  {
    id: 'nursery',
    name: 'Vivero',
    shortDescription: 'Plantas, jardinería y asesoramiento verde.',
    description:
      'Equilibrá stock estacional, cuidados y la comunidad de aficionados.',
    imagePath: businessImagePath('vivero', 'cover.svg'),
    accentColor: '#3f7d4e',
    initialCapital: 320_000,
    initialCustomers: 28,
    initialReputation: 3.5,
  },
  {
    id: 'pizzeria',
    name: 'Pizzería',
    shortDescription: 'Horno caliente y delivery del vecindario.',
    description:
      'Coordiná cocina, delivery y la calidad que te diferencia.',
    imagePath: businessImagePath('pizzeria', 'cover.svg'),
    accentColor: '#b85c38',
    initialCapital: 410_000,
    initialCustomers: 55,
    initialReputation: 3,
  },
] as const;

export function findMockBusiness(id: string): BusinessPreview | undefined {
  return MOCK_BUSINESSES.find((business) => business.id === id);
}
