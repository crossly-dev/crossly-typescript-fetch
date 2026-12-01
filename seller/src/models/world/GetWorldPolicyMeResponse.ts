import { GetWorldPolicyMeResponseData, GetWorldPolicyMeResponseDataFromJSON, GetWorldPolicyMeResponseDataToJSON } from './GetWorldPolicyMeResponseData.ts';
export interface GetWorldPolicyMeResponse {
	data: GetWorldPolicyMeResponseData;
}
export function GetWorldPolicyMeResponseFromJSON(json: any): GetWorldPolicyMeResponse {
	return GetWorldPolicyMeResponseFromJSONTyped(json, false);
}
export function GetWorldPolicyMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPolicyMeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPolicyMeResponseToJSON(value?: GetWorldPolicyMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPolicyMeResponseDataToJSON(value.data),
	};
}
