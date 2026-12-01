import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketplaceAdRulesItem,
  ListMarketplaceAdRulesItemFromJSON,
  ListMarketplaceAdRulesItemFromJSONTyped,
  ListMarketplaceAdRulesItemToJSON,
} from '../marketplace/ListMarketplaceAdRulesItem.ts';

export interface MarketplaceAdRuleResponse {
  data: ListMarketplaceAdRulesItem;
}

export function MarketplaceAdRuleResponseFromJSON(json: any): MarketplaceAdRuleResponse {
  return MarketplaceAdRuleResponseFromJSONTyped(json, false);
}

export function MarketplaceAdRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketplaceAdRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListMarketplaceAdRulesItemFromJSON(json['data']),
  };
}

export function MarketplaceAdRuleResponseToJSON(value?: MarketplaceAdRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListMarketplaceAdRulesItemToJSON(value.data),
  };
}

