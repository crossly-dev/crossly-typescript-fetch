import { UpdateSpatialSceneNodeResponseData, UpdateSpatialSceneNodeResponseDataFromJSON, UpdateSpatialSceneNodeResponseDataToJSON } from './UpdateSpatialSceneNodeResponseData.ts';
export interface UpdateSpatialSceneNodeResponse {
	data: UpdateSpatialSceneNodeResponseData;
}
export function UpdateSpatialSceneNodeResponseFromJSON(json: any): UpdateSpatialSceneNodeResponse {
	return UpdateSpatialSceneNodeResponseFromJSONTyped(json, false);
}
export function UpdateSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneNodeResponse {
	if (json == null) return json;
	return {
		'data': UpdateSpatialSceneNodeResponseDataFromJSON(json['data']),
	};
}
export function UpdateSpatialSceneNodeResponseToJSON(value?: UpdateSpatialSceneNodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSpatialSceneNodeResponseDataToJSON(value.data),
	};
}
