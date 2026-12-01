import { ListCreatorItemWearablesItem, ListCreatorItemWearablesItemFromJSON, ListCreatorItemWearablesItemToJSON } from '../creator/ListCreatorItemWearablesItem.ts';
export interface CreatorItemWearableResponse {
	data: ListCreatorItemWearablesItem;
}
export function CreatorItemWearableResponseFromJSON(json: any): CreatorItemWearableResponse {
	return CreatorItemWearableResponseFromJSONTyped(json, false);
}
export function CreatorItemWearableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorItemWearableResponse {
	if (json == null) return json;
	return {
		'data': ListCreatorItemWearablesItemFromJSON(json['data']),
	};
}
export function CreatorItemWearableResponseToJSON(value?: CreatorItemWearableResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCreatorItemWearablesItemToJSON(value.data),
	};
}
