import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerGiftCardResponseData,
  CreateBuyerGiftCardResponseDataFromJSON,
  CreateBuyerGiftCardResponseDataFromJSONTyped,
  CreateBuyerGiftCardResponseDataToJSON,
} from './CreateBuyerGiftCardResponseData.ts';

export interface CreateBuyerGiftCardResponse {
  data: CreateBuyerGiftCardResponseData;
}

export function CreateBuyerGiftCardResponseFromJSON(json: any): CreateBuyerGiftCardResponse {
  return CreateBuyerGiftCardResponseFromJSONTyped(json, false);
}

export function CreateBuyerGiftCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerGiftCardResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerGiftCardResponseToJSON(value?: CreateBuyerGiftCardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerGiftCardResponseDataToJSON(value.data),
  };
}

