import { GetSpatialStreetResponseData, GetSpatialStreetResponseDataFromJSON, GetSpatialStreetResponseDataToJSON } from './GetSpatialStreetResponseData.ts';
export interface GetSpatialStreetResponse {
	data: GetSpatialStreetResponseData;
}
export function GetSpatialStreetResponseFromJSON(json: any): GetSpatialStreetResponse {
	return GetSpatialStreetResponseFromJSONTyped(json, false);
}
export function GetSpatialStreetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialStreetResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialStreetResponseToJSON(value?: GetSpatialStreetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialStreetResponseDataToJSON(value.data),
	};
}
