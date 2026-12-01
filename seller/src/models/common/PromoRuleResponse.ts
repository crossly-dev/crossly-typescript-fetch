import { exists, mapValues } from '../../runtime.ts';
import {
  ListPromoRulesItem,
  ListPromoRulesItemFromJSON,
  ListPromoRulesItemFromJSONTyped,
  ListPromoRulesItemToJSON,
} from '../promo/ListPromoRulesItem.ts';

export interface PromoRuleResponse {
  data: ListPromoRulesItem;
}

export function PromoRuleResponseFromJSON(json: any): PromoRuleResponse {
  return PromoRuleResponseFromJSONTyped(json, false);
}

export function PromoRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PromoRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListPromoRulesItemFromJSON(json['data']),
  };
}

export function PromoRuleResponseToJSON(value?: PromoRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListPromoRulesItemToJSON(value.data),
  };
}

