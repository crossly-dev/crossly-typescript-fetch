import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmAuctionQuoteResponseData,
  GetCosmAuctionQuoteResponseDataFromJSON,
  GetCosmAuctionQuoteResponseDataFromJSONTyped,
  GetCosmAuctionQuoteResponseDataToJSON,
} from './GetCosmAuctionQuoteResponseData.ts';

export interface GetCosmAuctionQuoteResponse {
  data: GetCosmAuctionQuoteResponseData;
}

export function GetCosmAuctionQuoteResponseFromJSON(json: any): GetCosmAuctionQuoteResponse {
  return GetCosmAuctionQuoteResponseFromJSONTyped(json, false);
}

export function GetCosmAuctionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAuctionQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmAuctionQuoteResponseDataFromJSON(json['data']),
  };
}

export function GetCosmAuctionQuoteResponseToJSON(value?: GetCosmAuctionQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmAuctionQuoteResponseDataToJSON(value.data),
  };
}

