import { ListDetectedEventEventsItem, ListDetectedEventEventsItemFromJSON, ListDetectedEventEventsItemToJSON } from './ListDetectedEventEventsItem.ts';
export interface GetDetectedEventEventResponse {
	data: ListDetectedEventEventsItem;
}
export function GetDetectedEventEventResponseFromJSON(json: any): GetDetectedEventEventResponse {
	return GetDetectedEventEventResponseFromJSONTyped(json, false);
}
export function GetDetectedEventEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventEventResponse {
	if (json == null) return json;
	return {
		'data': ListDetectedEventEventsItemFromJSON(json['data']),
	};
}
export function GetDetectedEventEventResponseToJSON(value?: GetDetectedEventEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDetectedEventEventsItemToJSON(value.data),
	};
}
