import { GetEventPolicyResponseDataRules, GetEventPolicyResponseDataRulesFromJSON, GetEventPolicyResponseDataRulesToJSON } from './GetEventPolicyResponseDataRules.ts';
export interface UpdateEventPolicyRuleResponse {
	data: GetEventPolicyResponseDataRules;
}
export function UpdateEventPolicyRuleResponseFromJSON(json: any): UpdateEventPolicyRuleResponse {
	return UpdateEventPolicyRuleResponseFromJSONTyped(json, false);
}
export function UpdateEventPolicyRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEventPolicyRuleResponse {
	if (json == null) return json;
	return {
		'data': GetEventPolicyResponseDataRulesFromJSON(json['data']),
	};
}
export function UpdateEventPolicyRuleResponseToJSON(value?: UpdateEventPolicyRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetEventPolicyResponseDataRulesToJSON(value.data),
	};
}
