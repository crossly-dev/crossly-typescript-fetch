import { GetListingDefaultResponseData, GetListingDefaultResponseDataFromJSON, GetListingDefaultResponseDataToJSON } from './GetListingDefaultResponseData.ts';
export interface GetListingDefaultResponse {
	data: GetListingDefaultResponseData;
}
export function GetListingDefaultResponseFromJSON(json: any): GetListingDefaultResponse {
	return GetListingDefaultResponseFromJSONTyped(json, false);
}
export function GetListingDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponse {
	if (json == null) return json;
	return {
		'data': GetListingDefaultResponseDataFromJSON(json['data']),
	};
}
export function GetListingDefaultResponseToJSON(value?: GetListingDefaultResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingDefaultResponseDataToJSON(value.data),
	};
}
