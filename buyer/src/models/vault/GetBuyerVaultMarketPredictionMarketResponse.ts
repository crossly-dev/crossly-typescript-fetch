import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseBook,
  GetBuyerVaultMarketPredictionMarketResponseBookFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseBookFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseBookToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseBook.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponsePracticeBook,
  GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSON,
  GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponsePracticeBookToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponsePracticeBook.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseRules,
  GetBuyerVaultMarketPredictionMarketResponseRulesFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseRulesFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseRulesToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseRules.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseSettlements,
  GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseSettlementsToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseSettlements.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseTrades,
  GetBuyerVaultMarketPredictionMarketResponseTradesFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseTradesFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseTradesToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseTrades.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseVenue,
  GetBuyerVaultMarketPredictionMarketResponseVenueFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseVenueFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseVenueToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseVenue.ts';
import {
  ListBuyerVaultMarketPredictionMarketsItem,
  ListBuyerVaultMarketPredictionMarketsItemFromJSON,
  ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped,
  ListBuyerVaultMarketPredictionMarketsItemToJSON,
} from './ListBuyerVaultMarketPredictionMarketsItem.ts';
import {
  ListBuyerVaultMarketPredictionPositionsItem,
  ListBuyerVaultMarketPredictionPositionsItemFromJSON,
  ListBuyerVaultMarketPredictionPositionsItemFromJSONTyped,
  ListBuyerVaultMarketPredictionPositionsItemToJSON,
} from './ListBuyerVaultMarketPredictionPositionsItem.ts';

export interface GetBuyerVaultMarketPredictionMarketResponse {
  market: ListBuyerVaultMarketPredictionMarketsItem;
  venue: GetBuyerVaultMarketPredictionMarketResponseVenue;
  book?: GetBuyerVaultMarketPredictionMarketResponseBook | null;
  practiceBook: GetBuyerVaultMarketPredictionMarketResponsePracticeBook;
  trades: Array<GetBuyerVaultMarketPredictionMarketResponseTrades>;
  settlements: Array<GetBuyerVaultMarketPredictionMarketResponseSettlements>;
  rules?: GetBuyerVaultMarketPredictionMarketResponseRules | null;
  mine: Array<ListBuyerVaultMarketPredictionPositionsItem>;
  riskLine: string;
  practiceLabel: string;
  derivedPriceNote: string;
}

export function GetBuyerVaultMarketPredictionMarketResponseFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponse {
  return GetBuyerVaultMarketPredictionMarketResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'market': ListBuyerVaultMarketPredictionMarketsItemFromJSON(json['market']),
    'venue': GetBuyerVaultMarketPredictionMarketResponseVenueFromJSON(json['venue']),
    'book': !exists(json, 'book') ? undefined : GetBuyerVaultMarketPredictionMarketResponseBookFromJSON(json['book']),
    'practiceBook': GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSON(json['practiceBook']),
    'trades': ((json['trades'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseTradesFromJSON)),
    'settlements': ((json['settlements'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSON)),
    'rules': !exists(json, 'rules') ? undefined : GetBuyerVaultMarketPredictionMarketResponseRulesFromJSON(json['rules']),
    'mine': ((json['mine'] as Array<any>).map(ListBuyerVaultMarketPredictionPositionsItemFromJSON)),
    'riskLine': json['riskLine'],
    'practiceLabel': json['practiceLabel'],
    'derivedPriceNote': json['derivedPriceNote'],
  };
}

export function GetBuyerVaultMarketPredictionMarketResponseToJSON(value?: GetBuyerVaultMarketPredictionMarketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'market': ListBuyerVaultMarketPredictionMarketsItemToJSON(value.market),
    'venue': GetBuyerVaultMarketPredictionMarketResponseVenueToJSON(value.venue),
    'book': GetBuyerVaultMarketPredictionMarketResponseBookToJSON(value.book),
    'practiceBook': GetBuyerVaultMarketPredictionMarketResponsePracticeBookToJSON(value.practiceBook),
    'trades': ((value.trades as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseTradesToJSON)),
    'settlements': ((value.settlements as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseSettlementsToJSON)),
    'rules': GetBuyerVaultMarketPredictionMarketResponseRulesToJSON(value.rules),
    'mine': ((value.mine as Array<any>).map(ListBuyerVaultMarketPredictionPositionsItemToJSON)),
    'riskLine': value.riskLine,
    'practiceLabel': value.practiceLabel,
    'derivedPriceNote': value.derivedPriceNote,
  };
}

