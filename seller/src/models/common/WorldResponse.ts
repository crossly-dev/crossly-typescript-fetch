import { WorldResponseData, WorldResponseDataFromJSON, WorldResponseDataToJSON } from './WorldResponseData.ts';
export interface WorldResponse {
	data: WorldResponseData;
}
export function WorldResponseFromJSON(json: any): WorldResponse {
	return WorldResponseFromJSONTyped(json, false);
}
export function WorldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse {
	if (json == null) return json;
	return {
		'data': WorldResponseDataFromJSON(json['data']),
	};
}
export function WorldResponseToJSON(value?: WorldResponse | null): any {
	if (value == null) return value;
	return {
		'data': WorldResponseDataToJSON(value.data),
	};
}
