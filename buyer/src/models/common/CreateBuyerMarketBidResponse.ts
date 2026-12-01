import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerMarketBidResponseData,
  CreateBuyerMarketBidResponseDataFromJSON,
  CreateBuyerMarketBidResponseDataFromJSONTyped,
  CreateBuyerMarketBidResponseDataToJSON,
} from './CreateBuyerMarketBidResponseData.ts';

export interface CreateBuyerMarketBidResponse {
  data: CreateBuyerMarketBidResponseData;
}

export function CreateBuyerMarketBidResponseFromJSON(json: any): CreateBuyerMarketBidResponse {
  return CreateBuyerMarketBidResponseFromJSONTyped(json, false);
}

export function CreateBuyerMarketBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMarketBidResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerMarketBidResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerMarketBidResponseToJSON(value?: CreateBuyerMarketBidResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerMarketBidResponseDataToJSON(value.data),
  };
}

