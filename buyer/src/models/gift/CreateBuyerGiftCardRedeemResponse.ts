import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerGiftCardRedeemResponseData,
  CreateBuyerGiftCardRedeemResponseDataFromJSON,
  CreateBuyerGiftCardRedeemResponseDataFromJSONTyped,
  CreateBuyerGiftCardRedeemResponseDataToJSON,
} from './CreateBuyerGiftCardRedeemResponseData.ts';

export interface CreateBuyerGiftCardRedeemResponse {
  data: CreateBuyerGiftCardRedeemResponseData;
}

export function CreateBuyerGiftCardRedeemResponseFromJSON(json: any): CreateBuyerGiftCardRedeemResponse {
  return CreateBuyerGiftCardRedeemResponseFromJSONTyped(json, false);
}

export function CreateBuyerGiftCardRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRedeemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerGiftCardRedeemResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerGiftCardRedeemResponseToJSON(value?: CreateBuyerGiftCardRedeemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerGiftCardRedeemResponseDataToJSON(value.data),
  };
}

