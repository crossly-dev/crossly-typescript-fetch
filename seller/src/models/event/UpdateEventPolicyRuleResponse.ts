import { exists, mapValues } from '../../runtime.ts';
import {
  GetEventPolicyResponseDataRules,
  GetEventPolicyResponseDataRulesFromJSON,
  GetEventPolicyResponseDataRulesFromJSONTyped,
  GetEventPolicyResponseDataRulesToJSON,
} from './GetEventPolicyResponseDataRules.ts';

export interface UpdateEventPolicyRuleResponse {
  data: GetEventPolicyResponseDataRules;
}

export function UpdateEventPolicyRuleResponseFromJSON(json: any): UpdateEventPolicyRuleResponse {
  return UpdateEventPolicyRuleResponseFromJSONTyped(json, false);
}

export function UpdateEventPolicyRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEventPolicyRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetEventPolicyResponseDataRulesFromJSON(json['data']),
  };
}

export function UpdateEventPolicyRuleResponseToJSON(value?: UpdateEventPolicyRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetEventPolicyResponseDataRulesToJSON(value.data),
  };
}

