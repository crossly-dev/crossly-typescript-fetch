import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex {
  slug: string;
  name: string;
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex {
  return GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
  };
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexToJSON(value?: GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
  };
}

