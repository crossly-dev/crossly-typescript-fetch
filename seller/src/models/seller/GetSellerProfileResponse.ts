import { GetSellerProfileResponseData, GetSellerProfileResponseDataFromJSON, GetSellerProfileResponseDataToJSON } from './GetSellerProfileResponseData.ts';
export interface GetSellerProfileResponse {
	data: GetSellerProfileResponseData;
}
export function GetSellerProfileResponseFromJSON(json: any): GetSellerProfileResponse {
	return GetSellerProfileResponseFromJSONTyped(json, false);
}
export function GetSellerProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponse {
	if (json == null) return json;
	return {
		'data': GetSellerProfileResponseDataFromJSON(json['data']),
	};
}
export function GetSellerProfileResponseToJSON(value?: GetSellerProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSellerProfileResponseDataToJSON(value.data),
	};
}
