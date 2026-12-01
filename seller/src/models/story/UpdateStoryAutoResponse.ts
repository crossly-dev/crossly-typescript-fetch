import { ListStoryAutoItem, ListStoryAutoItemFromJSON, ListStoryAutoItemToJSON } from './ListStoryAutoItem.ts';
export interface UpdateStoryAutoResponse {
	data: ListStoryAutoItem;
}
export function UpdateStoryAutoResponseFromJSON(json: any): UpdateStoryAutoResponse {
	return UpdateStoryAutoResponseFromJSONTyped(json, false);
}
export function UpdateStoryAutoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStoryAutoResponse {
	if (json == null) return json;
	return {
		'data': ListStoryAutoItemFromJSON(json['data']),
	};
}
export function UpdateStoryAutoResponseToJSON(value?: UpdateStoryAutoResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStoryAutoItemToJSON(value.data),
	};
}
