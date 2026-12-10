export type StoreCategoryId = 'pots' | 'grass';
export type StoreCategoryFilter = 'all' | StoreCategoryId;

export interface StoreCategory {
  id: StoreCategoryFilter;
  label: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  categoryId: StoreCategoryId;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  unitLabel: string;
  pricePaise: number;
  referenceOnly: boolean;
}

export const storeCategories: readonly StoreCategory[];
export const storeProducts: readonly StoreProduct[];
