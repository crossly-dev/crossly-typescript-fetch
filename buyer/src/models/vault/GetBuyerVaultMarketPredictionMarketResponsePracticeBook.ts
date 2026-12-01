import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseBookBids,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseBookBids.ts';

export interface GetBuyerVaultMarketPredictionMarketResponsePracticeBook {
  mirror: boolean;
  bids: Array<GetBuyerVaultMarketPredictionMarketResponseBookBids>;
  asks: Array<GetBuyerVaultMarketPredictionMarketResponseBookBids>;
  bestYesBid: number;
  bestYesAsk: number;
  bestNoBid: number;
}

export function GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponsePracticeBook {
  return GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponsePracticeBook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mirror': json['mirror'],
    'bids': ((json['bids'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSON)),
    'bestYesBid': json['bestYesBid'],
    'bestYesAsk': json['bestYesAsk'],
    'bestNoBid': json['bestNoBid'],
  };
}

export function GetBuyerVaultMarketPredictionMarketResponsePracticeBookToJSON(value?: GetBuyerVaultMarketPredictionMarketResponsePracticeBook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mirror': value.mirror,
    'bids': ((value.bids as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseBookBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetBuyerVaultMarketPredictionMarketResponseBookBidsToJSON)),
    'bestYesBid': value.bestYesBid,
    'bestYesAsk': value.bestYesAsk,
    'bestNoBid': value.bestNoBid,
  };
}

