import { CreateStorefrontPolicyFromTermResponseData, CreateStorefrontPolicyFromTermResponseDataFromJSON, CreateStorefrontPolicyFromTermResponseDataToJSON } from './CreateStorefrontPolicyFromTermResponseData.ts';
export interface CreateStorefrontPolicyFromTermResponse {
	data: CreateStorefrontPolicyFromTermResponseData;
}
export function CreateStorefrontPolicyFromTermResponseFromJSON(json: any): CreateStorefrontPolicyFromTermResponse {
	return CreateStorefrontPolicyFromTermResponseFromJSONTyped(json, false);
}
export function CreateStorefrontPolicyFromTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontPolicyFromTermResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontPolicyFromTermResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontPolicyFromTermResponseToJSON(value?: CreateStorefrontPolicyFromTermResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontPolicyFromTermResponseDataToJSON(value.data),
	};
}
