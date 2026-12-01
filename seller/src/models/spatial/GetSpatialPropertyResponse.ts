import { GetSpatialPropertyResponseData, GetSpatialPropertyResponseDataFromJSON, GetSpatialPropertyResponseDataToJSON } from './GetSpatialPropertyResponseData.ts';
export interface GetSpatialPropertyResponse {
	data: GetSpatialPropertyResponseData;
}
export function GetSpatialPropertyResponseFromJSON(json: any): GetSpatialPropertyResponse {
	return GetSpatialPropertyResponseFromJSONTyped(json, false);
}
export function GetSpatialPropertyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialPropertyResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialPropertyResponseToJSON(value?: GetSpatialPropertyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialPropertyResponseDataToJSON(value.data),
	};
}
