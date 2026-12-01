import { exists, mapValues } from '../../runtime.ts';
/**
 * Round 13: a high-value item on a reliable A/B market could be fractionalized into Vault Shares once vaulted.
 */
export interface GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize {
  estimatedShares: number;
  estimatedPriceCents: number;
  /**
   * The most the owner may keep.
   */
  maxRetainedShares: number;
  line: string;
  path: string;
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize {
  return GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeFromJSONTyped(json, false);
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'estimatedShares': json['estimatedShares'],
    'estimatedPriceCents': json['estimatedPriceCents'],
    'maxRetainedShares': json['maxRetainedShares'],
    'line': json['line'],
    'path': json['path'],
  };
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'estimatedShares': value.estimatedShares,
    'estimatedPriceCents': value.estimatedPriceCents,
    'maxRetainedShares': value.maxRetainedShares,
    'line': value.line,
    'path': value.path,
  };
}

