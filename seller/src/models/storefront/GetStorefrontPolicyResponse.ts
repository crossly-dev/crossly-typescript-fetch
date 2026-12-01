import { UpdateStorefrontSettingResponseDataStorePolicies, UpdateStorefrontSettingResponseDataStorePoliciesFromJSON, UpdateStorefrontSettingResponseDataStorePoliciesToJSON } from './UpdateStorefrontSettingResponseDataStorePolicies.ts';
export interface GetStorefrontPolicyResponse {
	data: UpdateStorefrontSettingResponseDataStorePolicies;
}
export function GetStorefrontPolicyResponseFromJSON(json: any): GetStorefrontPolicyResponse {
	return GetStorefrontPolicyResponseFromJSONTyped(json, false);
}
export function GetStorefrontPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontPolicyResponse {
	if (json == null) return json;
	return {
		'data': UpdateStorefrontSettingResponseDataStorePoliciesFromJSON(json['data']),
	};
}
export function GetStorefrontPolicyResponseToJSON(value?: GetStorefrontPolicyResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateStorefrontSettingResponseDataStorePoliciesToJSON(value.data),
	};
}
