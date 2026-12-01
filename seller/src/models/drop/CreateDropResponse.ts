import { ListDropMineItem, ListDropMineItemFromJSON, ListDropMineItemToJSON } from './ListDropMineItem.ts';
export interface CreateDropResponse {
	drop: ListDropMineItem;
}
export function CreateDropResponseFromJSON(json: any): CreateDropResponse {
	return CreateDropResponseFromJSONTyped(json, false);
}
export function CreateDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDropResponse {
	if (json == null) return json;
	return {
		'drop': ListDropMineItemFromJSON(json['drop']),
	};
}
export function CreateDropResponseToJSON(value?: CreateDropResponse | null): any {
	if (value == null) return value;
	return {
		'drop': ListDropMineItemToJSON(value.drop),
	};
}
