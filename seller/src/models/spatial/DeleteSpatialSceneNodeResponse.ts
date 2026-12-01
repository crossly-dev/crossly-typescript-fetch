import { DeleteSpatialSceneNodeResponseData, DeleteSpatialSceneNodeResponseDataFromJSON, DeleteSpatialSceneNodeResponseDataToJSON } from './DeleteSpatialSceneNodeResponseData.ts';
export interface DeleteSpatialSceneNodeResponse {
	data: DeleteSpatialSceneNodeResponseData;
}
export function DeleteSpatialSceneNodeResponseFromJSON(json: any): DeleteSpatialSceneNodeResponse {
	return DeleteSpatialSceneNodeResponseFromJSONTyped(json, false);
}
export function DeleteSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeResponse {
	if (json == null) return json;
	return {
		'data': DeleteSpatialSceneNodeResponseDataFromJSON(json['data']),
	};
}
export function DeleteSpatialSceneNodeResponseToJSON(value?: DeleteSpatialSceneNodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteSpatialSceneNodeResponseDataToJSON(value.data),
	};
}
