import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
  acquiredAt?: string | null;
  how: string;
  basisCents: number;
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
  return GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSONTyped(json, false);
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : json['acquiredAt'],
    'how': json['how'],
    'basisCents': json['basisCents'],
  };
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotToJSON(value?: GetVaultMarketTaxLossSuggestionResponseSuggestionsLot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acquiredAt': value.acquiredAt,
    'how': value.how,
    'basisCents': value.basisCents,
  };
}

