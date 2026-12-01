import { GetStorefrontProfileResponseData, GetStorefrontProfileResponseDataFromJSON, GetStorefrontProfileResponseDataToJSON } from './GetStorefrontProfileResponseData.ts';
export interface GetStorefrontProfileResponse {
	data: GetStorefrontProfileResponseData;
}
export function GetStorefrontProfileResponseFromJSON(json: any): GetStorefrontProfileResponse {
	return GetStorefrontProfileResponseFromJSONTyped(json, false);
}
export function GetStorefrontProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontProfileResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontProfileResponseToJSON(value?: GetStorefrontProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontProfileResponseDataToJSON(value.data),
	};
}
