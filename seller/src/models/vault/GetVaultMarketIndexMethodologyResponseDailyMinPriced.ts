import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseDailyMinPriced {
  custom: number;
  brand: number;
  category: number;
  segment: number;
  curated: number;
  composite: number;
}

export function GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSON(json: any): GetVaultMarketIndexMethodologyResponseDailyMinPriced {
  return GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseDailyMinPriced {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'custom': json['custom'],
    'brand': json['brand'],
    'category': json['category'],
    'segment': json['segment'],
    'curated': json['curated'],
    'composite': json['composite'],
  };
}

export function GetVaultMarketIndexMethodologyResponseDailyMinPricedToJSON(value?: GetVaultMarketIndexMethodologyResponseDailyMinPriced | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'custom': value.custom,
    'brand': value.brand,
    'category': value.category,
    'segment': value.segment,
    'curated': value.curated,
    'composite': value.composite,
  };
}

