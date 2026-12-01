import { GetStorefrontShippingResponseData, GetStorefrontShippingResponseDataFromJSON, GetStorefrontShippingResponseDataToJSON } from './GetStorefrontShippingResponseData.ts';
export interface GetStorefrontShippingResponse {
	data: GetStorefrontShippingResponseData;
}
export function GetStorefrontShippingResponseFromJSON(json: any): GetStorefrontShippingResponse {
	return GetStorefrontShippingResponseFromJSONTyped(json, false);
}
export function GetStorefrontShippingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontShippingResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontShippingResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontShippingResponseToJSON(value?: GetStorefrontShippingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontShippingResponseDataToJSON(value.data),
	};
}
