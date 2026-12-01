import { CreatePolicyReturnReceivedResponseData, CreatePolicyReturnReceivedResponseDataFromJSON, CreatePolicyReturnReceivedResponseDataToJSON } from './CreatePolicyReturnReceivedResponseData.ts';
export interface CreatePolicyReturnReceivedResponse {
	data: CreatePolicyReturnReceivedResponseData;
}
export function CreatePolicyReturnReceivedResponseFromJSON(json: any): CreatePolicyReturnReceivedResponse {
	return CreatePolicyReturnReceivedResponseFromJSONTyped(json, false);
}
export function CreatePolicyReturnReceivedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedResponse {
	if (json == null) return json;
	return {
		'data': CreatePolicyReturnReceivedResponseDataFromJSON(json['data']),
	};
}
export function CreatePolicyReturnReceivedResponseToJSON(value?: CreatePolicyReturnReceivedResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePolicyReturnReceivedResponseDataToJSON(value.data),
	};
}
