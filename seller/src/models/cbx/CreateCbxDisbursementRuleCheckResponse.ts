import { CreateCbxDisbursementRuleCheckResponseData, CreateCbxDisbursementRuleCheckResponseDataFromJSON, CreateCbxDisbursementRuleCheckResponseDataToJSON } from './CreateCbxDisbursementRuleCheckResponseData.ts';
export interface CreateCbxDisbursementRuleCheckResponse {
	data: CreateCbxDisbursementRuleCheckResponseData;
}
export function CreateCbxDisbursementRuleCheckResponseFromJSON(json: any): CreateCbxDisbursementRuleCheckResponse {
	return CreateCbxDisbursementRuleCheckResponseFromJSONTyped(json, false);
}
export function CreateCbxDisbursementRuleCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxDisbursementRuleCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxDisbursementRuleCheckResponseToJSON(value?: CreateCbxDisbursementRuleCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxDisbursementRuleCheckResponseDataToJSON(value.data),
	};
}
