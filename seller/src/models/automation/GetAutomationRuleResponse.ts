import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationRulesItem,
  ListAutomationRulesItemFromJSON,
  ListAutomationRulesItemFromJSONTyped,
  ListAutomationRulesItemToJSON,
} from './ListAutomationRulesItem.ts';

export interface GetAutomationRuleResponse {
  rule: ListAutomationRulesItem;
}

export function GetAutomationRuleResponseFromJSON(json: any): GetAutomationRuleResponse {
  return GetAutomationRuleResponseFromJSONTyped(json, false);
}

export function GetAutomationRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': ListAutomationRulesItemFromJSON(json['rule']),
  };
}

export function GetAutomationRuleResponseToJSON(value?: GetAutomationRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': ListAutomationRulesItemToJSON(value.rule),
  };
}

