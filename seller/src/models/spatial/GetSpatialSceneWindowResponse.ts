import { GetSpatialSceneWindowResponseData, GetSpatialSceneWindowResponseDataFromJSON, GetSpatialSceneWindowResponseDataToJSON } from './GetSpatialSceneWindowResponseData.ts';
export interface GetSpatialSceneWindowResponse {
	data: GetSpatialSceneWindowResponseData;
}
export function GetSpatialSceneWindowResponseFromJSON(json: any): GetSpatialSceneWindowResponse {
	return GetSpatialSceneWindowResponseFromJSONTyped(json, false);
}
export function GetSpatialSceneWindowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWindowResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialSceneWindowResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialSceneWindowResponseToJSON(value?: GetSpatialSceneWindowResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialSceneWindowResponseDataToJSON(value.data),
	};
}
