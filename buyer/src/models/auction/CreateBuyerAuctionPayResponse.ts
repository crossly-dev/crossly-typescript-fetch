import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAuctionPayResponseData,
  CreateBuyerAuctionPayResponseDataFromJSON,
  CreateBuyerAuctionPayResponseDataFromJSONTyped,
  CreateBuyerAuctionPayResponseDataToJSON,
} from './CreateBuyerAuctionPayResponseData.ts';

export interface CreateBuyerAuctionPayResponse {
  data: CreateBuyerAuctionPayResponseData;
}

export function CreateBuyerAuctionPayResponseFromJSON(json: any): CreateBuyerAuctionPayResponse {
  return CreateBuyerAuctionPayResponseFromJSONTyped(json, false);
}

export function CreateBuyerAuctionPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionPayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerAuctionPayResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerAuctionPayResponseToJSON(value?: CreateBuyerAuctionPayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerAuctionPayResponseDataToJSON(value.data),
  };
}

