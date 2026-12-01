import { DetectedEventEventResponseData, DetectedEventEventResponseDataFromJSON, DetectedEventEventResponseDataToJSON } from './DetectedEventEventResponseData.ts';
export interface DetectedEventEventResponse {
	data: DetectedEventEventResponseData;
}
export function DetectedEventEventResponseFromJSON(json: any): DetectedEventEventResponse {
	return DetectedEventEventResponseFromJSONTyped(json, false);
}
export function DetectedEventEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DetectedEventEventResponse {
	if (json == null) return json;
	return {
		'data': DetectedEventEventResponseDataFromJSON(json['data']),
	};
}
export function DetectedEventEventResponseToJSON(value?: DetectedEventEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': DetectedEventEventResponseDataToJSON(value.data),
	};
}
