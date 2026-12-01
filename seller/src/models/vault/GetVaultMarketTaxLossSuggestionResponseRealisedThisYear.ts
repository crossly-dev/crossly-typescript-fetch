import { exists, mapValues } from '../../runtime.ts';
/**
 * Realised so far this calendar year from vault units (the tax centre's figures), for context.
 */
export interface GetVaultMarketTaxLossSuggestionResponseRealisedThisYear {
  shortTermGainCents: number;
  longTermGainCents: number;
  sales: number;
}

export function GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponseRealisedThisYear {
  return GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSONTyped(json, false);
}

export function GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponseRealisedThisYear {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shortTermGainCents': json['shortTermGainCents'],
    'longTermGainCents': json['longTermGainCents'],
    'sales': json['sales'],
  };
}

export function GetVaultMarketTaxLossSuggestionResponseRealisedThisYearToJSON(value?: GetVaultMarketTaxLossSuggestionResponseRealisedThisYear | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shortTermGainCents': value.shortTermGainCents,
    'longTermGainCents': value.longTermGainCents,
    'sales': value.sales,
  };
}

