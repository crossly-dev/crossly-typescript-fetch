import { ListWorldExperienceExperienceEventsItem, ListWorldExperienceExperienceEventsItemFromJSON, ListWorldExperienceExperienceEventsItemToJSON } from '../world/ListWorldExperienceExperienceEventsItem.ts';
export interface WorldExperienceExperienceEventResponse {
	data: ListWorldExperienceExperienceEventsItem;
}
export function WorldExperienceExperienceEventResponseFromJSON(json: any): WorldExperienceExperienceEventResponse {
	return WorldExperienceExperienceEventResponseFromJSONTyped(json, false);
}
export function WorldExperienceExperienceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceExperienceEventResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceExperienceEventsItemFromJSON(json['data']),
	};
}
export function WorldExperienceExperienceEventResponseToJSON(value?: WorldExperienceExperienceEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceExperienceEventsItemToJSON(value.data),
	};
}
