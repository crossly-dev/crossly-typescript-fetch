import { UpdateSpatialSceneCosmeticResponseData, UpdateSpatialSceneCosmeticResponseDataFromJSON, UpdateSpatialSceneCosmeticResponseDataToJSON } from './UpdateSpatialSceneCosmeticResponseData.ts';
export interface UpdateSpatialSceneCosmeticResponse {
	data: UpdateSpatialSceneCosmeticResponseData;
}
export function UpdateSpatialSceneCosmeticResponseFromJSON(json: any): UpdateSpatialSceneCosmeticResponse {
	return UpdateSpatialSceneCosmeticResponseFromJSONTyped(json, false);
}
export function UpdateSpatialSceneCosmeticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneCosmeticResponse {
	if (json == null) return json;
	return {
		'data': UpdateSpatialSceneCosmeticResponseDataFromJSON(json['data']),
	};
}
export function UpdateSpatialSceneCosmeticResponseToJSON(value?: UpdateSpatialSceneCosmeticResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSpatialSceneCosmeticResponseDataToJSON(value.data),
	};
}
