import { GetToolboxAssetResponseData, GetToolboxAssetResponseDataFromJSON, GetToolboxAssetResponseDataToJSON } from './GetToolboxAssetResponseData.ts';
export interface GetToolboxAssetResponse {
	data: GetToolboxAssetResponseData;
}
export function GetToolboxAssetResponseFromJSON(json: any): GetToolboxAssetResponse {
	return GetToolboxAssetResponseFromJSONTyped(json, false);
}
export function GetToolboxAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponse {
	if (json == null) return json;
	return {
		'data': GetToolboxAssetResponseDataFromJSON(json['data']),
	};
}
export function GetToolboxAssetResponseToJSON(value?: GetToolboxAssetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetToolboxAssetResponseDataToJSON(value.data),
	};
}
