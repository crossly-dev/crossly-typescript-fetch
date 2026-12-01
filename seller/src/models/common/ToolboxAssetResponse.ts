import { ListToolboxMineItem, ListToolboxMineItemFromJSON, ListToolboxMineItemToJSON } from '../toolbox/ListToolboxMineItem.ts';
export interface ToolboxAssetResponse {
	data: ListToolboxMineItem;
}
export function ToolboxAssetResponseFromJSON(json: any): ToolboxAssetResponse {
	return ToolboxAssetResponseFromJSONTyped(json, false);
}
export function ToolboxAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ToolboxAssetResponse {
	if (json == null) return json;
	return {
		'data': ListToolboxMineItemFromJSON(json['data']),
	};
}
export function ToolboxAssetResponseToJSON(value?: ToolboxAssetResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListToolboxMineItemToJSON(value.data),
	};
}
