import { GetSpatialPublicResponseData, GetSpatialPublicResponseDataFromJSON, GetSpatialPublicResponseDataToJSON } from './GetSpatialPublicResponseData.ts';
export interface GetSpatialPublicResponse {
	data: GetSpatialPublicResponseData;
}
export function GetSpatialPublicResponseFromJSON(json: any): GetSpatialPublicResponse {
	return GetSpatialPublicResponseFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialPublicResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialPublicResponseToJSON(value?: GetSpatialPublicResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialPublicResponseDataToJSON(value.data),
	};
}
