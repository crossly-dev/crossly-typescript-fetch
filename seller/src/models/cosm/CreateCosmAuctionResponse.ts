import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmAuctionResponseData,
  CreateCosmAuctionResponseDataFromJSON,
  CreateCosmAuctionResponseDataFromJSONTyped,
  CreateCosmAuctionResponseDataToJSON,
} from './CreateCosmAuctionResponseData.ts';

export interface CreateCosmAuctionResponse {
  data: CreateCosmAuctionResponseData;
}

export function CreateCosmAuctionResponseFromJSON(json: any): CreateCosmAuctionResponse {
  return CreateCosmAuctionResponseFromJSONTyped(json, false);
}

export function CreateCosmAuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAuctionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmAuctionResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmAuctionResponseToJSON(value?: CreateCosmAuctionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmAuctionResponseDataToJSON(value.data),
  };
}

