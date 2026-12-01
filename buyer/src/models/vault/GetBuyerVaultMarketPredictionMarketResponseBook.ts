import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseBookBids,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseBookBidsToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseBookBids.ts';

export interface GetBuyerVaultMarketPredictionMarketResponseBook {
  mirror: boolean;
  bids: Array<GetBuyerVaultMarketPredictionMarketResponseBookBids>;
  asks: Array<GetBuyerVaultMarketPredictionMarketResponseBookBids>;
  bestYesBid: number;
  bestYesAsk: number;
  bestNoBid: number;
}

export function GetBuyerVaultMarketPredictionMarketResponseBookFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseBook {
  return GetBuyerVaultMarketPredictionMarketResponseBookFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponseBookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseBook {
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

export function GetBuyerVaultMarketPredictionMarketResponseBookToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseBook | null): any {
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

