import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceCollectionsItem {
  category: string;
  brand: string;
  model: string;
  brandSlug: string;
  modelSlug: string;
  /**
   * Pieces in the set (the directory's count).
   */
  total: number;
  /**
   * Of those, how many the owner has.
   */
  owned: number;
}

export function ListWorldPlaceCollectionsItemFromJSON(json: any): ListWorldPlaceCollectionsItem {
  return ListWorldPlaceCollectionsItemFromJSONTyped(json, false);
}

export function ListWorldPlaceCollectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceCollectionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': json['category'],
    'brand': json['brand'],
    'model': json['model'],
    'brandSlug': json['brandSlug'],
    'modelSlug': json['modelSlug'],
    'total': json['total'],
    'owned': json['owned'],
  };
}

export function ListWorldPlaceCollectionsItemToJSON(value?: ListWorldPlaceCollectionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'brand': value.brand,
    'model': value.model,
    'brandSlug': value.brandSlug,
    'modelSlug': value.modelSlug,
    'total': value.total,
    'owned': value.owned,
  };
}

