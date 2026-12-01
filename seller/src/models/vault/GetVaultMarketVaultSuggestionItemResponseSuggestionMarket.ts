import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
  tier: GetVaultMarketVaultSuggestionItemResponseSuggestionMarketTierEnum;
  tierLabel: string;
  markCents?: number | null;
  markQuality: string;
  bestBidCents?: number | null;
  bestAskCents?: number | null;
  spreadBps?: number | null;
}

export enum GetVaultMarketVaultSuggestionItemResponseSuggestionMarketTierEnum {
  C = 'C',
  A = 'A',
  B = 'B',
  D = 'D'
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
  return GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSONTyped(json, false);
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': json['tier'],
    'tierLabel': json['tierLabel'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
    'spreadBps': !exists(json, 'spreadBps') ? undefined : json['spreadBps'],
  };
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionMarket | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'tierLabel': value.tierLabel,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'spreadBps': value.spreadBps,
  };
}

