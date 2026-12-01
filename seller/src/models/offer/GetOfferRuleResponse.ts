import { ListOfferRulesItem, ListOfferRulesItemFromJSON, ListOfferRulesItemToJSON } from './ListOfferRulesItem.ts';
export interface GetOfferRuleResponse {
	data: ListOfferRulesItem;
}
export function GetOfferRuleResponseFromJSON(json: any): GetOfferRuleResponse {
	return GetOfferRuleResponseFromJSONTyped(json, false);
}
export function GetOfferRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOfferRuleResponse {
	if (json == null) return json;
	return {
		'data': ListOfferRulesItemFromJSON(json['data']),
	};
}
export function GetOfferRuleResponseToJSON(value?: GetOfferRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListOfferRulesItemToJSON(value.data),
	};
}
