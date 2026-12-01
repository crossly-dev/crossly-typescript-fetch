import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAuctionRetractResponseData,
  CreateBuyerAuctionRetractResponseDataFromJSON,
  CreateBuyerAuctionRetractResponseDataFromJSONTyped,
  CreateBuyerAuctionRetractResponseDataToJSON,
} from './CreateBuyerAuctionRetractResponseData.ts';

export interface CreateBuyerAuctionRetractResponse {
  data: CreateBuyerAuctionRetractResponseData;
}

export function CreateBuyerAuctionRetractResponseFromJSON(json: any): CreateBuyerAuctionRetractResponse {
  return CreateBuyerAuctionRetractResponseFromJSONTyped(json, false);
}

export function CreateBuyerAuctionRetractResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionRetractResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerAuctionRetractResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerAuctionRetractResponseToJSON(value?: CreateBuyerAuctionRetractResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerAuctionRetractResponseDataToJSON(value.data),
  };
}

