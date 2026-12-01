import { GetBuyerProfileResponseData, GetBuyerProfileResponseDataFromJSON, GetBuyerProfileResponseDataToJSON } from './GetBuyerProfileResponseData.ts';
export interface GetBuyerProfileResponse {
	data: GetBuyerProfileResponseData;
}
export function GetBuyerProfileResponseFromJSON(json: any): GetBuyerProfileResponse {
	return GetBuyerProfileResponseFromJSONTyped(json, false);
}
export function GetBuyerProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerProfileResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerProfileResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerProfileResponseToJSON(value?: GetBuyerProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerProfileResponseDataToJSON(value.data),
	};
}
