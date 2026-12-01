import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerAuctionMeResponseData,
  GetBuyerAuctionMeResponseDataFromJSON,
  GetBuyerAuctionMeResponseDataFromJSONTyped,
  GetBuyerAuctionMeResponseDataToJSON,
} from './GetBuyerAuctionMeResponseData.ts';

export interface GetBuyerAuctionMeResponse {
  data: GetBuyerAuctionMeResponseData;
}

export function GetBuyerAuctionMeResponseFromJSON(json: any): GetBuyerAuctionMeResponse {
  return GetBuyerAuctionMeResponseFromJSONTyped(json, false);
}

export function GetBuyerAuctionMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAuctionMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerAuctionMeResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerAuctionMeResponseToJSON(value?: GetBuyerAuctionMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerAuctionMeResponseDataToJSON(value.data),
  };
}

