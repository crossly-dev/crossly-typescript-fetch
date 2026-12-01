import { ListWorldOutfitsItem, ListWorldOutfitsItemFromJSON, ListWorldOutfitsItemToJSON } from './ListWorldOutfitsItem.ts';
export interface UpdateWorldOutfitResponse {
	data: ListWorldOutfitsItem;
}
export function UpdateWorldOutfitResponseFromJSON(json: any): UpdateWorldOutfitResponse {
	return UpdateWorldOutfitResponseFromJSONTyped(json, false);
}
export function UpdateWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldOutfitResponse {
	if (json == null) return json;
	return {
		'data': ListWorldOutfitsItemFromJSON(json['data']),
	};
}
export function UpdateWorldOutfitResponseToJSON(value?: UpdateWorldOutfitResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldOutfitsItemToJSON(value.data),
	};
}
