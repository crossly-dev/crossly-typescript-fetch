import { CreateWorldWorkPostingApplyResponseData, CreateWorldWorkPostingApplyResponseDataFromJSON, CreateWorldWorkPostingApplyResponseDataToJSON } from './CreateWorldWorkPostingApplyResponseData.ts';
export interface CreateWorldWorkPostingApplyResponse {
	data: CreateWorldWorkPostingApplyResponseData;
}
export function CreateWorldWorkPostingApplyResponseFromJSON(json: any): CreateWorldWorkPostingApplyResponse {
	return CreateWorldWorkPostingApplyResponseFromJSONTyped(json, false);
}
export function CreateWorldWorkPostingApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldWorkPostingApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldWorkPostingApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldWorkPostingApplyResponseToJSON(value?: CreateWorldWorkPostingApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldWorkPostingApplyResponseDataToJSON(value.data),
	};
}
