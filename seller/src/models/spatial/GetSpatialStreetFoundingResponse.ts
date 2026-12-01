import { GetSpatialStreetFoundingResponseData, GetSpatialStreetFoundingResponseDataFromJSON, GetSpatialStreetFoundingResponseDataToJSON } from './GetSpatialStreetFoundingResponseData.ts';
export interface GetSpatialStreetFoundingResponse {
	data: GetSpatialStreetFoundingResponseData;
}
export function GetSpatialStreetFoundingResponseFromJSON(json: any): GetSpatialStreetFoundingResponse {
	return GetSpatialStreetFoundingResponseFromJSONTyped(json, false);
}
export function GetSpatialStreetFoundingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetFoundingResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialStreetFoundingResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialStreetFoundingResponseToJSON(value?: GetSpatialStreetFoundingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialStreetFoundingResponseDataToJSON(value.data),
	};
}
