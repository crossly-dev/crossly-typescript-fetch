import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxLossSuggestionResponseSuggestionsLot,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSON,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSONTyped,
  GetVaultMarketTaxLossSuggestionResponseSuggestionsLotToJSON,
} from './GetVaultMarketTaxLossSuggestionResponseSuggestionsLot.ts';

export interface GetVaultMarketTaxLossSuggestionResponseSuggestions {
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  bookKey: string;
  lot: GetVaultMarketTaxLossSuggestionResponseSuggestionsLot;
  markCents: number;
  markQuality: GetVaultMarketTaxLossSuggestionResponseSuggestionsMarkQualityEnum;
  markAsOf?: string | null;
  /**
   * Mark minus cost: negative. Before selling fees.
   */
  estLossCents: number;
  /**
   * The loss as a share of the cost, in basis points (negative).
   */
  lossBps: number;
  /**
   * If it were sold today. Null when the acquisition day is not known.
   */
  term?: GetVaultMarketTaxLossSuggestionResponseSuggestionsTermEnum;
  /**
   * The first day a short lot counts as long term (YYYY-MM-DD); null when already long or not known.
   */
  longTermOn?: string | null;
  daysToLongTerm?: number | null;
  /**
   * What has to happen before it can be sold (plain words); null when it can be sold now.
   */
  blocker?: string | null;
  /**
   * The ordinary order ticket for this market, opened on the sell side. Never sells by itself.
   */
  sellHref: string;
}

export enum GetVaultMarketTaxLossSuggestionResponseSuggestionsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}/**
*/
export enum GetVaultMarketTaxLossSuggestionResponseSuggestionsTermEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponseSuggestions {
  return GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponseSuggestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': json['bookKey'],
    'lot': GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSON(json['lot']),
    'markCents': json['markCents'],
    'markQuality': json['markQuality'],
    'markAsOf': !exists(json, 'markAsOf') ? undefined : json['markAsOf'],
    'estLossCents': json['estLossCents'],
    'lossBps': json['lossBps'],
    'term': !exists(json, 'term') ? undefined : json['term'],
    'longTermOn': !exists(json, 'longTermOn') ? undefined : json['longTermOn'],
    'daysToLongTerm': !exists(json, 'daysToLongTerm') ? undefined : json['daysToLongTerm'],
    'blocker': !exists(json, 'blocker') ? undefined : json['blocker'],
    'sellHref': json['sellHref'],
  };
}

export function GetVaultMarketTaxLossSuggestionResponseSuggestionsToJSON(value?: GetVaultMarketTaxLossSuggestionResponseSuggestions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
    'lot': GetVaultMarketTaxLossSuggestionResponseSuggestionsLotToJSON(value.lot),
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'markAsOf': value.markAsOf,
    'estLossCents': value.estLossCents,
    'lossBps': value.lossBps,
    'term': value.term,
    'longTermOn': value.longTermOn,
    'daysToLongTerm': value.daysToLongTerm,
    'blocker': value.blocker,
    'sellHref': value.sellHref,
  };
}

