import { GetListingCustomDataResponseData, GetListingCustomDataResponseDataFromJSON, GetListingCustomDataResponseDataToJSON } from './GetListingCustomDataResponseData.ts';
export interface GetListingCustomDataResponse {
	data: GetListingCustomDataResponseData;
}
export function GetListingCustomDataResponseFromJSON(json: any): GetListingCustomDataResponse {
	return GetListingCustomDataResponseFromJSONTyped(json, false);
}
export function GetListingCustomDataResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCustomDataResponse {
	if (json == null) return json;
	return {
		'data': GetListingCustomDataResponseDataFromJSON(json['data']),
	};
}
export function GetListingCustomDataResponseToJSON(value?: GetListingCustomDataResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingCustomDataResponseDataToJSON(value.data),
	};
}
