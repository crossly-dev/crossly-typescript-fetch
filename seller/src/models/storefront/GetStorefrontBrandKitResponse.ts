import { GetStorefrontBrandKitResponseData, GetStorefrontBrandKitResponseDataFromJSON, GetStorefrontBrandKitResponseDataToJSON } from './GetStorefrontBrandKitResponseData.ts';
export interface GetStorefrontBrandKitResponse {
	data: GetStorefrontBrandKitResponseData;
}
export function GetStorefrontBrandKitResponseFromJSON(json: any): GetStorefrontBrandKitResponse {
	return GetStorefrontBrandKitResponseFromJSONTyped(json, false);
}
export function GetStorefrontBrandKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontBrandKitResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontBrandKitResponseToJSON(value?: GetStorefrontBrandKitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontBrandKitResponseDataToJSON(value.data),
	};
}
