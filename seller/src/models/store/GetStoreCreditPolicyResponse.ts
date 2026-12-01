import { GetStoreCreditPolicyResponseData, GetStoreCreditPolicyResponseDataFromJSON, GetStoreCreditPolicyResponseDataToJSON } from './GetStoreCreditPolicyResponseData.ts';
export interface GetStoreCreditPolicyResponse {
	data: GetStoreCreditPolicyResponseData;
}
export function GetStoreCreditPolicyResponseFromJSON(json: any): GetStoreCreditPolicyResponse {
	return GetStoreCreditPolicyResponseFromJSONTyped(json, false);
}
export function GetStoreCreditPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditPolicyResponse {
	if (json == null) return json;
	return {
		'data': GetStoreCreditPolicyResponseDataFromJSON(json['data']),
	};
}
export function GetStoreCreditPolicyResponseToJSON(value?: GetStoreCreditPolicyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStoreCreditPolicyResponseDataToJSON(value.data),
	};
}
