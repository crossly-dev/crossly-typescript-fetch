import { CreateCbxDisbursementRuleResponseData, CreateCbxDisbursementRuleResponseDataFromJSON, CreateCbxDisbursementRuleResponseDataToJSON } from './CreateCbxDisbursementRuleResponseData.ts';
export interface CreateCbxDisbursementRuleResponse {
	data: CreateCbxDisbursementRuleResponseData;
}
export function CreateCbxDisbursementRuleResponseFromJSON(json: any): CreateCbxDisbursementRuleResponse {
	return CreateCbxDisbursementRuleResponseFromJSONTyped(json, false);
}
export function CreateCbxDisbursementRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxDisbursementRuleResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxDisbursementRuleResponseToJSON(value?: CreateCbxDisbursementRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxDisbursementRuleResponseDataToJSON(value.data),
	};
}
