import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxLossSuggestionResponseTotals {
  count: number;
  shortTermLossCents: number;
  longTermLossCents: number;
  /**
   * Lots whose acquisition day is not known (term unknown).
   */
  unknownTermLossCents: number;
  totalLossCents: number;
  /**
   * Units held at a loss that are free to sell now.
   */
  sellableNow: number;
  /**
   * Held units whose cost is not known (sent in from outside): add your own.
   */
  unknownCostCount: number;
  /**
   * Held units with no mark (no market price yet).
   */
  noMarkCount: number;
}

export function GetVaultMarketTaxLossSuggestionResponseTotalsFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponseTotals {
  return GetVaultMarketTaxLossSuggestionResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxLossSuggestionResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'shortTermLossCents': json['shortTermLossCents'],
    'longTermLossCents': json['longTermLossCents'],
    'unknownTermLossCents': json['unknownTermLossCents'],
    'totalLossCents': json['totalLossCents'],
    'sellableNow': json['sellableNow'],
    'unknownCostCount': json['unknownCostCount'],
    'noMarkCount': json['noMarkCount'],
  };
}

export function GetVaultMarketTaxLossSuggestionResponseTotalsToJSON(value?: GetVaultMarketTaxLossSuggestionResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'shortTermLossCents': value.shortTermLossCents,
    'longTermLossCents': value.longTermLossCents,
    'unknownTermLossCents': value.unknownTermLossCents,
    'totalLossCents': value.totalLossCents,
    'sellableNow': value.sellableNow,
    'unknownCostCount': value.unknownCostCount,
    'noMarkCount': value.noMarkCount,
  };
}

