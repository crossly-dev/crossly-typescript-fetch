import { CreatePromoRulePreviewResponseData, CreatePromoRulePreviewResponseDataFromJSON, CreatePromoRulePreviewResponseDataToJSON } from './CreatePromoRulePreviewResponseData.ts';
export interface CreatePromoRulePreviewResponse {
	data: CreatePromoRulePreviewResponseData;
}
export function CreatePromoRulePreviewResponseFromJSON(json: any): CreatePromoRulePreviewResponse {
	return CreatePromoRulePreviewResponseFromJSONTyped(json, false);
}
export function CreatePromoRulePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponse {
	if (json == null) return json;
	return {
		'data': CreatePromoRulePreviewResponseDataFromJSON(json['data']),
	};
}
export function CreatePromoRulePreviewResponseToJSON(value?: CreatePromoRulePreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePromoRulePreviewResponseDataToJSON(value.data),
	};
}
