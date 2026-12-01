import { SpatialSceneResponseData, SpatialSceneResponseDataFromJSON, SpatialSceneResponseDataToJSON } from './SpatialSceneResponseData.ts';
export interface SpatialSceneResponse {
	data: SpatialSceneResponseData;
}
export function SpatialSceneResponseFromJSON(json: any): SpatialSceneResponse {
	return SpatialSceneResponseFromJSONTyped(json, false);
}
export function SpatialSceneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponse {
	if (json == null) return json;
	return {
		'data': SpatialSceneResponseDataFromJSON(json['data']),
	};
}
export function SpatialSceneResponseToJSON(value?: SpatialSceneResponse | null): any {
	if (value == null) return value;
	return {
		'data': SpatialSceneResponseDataToJSON(value.data),
	};
}
