import { CreateFieldRulePreviewResponseData, CreateFieldRulePreviewResponseDataFromJSON, CreateFieldRulePreviewResponseDataToJSON } from './CreateFieldRulePreviewResponseData.ts';
export interface CreateFieldRulePreviewResponse {
	data: CreateFieldRulePreviewResponseData;
}
export function CreateFieldRulePreviewResponseFromJSON(json: any): CreateFieldRulePreviewResponse {
	return CreateFieldRulePreviewResponseFromJSONTyped(json, false);
}
export function CreateFieldRulePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateFieldRulePreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateFieldRulePreviewResponseToJSON(value?: CreateFieldRulePreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFieldRulePreviewResponseDataToJSON(value.data),
	};
}
