import { ListCreatorItemModelsItem, ListCreatorItemModelsItemFromJSON, ListCreatorItemModelsItemToJSON } from '../creator/ListCreatorItemModelsItem.ts';
export interface CreatorItemModelResponse {
	data: ListCreatorItemModelsItem;
}
export function CreatorItemModelResponseFromJSON(json: any): CreatorItemModelResponse {
	return CreatorItemModelResponseFromJSONTyped(json, false);
}
export function CreatorItemModelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorItemModelResponse {
	if (json == null) return json;
	return {
		'data': ListCreatorItemModelsItemFromJSON(json['data']),
	};
}
export function CreatorItemModelResponseToJSON(value?: CreatorItemModelResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCreatorItemModelsItemToJSON(value.data),
	};
}
