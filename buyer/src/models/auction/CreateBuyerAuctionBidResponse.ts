import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAuctionBidResponseData,
  CreateBuyerAuctionBidResponseDataFromJSON,
  CreateBuyerAuctionBidResponseDataFromJSONTyped,
  CreateBuyerAuctionBidResponseDataToJSON,
} from './CreateBuyerAuctionBidResponseData.ts';

export interface CreateBuyerAuctionBidResponse {
  data: CreateBuyerAuctionBidResponseData;
}

export function CreateBuyerAuctionBidResponseFromJSON(json: any): CreateBuyerAuctionBidResponse {
  return CreateBuyerAuctionBidResponseFromJSONTyped(json, false);
}

export function CreateBuyerAuctionBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionBidResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerAuctionBidResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerAuctionBidResponseToJSON(value?: CreateBuyerAuctionBidResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerAuctionBidResponseDataToJSON(value.data),
  };
}

