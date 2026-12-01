import { GetSpatialAddressResponseData, GetSpatialAddressResponseDataFromJSON, GetSpatialAddressResponseDataToJSON } from './GetSpatialAddressResponseData.ts';
export interface GetSpatialAddressResponse {
	data: GetSpatialAddressResponseData;
}
export function GetSpatialAddressResponseFromJSON(json: any): GetSpatialAddressResponse {
	return GetSpatialAddressResponseFromJSONTyped(json, false);
}
export function GetSpatialAddressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAddressResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialAddressResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialAddressResponseToJSON(value?: GetSpatialAddressResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialAddressResponseDataToJSON(value.data),
	};
}
