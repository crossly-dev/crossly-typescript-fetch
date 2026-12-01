import { ListEventsItem, ListEventsItemFromJSON, ListEventsItemToJSON } from '../event/ListEventsItem.ts';
export interface EventResponse {
	data: ListEventsItem;
}
export function EventResponseFromJSON(json: any): EventResponse {
	return EventResponseFromJSONTyped(json, false);
}
export function EventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): EventResponse {
	if (json == null) return json;
	return {
		'data': ListEventsItemFromJSON(json['data']),
	};
}
export function EventResponseToJSON(value?: EventResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListEventsItemToJSON(value.data),
	};
}
