import { GetSpatialSceneWarehouseResponseData, GetSpatialSceneWarehouseResponseDataFromJSON, GetSpatialSceneWarehouseResponseDataToJSON } from './GetSpatialSceneWarehouseResponseData.ts';
export interface GetSpatialSceneWarehouseResponse {
	data: GetSpatialSceneWarehouseResponseData;
}
export function GetSpatialSceneWarehouseResponseFromJSON(json: any): GetSpatialSceneWarehouseResponse {
	return GetSpatialSceneWarehouseResponseFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialSceneWarehouseResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialSceneWarehouseResponseToJSON(value?: GetSpatialSceneWarehouseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialSceneWarehouseResponseDataToJSON(value.data),
	};
}
