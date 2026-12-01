import { CreateApprovalDecideResponseData, CreateApprovalDecideResponseDataFromJSON, CreateApprovalDecideResponseDataToJSON } from './CreateApprovalDecideResponseData.ts';
export interface CreateApprovalDecideResponse {
	data: CreateApprovalDecideResponseData;
}
export function CreateApprovalDecideResponseFromJSON(json: any): CreateApprovalDecideResponse {
	return CreateApprovalDecideResponseFromJSONTyped(json, false);
}
export function CreateApprovalDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponse {
	if (json == null) return json;
	return {
		'data': CreateApprovalDecideResponseDataFromJSON(json['data']),
	};
}
export function CreateApprovalDecideResponseToJSON(value?: CreateApprovalDecideResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateApprovalDecideResponseDataToJSON(value.data),
	};
}
