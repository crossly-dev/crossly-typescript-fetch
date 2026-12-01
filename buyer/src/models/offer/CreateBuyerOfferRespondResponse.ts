import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOfferRespondResponseData,
  CreateBuyerOfferRespondResponseDataFromJSON,
  CreateBuyerOfferRespondResponseDataFromJSONTyped,
  CreateBuyerOfferRespondResponseDataToJSON,
} from './CreateBuyerOfferRespondResponseData.ts';

export interface CreateBuyerOfferRespondResponse {
  data: CreateBuyerOfferRespondResponseData;
}

export function CreateBuyerOfferRespondResponseFromJSON(json: any): CreateBuyerOfferRespondResponse {
  return CreateBuyerOfferRespondResponseFromJSONTyped(json, false);
}

export function CreateBuyerOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerOfferRespondResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerOfferRespondResponseToJSON(value?: CreateBuyerOfferRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerOfferRespondResponseDataToJSON(value.data),
  };
}

