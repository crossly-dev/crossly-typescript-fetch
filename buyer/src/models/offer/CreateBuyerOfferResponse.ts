import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOfferResponseData,
  CreateBuyerOfferResponseDataFromJSON,
  CreateBuyerOfferResponseDataFromJSONTyped,
  CreateBuyerOfferResponseDataToJSON,
} from './CreateBuyerOfferResponseData.ts';

export interface CreateBuyerOfferResponse {
  data: CreateBuyerOfferResponseData;
}

export function CreateBuyerOfferResponseFromJSON(json: any): CreateBuyerOfferResponse {
  return CreateBuyerOfferResponseFromJSONTyped(json, false);
}

export function CreateBuyerOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOfferResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOfferResponseToJSON(value?: CreateBuyerOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOfferResponseDataToJSON(value.data),
  };
}

