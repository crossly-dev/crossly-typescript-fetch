import { CreateCbxSubjectSpendPlanResponseData, CreateCbxSubjectSpendPlanResponseDataFromJSON, CreateCbxSubjectSpendPlanResponseDataToJSON } from './CreateCbxSubjectSpendPlanResponseData.ts';
export interface CreateCbxSubjectSpendPlanResponse {
	data: CreateCbxSubjectSpendPlanResponseData;
}
export function CreateCbxSubjectSpendPlanResponseFromJSON(json: any): CreateCbxSubjectSpendPlanResponse {
	return CreateCbxSubjectSpendPlanResponseFromJSONTyped(json, false);
}
export function CreateCbxSubjectSpendPlanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxSubjectSpendPlanResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxSubjectSpendPlanResponseToJSON(value?: CreateCbxSubjectSpendPlanResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxSubjectSpendPlanResponseDataToJSON(value.data),
	};
}
