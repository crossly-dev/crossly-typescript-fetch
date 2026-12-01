import { GetToolboxAssetRatingResponseDataItems, GetToolboxAssetRatingResponseDataItemsFromJSON, GetToolboxAssetRatingResponseDataItemsToJSON } from './GetToolboxAssetRatingResponseDataItems.ts';
export interface UpdateToolboxAssetRatingMineResponse {
	data: GetToolboxAssetRatingResponseDataItems;
}
export function UpdateToolboxAssetRatingMineResponseFromJSON(json: any): UpdateToolboxAssetRatingMineResponse {
	return UpdateToolboxAssetRatingMineResponseFromJSONTyped(json, false);
}
export function UpdateToolboxAssetRatingMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRatingMineResponse {
	if (json == null) return json;
	return {
		'data': GetToolboxAssetRatingResponseDataItemsFromJSON(json['data']),
	};
}
export function UpdateToolboxAssetRatingMineResponseToJSON(value?: UpdateToolboxAssetRatingMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetToolboxAssetRatingResponseDataItemsToJSON(value.data),
	};
}
