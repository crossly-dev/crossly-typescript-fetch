import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionMarketResponseBook,
  GetVaultMarketPredictionMarketResponseBookFromJSON,
  GetVaultMarketPredictionMarketResponseBookFromJSONTyped,
  GetVaultMarketPredictionMarketResponseBookToJSON,
} from './GetVaultMarketPredictionMarketResponseBook.ts';
import {
  GetVaultMarketPredictionMarketResponsePracticeBook,
  GetVaultMarketPredictionMarketResponsePracticeBookFromJSON,
  GetVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped,
  GetVaultMarketPredictionMarketResponsePracticeBookToJSON,
} from './GetVaultMarketPredictionMarketResponsePracticeBook.ts';
import {
  GetVaultMarketPredictionMarketResponseRules,
  GetVaultMarketPredictionMarketResponseRulesFromJSON,
  GetVaultMarketPredictionMarketResponseRulesFromJSONTyped,
  GetVaultMarketPredictionMarketResponseRulesToJSON,
} from './GetVaultMarketPredictionMarketResponseRules.ts';
import {
  GetVaultMarketPredictionMarketResponseSettlements,
  GetVaultMarketPredictionMarketResponseSettlementsFromJSON,
  GetVaultMarketPredictionMarketResponseSettlementsFromJSONTyped,
  GetVaultMarketPredictionMarketResponseSettlementsToJSON,
} from './GetVaultMarketPredictionMarketResponseSettlements.ts';
import {
  GetVaultMarketPredictionMarketResponseTrades,
  GetVaultMarketPredictionMarketResponseTradesFromJSON,
  GetVaultMarketPredictionMarketResponseTradesFromJSONTyped,
  GetVaultMarketPredictionMarketResponseTradesToJSON,
} from './GetVaultMarketPredictionMarketResponseTrades.ts';
import {
  GetVaultMarketPredictionVenueResponse,
  GetVaultMarketPredictionVenueResponseFromJSON,
  GetVaultMarketPredictionVenueResponseFromJSONTyped,
  GetVaultMarketPredictionVenueResponseToJSON,
} from './GetVaultMarketPredictionVenueResponse.ts';
import {
  ListVaultMarketPredictionMarketsItem,
  ListVaultMarketPredictionMarketsItemFromJSON,
  ListVaultMarketPredictionMarketsItemFromJSONTyped,
  ListVaultMarketPredictionMarketsItemToJSON,
} from './ListVaultMarketPredictionMarketsItem.ts';
import {
  ListVaultMarketPredictionPositionsItem,
  ListVaultMarketPredictionPositionsItemFromJSON,
  ListVaultMarketPredictionPositionsItemFromJSONTyped,
  ListVaultMarketPredictionPositionsItemToJSON,
} from './ListVaultMarketPredictionPositionsItem.ts';

export interface GetVaultMarketPredictionMarketResponse {
  market: ListVaultMarketPredictionMarketsItem;
  venue: GetVaultMarketPredictionVenueResponse;
  book?: GetVaultMarketPredictionMarketResponseBook | null;
  practiceBook: GetVaultMarketPredictionMarketResponsePracticeBook;
  trades: Array<GetVaultMarketPredictionMarketResponseTrades>;
  settlements: Array<GetVaultMarketPredictionMarketResponseSettlements>;
  rules?: GetVaultMarketPredictionMarketResponseRules | null;
  mine: Array<ListVaultMarketPredictionPositionsItem>;
  riskLine: string;
  practiceLabel: string;
  derivedPriceNote: string;
}

export function GetVaultMarketPredictionMarketResponseFromJSON(json: any): GetVaultMarketPredictionMarketResponse {
  return GetVaultMarketPredictionMarketResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'market': ListVaultMarketPredictionMarketsItemFromJSON(json['market']),
    'venue': GetVaultMarketPredictionVenueResponseFromJSON(json['venue']),
    'book': !exists(json, 'book') ? undefined : GetVaultMarketPredictionMarketResponseBookFromJSON(json['book']),
    'practiceBook': GetVaultMarketPredictionMarketResponsePracticeBookFromJSON(json['practiceBook']),
    'trades': ((json['trades'] as Array<any>).map(GetVaultMarketPredictionMarketResponseTradesFromJSON)),
    'settlements': ((json['settlements'] as Array<any>).map(GetVaultMarketPredictionMarketResponseSettlementsFromJSON)),
    'rules': !exists(json, 'rules') ? undefined : GetVaultMarketPredictionMarketResponseRulesFromJSON(json['rules']),
    'mine': ((json['mine'] as Array<any>).map(ListVaultMarketPredictionPositionsItemFromJSON)),
    'riskLine': json['riskLine'],
    'practiceLabel': json['practiceLabel'],
    'derivedPriceNote': json['derivedPriceNote'],
  };
}

export function GetVaultMarketPredictionMarketResponseToJSON(value?: GetVaultMarketPredictionMarketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'market': ListVaultMarketPredictionMarketsItemToJSON(value.market),
    'venue': GetVaultMarketPredictionVenueResponseToJSON(value.venue),
    'book': GetVaultMarketPredictionMarketResponseBookToJSON(value.book),
    'practiceBook': GetVaultMarketPredictionMarketResponsePracticeBookToJSON(value.practiceBook),
    'trades': ((value.trades as Array<any>).map(GetVaultMarketPredictionMarketResponseTradesToJSON)),
    'settlements': ((value.settlements as Array<any>).map(GetVaultMarketPredictionMarketResponseSettlementsToJSON)),
    'rules': GetVaultMarketPredictionMarketResponseRulesToJSON(value.rules),
    'mine': ((value.mine as Array<any>).map(ListVaultMarketPredictionPositionsItemToJSON)),
    'riskLine': value.riskLine,
    'practiceLabel': value.practiceLabel,
    'derivedPriceNote': value.derivedPriceNote,
  };
}

