import { GetDiscountOfferRuleResponseDataRules, GetDiscountOfferRuleResponseDataRulesFromJSON, GetDiscountOfferRuleResponseDataRulesToJSON } from './GetDiscountOfferRuleResponseDataRules.ts';
import { GetDiscountOfferRuleResponseDataWorkflows, GetDiscountOfferRuleResponseDataWorkflowsFromJSON, GetDiscountOfferRuleResponseDataWorkflowsToJSON } from './GetDiscountOfferRuleResponseDataWorkflows.ts';
export interface GetDiscountOfferRuleResponseData {
	rules: GetDiscountOfferRuleResponseDataRules;
	/** One row per marketplace: whether its workflow runs, and which workflow it is (null = never saved). */
	workflows: Array<GetDiscountOfferRuleResponseDataWorkflows>;
	updatedAt?: string | null;
}
export function GetDiscountOfferRuleResponseDataFromJSON(json: any): GetDiscountOfferRuleResponseData {
	return GetDiscountOfferRuleResponseDataFromJSONTyped(json, false);
}
export function GetDiscountOfferRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseData {
	if (json == null) return json;
	return {
		'rules': GetDiscountOfferRuleResponseDataRulesFromJSON(json['rules']),
		'workflows': ((json['workflows'] as Array<any>).map(GetDiscountOfferRuleResponseDataWorkflowsFromJSON)),
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetDiscountOfferRuleResponseDataToJSON(value?: GetDiscountOfferRuleResponseData | null): any {
	if (value == null) return value;
	return {
		'rules': GetDiscountOfferRuleResponseDataRulesToJSON(value.rules),
		'workflows': ((value.workflows as Array<any>).map(GetDiscountOfferRuleResponseDataWorkflowsToJSON)),
		'updatedAt': value.updatedAt,
	};
}
