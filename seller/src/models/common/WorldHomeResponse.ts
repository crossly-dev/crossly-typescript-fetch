import { GetHomeResponse, GetHomeResponseFromJSON, GetHomeResponseToJSON } from '../home/GetHomeResponse.ts';
export interface WorldHomeResponse {
	data: GetHomeResponse;
}
export function WorldHomeResponseFromJSON(json: any): WorldHomeResponse {
	return WorldHomeResponseFromJSONTyped(json, false);
}
export function WorldHomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldHomeResponse {
	if (json == null) return json;
	return {
		'data': GetHomeResponseFromJSON(json['data']),
	};
}
export function WorldHomeResponseToJSON(value?: WorldHomeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetHomeResponseToJSON(value.data),
	};
}
