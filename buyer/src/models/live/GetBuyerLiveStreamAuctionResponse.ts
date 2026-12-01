import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerLiveStreamAuctionResponseData,
  GetBuyerLiveStreamAuctionResponseDataFromJSON,
  GetBuyerLiveStreamAuctionResponseDataFromJSONTyped,
  GetBuyerLiveStreamAuctionResponseDataToJSON,
} from './GetBuyerLiveStreamAuctionResponseData.ts';

export interface GetBuyerLiveStreamAuctionResponse {
  data?: GetBuyerLiveStreamAuctionResponseData | null;
}

export function GetBuyerLiveStreamAuctionResponseFromJSON(json: any): GetBuyerLiveStreamAuctionResponse {
  return GetBuyerLiveStreamAuctionResponseFromJSONTyped(json, false);
}

export function GetBuyerLiveStreamAuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLiveStreamAuctionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerLiveStreamAuctionResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerLiveStreamAuctionResponseToJSON(value?: GetBuyerLiveStreamAuctionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerLiveStreamAuctionResponseDataToJSON(value.data),
  };
}

