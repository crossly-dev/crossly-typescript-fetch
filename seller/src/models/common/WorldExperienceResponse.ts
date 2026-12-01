import { ListWorldExperiencesItem, ListWorldExperiencesItemFromJSON, ListWorldExperiencesItemToJSON } from '../world/ListWorldExperiencesItem.ts';
export interface WorldExperienceResponse {
	data: ListWorldExperiencesItem;
}
export function WorldExperienceResponseFromJSON(json: any): WorldExperienceResponse {
	return WorldExperienceResponseFromJSONTyped(json, false);
}
export function WorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperiencesItemFromJSON(json['data']),
	};
}
export function WorldExperienceResponseToJSON(value?: WorldExperienceResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperiencesItemToJSON(value.data),
	};
}
