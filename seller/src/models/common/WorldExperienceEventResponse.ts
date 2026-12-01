import { ListWorldExperienceEventsItem, ListWorldExperienceEventsItemFromJSON, ListWorldExperienceEventsItemToJSON } from '../world/ListWorldExperienceEventsItem.ts';
export interface WorldExperienceEventResponse {
	data: ListWorldExperienceEventsItem;
}
export function WorldExperienceEventResponseFromJSON(json: any): WorldExperienceEventResponse {
	return WorldExperienceEventResponseFromJSONTyped(json, false);
}
export function WorldExperienceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceEventResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceEventsItemFromJSON(json['data']),
	};
}
export function WorldExperienceEventResponseToJSON(value?: WorldExperienceEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceEventsItemToJSON(value.data),
	};
}
