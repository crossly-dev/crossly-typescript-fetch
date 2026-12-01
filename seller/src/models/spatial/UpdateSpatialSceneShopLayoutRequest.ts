export interface UpdateSpatialSceneShopLayoutRequest {
	layout: any | null;
}
export function UpdateSpatialSceneShopLayoutRequestFromJSON(json: any): UpdateSpatialSceneShopLayoutRequest {
	return UpdateSpatialSceneShopLayoutRequestFromJSONTyped(json, false);
}
export function UpdateSpatialSceneShopLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutRequest {
	if (json == null) return json;
	return {
		'layout': json['layout'],
	};
}
export function UpdateSpatialSceneShopLayoutRequestToJSON(value?: UpdateSpatialSceneShopLayoutRequest | null): any {
	if (value == null) return value;
	return {
		'layout': value.layout,
	};
}
