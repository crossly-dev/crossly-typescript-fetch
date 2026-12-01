import { CreateOfferRuleResponseData, CreateOfferRuleResponseDataFromJSON, CreateOfferRuleResponseDataToJSON } from './CreateOfferRuleResponseData.ts';
export interface CreateOfferRuleResponse {
	data: CreateOfferRuleResponseData;
}
export function CreateOfferRuleResponseFromJSON(json: any): CreateOfferRuleResponse {
	return CreateOfferRuleResponseFromJSONTyped(json, false);
}
export function CreateOfferRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponse {
	if (json == null) return json;
	return {
		'data': CreateOfferRuleResponseDataFromJSON(json['data']),
	};
}
export function CreateOfferRuleResponseToJSON(value?: CreateOfferRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateOfferRuleResponseDataToJSON(value.data),
	};
}
