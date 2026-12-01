import { UpdateSpatialSceneShopLayoutResponseData, UpdateSpatialSceneShopLayoutResponseDataFromJSON, UpdateSpatialSceneShopLayoutResponseDataToJSON } from './UpdateSpatialSceneShopLayoutResponseData.ts';
export interface UpdateSpatialSceneShopLayoutResponse {
	data: UpdateSpatialSceneShopLayoutResponseData;
}
export function UpdateSpatialSceneShopLayoutResponseFromJSON(json: any): UpdateSpatialSceneShopLayoutResponse {
	return UpdateSpatialSceneShopLayoutResponseFromJSONTyped(json, false);
}
export function UpdateSpatialSceneShopLayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutResponse {
	if (json == null) return json;
	return {
		'data': UpdateSpatialSceneShopLayoutResponseDataFromJSON(json['data']),
	};
}
export function UpdateSpatialSceneShopLayoutResponseToJSON(value?: UpdateSpatialSceneShopLayoutResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSpatialSceneShopLayoutResponseDataToJSON(value.data),
	};
}
