import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCollectionSetResponseDataGroup {
  category: string;
  brand: string;
  model: string;
  brandSlug: string;
  modelSlug: string;
  total: number;
  owned: number;
}

export function GetBuyerCollectionSetResponseDataGroupFromJSON(json: any): GetBuyerCollectionSetResponseDataGroup {
  return GetBuyerCollectionSetResponseDataGroupFromJSONTyped(json, false);
}

export function GetBuyerCollectionSetResponseDataGroupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponseDataGroup {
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

export function GetBuyerCollectionSetResponseDataGroupToJSON(value?: GetBuyerCollectionSetResponseDataGroup | null): any {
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

