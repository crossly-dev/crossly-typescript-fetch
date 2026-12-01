import { DetectedEventEventResponseDataEvent, DetectedEventEventResponseDataEventFromJSON, DetectedEventEventResponseDataEventToJSON } from './DetectedEventEventResponseDataEvent.ts';
export interface DetectedEventEventResponseData {
	event: DetectedEventEventResponseDataEvent;
}
export function DetectedEventEventResponseDataFromJSON(json: any): DetectedEventEventResponseData {
	return DetectedEventEventResponseDataFromJSONTyped(json, false);
}
export function DetectedEventEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DetectedEventEventResponseData {
	if (json == null) return json;
	return {
		'event': DetectedEventEventResponseDataEventFromJSON(json['event']),
	};
}
export function DetectedEventEventResponseDataToJSON(value?: DetectedEventEventResponseData | null): any {
	if (value == null) return value;
	return {
		'event': DetectedEventEventResponseDataEventToJSON(value.event),
	};
}
