import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountOfferRuleSendNowResponseData,
  CreateDiscountOfferRuleSendNowResponseDataFromJSON,
  CreateDiscountOfferRuleSendNowResponseDataFromJSONTyped,
  CreateDiscountOfferRuleSendNowResponseDataToJSON,
} from './CreateDiscountOfferRuleSendNowResponseData.ts';

export interface CreateDiscountOfferRuleSendNowResponse {
  data: CreateDiscountOfferRuleSendNowResponseData;
}

export function CreateDiscountOfferRuleSendNowResponseFromJSON(json: any): CreateDiscountOfferRuleSendNowResponse {
  return CreateDiscountOfferRuleSendNowResponseFromJSONTyped(json, false);
}

export function CreateDiscountOfferRuleSendNowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountOfferRuleSendNowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountOfferRuleSendNowResponseDataFromJSON(json['data']),
  };
}

export function CreateDiscountOfferRuleSendNowResponseToJSON(value?: CreateDiscountOfferRuleSendNowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountOfferRuleSendNowResponseDataToJSON(value.data),
  };
}

