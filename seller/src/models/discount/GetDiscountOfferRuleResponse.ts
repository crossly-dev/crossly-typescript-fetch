import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountOfferRuleResponseData,
  GetDiscountOfferRuleResponseDataFromJSON,
  GetDiscountOfferRuleResponseDataFromJSONTyped,
  GetDiscountOfferRuleResponseDataToJSON,
} from './GetDiscountOfferRuleResponseData.ts';

export interface GetDiscountOfferRuleResponse {
  data: GetDiscountOfferRuleResponseData;
}

export function GetDiscountOfferRuleResponseFromJSON(json: any): GetDiscountOfferRuleResponse {
  return GetDiscountOfferRuleResponseFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDiscountOfferRuleResponseDataFromJSON(json['data']),
  };
}

export function GetDiscountOfferRuleResponseToJSON(value?: GetDiscountOfferRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDiscountOfferRuleResponseDataToJSON(value.data),
  };
}

