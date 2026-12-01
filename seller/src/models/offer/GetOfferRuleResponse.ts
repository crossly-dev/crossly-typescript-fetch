import { exists, mapValues } from '../../runtime.ts';
import {
  ListOfferRulesItem,
  ListOfferRulesItemFromJSON,
  ListOfferRulesItemFromJSONTyped,
  ListOfferRulesItemToJSON,
} from './ListOfferRulesItem.ts';

export interface GetOfferRuleResponse {
  data: ListOfferRulesItem;
}

export function GetOfferRuleResponseFromJSON(json: any): GetOfferRuleResponse {
  return GetOfferRuleResponseFromJSONTyped(json, false);
}

export function GetOfferRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOfferRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListOfferRulesItemFromJSON(json['data']),
  };
}

export function GetOfferRuleResponseToJSON(value?: GetOfferRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListOfferRulesItemToJSON(value.data),
  };
}

