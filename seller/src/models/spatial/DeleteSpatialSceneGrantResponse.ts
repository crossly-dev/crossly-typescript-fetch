import { DeleteSpatialSceneGrantResponseData, DeleteSpatialSceneGrantResponseDataFromJSON, DeleteSpatialSceneGrantResponseDataToJSON } from './DeleteSpatialSceneGrantResponseData.ts';
export interface DeleteSpatialSceneGrantResponse {
	data: DeleteSpatialSceneGrantResponseData;
}
export function DeleteSpatialSceneGrantResponseFromJSON(json: any): DeleteSpatialSceneGrantResponse {
	return DeleteSpatialSceneGrantResponseFromJSONTyped(json, false);
}
export function DeleteSpatialSceneGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneGrantResponse {
	if (json == null) return json;
	return {
		'data': DeleteSpatialSceneGrantResponseDataFromJSON(json['data']),
	};
}
export function DeleteSpatialSceneGrantResponseToJSON(value?: DeleteSpatialSceneGrantResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteSpatialSceneGrantResponseDataToJSON(value.data),
	};
}
