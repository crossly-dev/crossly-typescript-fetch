import { GetToolboxAssetRatingResponseData, GetToolboxAssetRatingResponseDataFromJSON, GetToolboxAssetRatingResponseDataToJSON } from './GetToolboxAssetRatingResponseData.ts';
export interface GetToolboxAssetRatingResponse {
	data: GetToolboxAssetRatingResponseData;
}
export function GetToolboxAssetRatingResponseFromJSON(json: any): GetToolboxAssetRatingResponse {
	return GetToolboxAssetRatingResponseFromJSONTyped(json, false);
}
export function GetToolboxAssetRatingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponse {
	if (json == null) return json;
	return {
		'data': GetToolboxAssetRatingResponseDataFromJSON(json['data']),
	};
}
export function GetToolboxAssetRatingResponseToJSON(value?: GetToolboxAssetRatingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetToolboxAssetRatingResponseDataToJSON(value.data),
	};
}
