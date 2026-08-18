/** Lightweight preview model for Phase 2 UI. Full BusinessDefinition arrives in Phase 3. */
export interface BusinessPreview {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  imagePath: string;
  accentColor: string;
  initialCapital: number;
  initialCustomers: number;
  initialReputation: number;
}

export interface MockGameSnapshot {
  businessId: string;
  businessName: string;
  currentYear: number;
  currentMonth: number;
  capital: number;
  revenue: number;
  expenses: number;
  profit: number;
  customers: number;
  reputation: number;
}
