import { GetWorldExperienceOrderedItem, GetWorldExperienceOrderedItemFromJSON, GetWorldExperienceOrderedItemToJSON } from '../world/GetWorldExperienceOrderedItem.ts';
export interface WorldExperienceOrderedEntryResponse {
	data: GetWorldExperienceOrderedItem;
}
export function WorldExperienceOrderedEntryResponseFromJSON(json: any): WorldExperienceOrderedEntryResponse {
	return WorldExperienceOrderedEntryResponseFromJSONTyped(json, false);
}
export function WorldExperienceOrderedEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceOrderedEntryResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceOrderedItemFromJSON(json['data']),
	};
}
export function WorldExperienceOrderedEntryResponseToJSON(value?: WorldExperienceOrderedEntryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceOrderedItemToJSON(value.data),
	};
}
