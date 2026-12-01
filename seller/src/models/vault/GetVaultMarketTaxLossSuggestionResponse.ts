import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxLossSuggestionResponseRealisedThisYear,
  GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSON,
  GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSONTyped,
  GetVaultMarketTaxLossSuggestionResponseRealisedThisYearToJSON,
} from './GetVaultMarketTaxLossSuggestionResponseRealisedThisYear.ts';
import {
  GetVaultMarketTaxLossSuggestionResponseSuggestions,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSON,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSONTyped,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsToJSON,
} from './GetVaultMarketTaxLossSuggestionResponseSuggestions.ts';
import {
  GetVaultMarketTaxLossSuggestionResponseTotals,
  GetVaultMarketTaxLossSuggestionResponseTotalsFromJSON,
  GetVaultMarketTaxLossSuggestionResponseTotalsFromJSONTyped,
  GetVaultMarketTaxLossSuggestionResponseTotalsToJSON,
} from './GetVaultMarketTaxLossSuggestionResponseTotals.ts';

export interface GetVaultMarketTaxLossSuggestionResponse {
  asOf: string;
  year: number;
  daysLeftInYear: number;
  suggestions: Array<GetVaultMarketTaxLossSuggestionResponseSuggestions>;
  totals: GetVaultMarketTaxLossSuggestionResponseTotals;
  realisedThisYear: GetVaultMarketTaxLossSuggestionResponseRealisedThisYear;
  disclosure: string;
  notes: Array<string>;
}

export function GetVaultMarketTaxLossSuggestionResponseFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponse {
  return GetVaultMarketTaxLossSuggestionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketTaxLossSuggestionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'year': json['year'],
    'daysLeftInYear': json['daysLeftInYear'],
    'suggestions': ((json['suggestions'] as Array<any>).map(GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSON)),
    'totals': GetVaultMarketTaxLossSuggestionResponseTotalsFromJSON(json['totals']),
    'realisedThisYear': GetVaultMarketTaxLossSuggestionResponseRealisedThisYearFromJSON(json['realisedThisYear']),
    'disclosure': json['disclosure'],
    'notes': json['notes'],
  };
}

export function GetVaultMarketTaxLossSuggestionResponseToJSON(value?: GetVaultMarketTaxLossSuggestionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'year': value.year,
    'daysLeftInYear': value.daysLeftInYear,
    'suggestions': ((value.suggestions as Array<any>).map(GetVaultMarketTaxLossSuggestionResponseSuggestionsToJSON)),
    'totals': GetVaultMarketTaxLossSuggestionResponseTotalsToJSON(value.totals),
    'realisedThisYear': GetVaultMarketTaxLossSuggestionResponseRealisedThisYearToJSON(value.realisedThisYear),
    'disclosure': value.disclosure,
    'notes': value.notes,
  };
}

