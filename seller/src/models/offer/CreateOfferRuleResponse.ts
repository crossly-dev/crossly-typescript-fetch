import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleResponseData,
  CreateOfferRuleResponseDataFromJSON,
  CreateOfferRuleResponseDataFromJSONTyped,
  CreateOfferRuleResponseDataToJSON,
} from './CreateOfferRuleResponseData.ts';

export interface CreateOfferRuleResponse {
  data: CreateOfferRuleResponseData;
}

export function CreateOfferRuleResponseFromJSON(json: any): CreateOfferRuleResponse {
  return CreateOfferRuleResponseFromJSONTyped(json, false);
}

export function CreateOfferRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateOfferRuleResponseDataFromJSON(json['data']),
  };
}

export function CreateOfferRuleResponseToJSON(value?: CreateOfferRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateOfferRuleResponseDataToJSON(value.data),
  };
}

