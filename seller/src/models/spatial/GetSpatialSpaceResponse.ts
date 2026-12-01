import { GetSpatialSpaceResponseData, GetSpatialSpaceResponseDataFromJSON, GetSpatialSpaceResponseDataToJSON } from './GetSpatialSpaceResponseData.ts';
export interface GetSpatialSpaceResponse {
	data: GetSpatialSpaceResponseData;
}
export function GetSpatialSpaceResponseFromJSON(json: any): GetSpatialSpaceResponse {
	return GetSpatialSpaceResponseFromJSONTyped(json, false);
}
export function GetSpatialSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialSpaceResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialSpaceResponseToJSON(value?: GetSpatialSpaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialSpaceResponseDataToJSON(value.data),
	};
}
