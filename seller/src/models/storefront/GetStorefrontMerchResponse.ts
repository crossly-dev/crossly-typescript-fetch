import { GetStorefrontMerchResponseData, GetStorefrontMerchResponseDataFromJSON, GetStorefrontMerchResponseDataToJSON } from './GetStorefrontMerchResponseData.ts';
export interface GetStorefrontMerchResponse {
	data: GetStorefrontMerchResponseData;
}
export function GetStorefrontMerchResponseFromJSON(json: any): GetStorefrontMerchResponse {
	return GetStorefrontMerchResponseFromJSONTyped(json, false);
}
export function GetStorefrontMerchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontMerchResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontMerchResponseToJSON(value?: GetStorefrontMerchResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontMerchResponseDataToJSON(value.data),
	};
}
