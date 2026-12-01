import { GetSpatialSceneResponseData, GetSpatialSceneResponseDataFromJSON, GetSpatialSceneResponseDataToJSON } from './GetSpatialSceneResponseData.ts';
export interface GetSpatialSceneResponse {
	data: GetSpatialSceneResponseData;
}
export function GetSpatialSceneResponseFromJSON(json: any): GetSpatialSceneResponse {
	return GetSpatialSceneResponseFromJSONTyped(json, false);
}
export function GetSpatialSceneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialSceneResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialSceneResponseToJSON(value?: GetSpatialSceneResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialSceneResponseDataToJSON(value.data),
	};
}
