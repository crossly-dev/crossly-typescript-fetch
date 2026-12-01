import { GetSpatialSceneAttentionResponseData, GetSpatialSceneAttentionResponseDataFromJSON, GetSpatialSceneAttentionResponseDataToJSON } from './GetSpatialSceneAttentionResponseData.ts';
export interface GetSpatialSceneAttentionResponse {
	data: GetSpatialSceneAttentionResponseData;
}
export function GetSpatialSceneAttentionResponseFromJSON(json: any): GetSpatialSceneAttentionResponse {
	return GetSpatialSceneAttentionResponseFromJSONTyped(json, false);
}
export function GetSpatialSceneAttentionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneAttentionResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialSceneAttentionResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialSceneAttentionResponseToJSON(value?: GetSpatialSceneAttentionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialSceneAttentionResponseDataToJSON(value.data),
	};
}
