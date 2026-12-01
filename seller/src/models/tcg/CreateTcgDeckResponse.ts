import { CreateTcgDeckResponseData, CreateTcgDeckResponseDataFromJSON, CreateTcgDeckResponseDataToJSON } from './CreateTcgDeckResponseData.ts';
export interface CreateTcgDeckResponse {
	data: CreateTcgDeckResponseData;
}
export function CreateTcgDeckResponseFromJSON(json: any): CreateTcgDeckResponse {
	return CreateTcgDeckResponseFromJSONTyped(json, false);
}
export function CreateTcgDeckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgDeckResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgDeckResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgDeckResponseToJSON(value?: CreateTcgDeckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgDeckResponseDataToJSON(value.data),
	};
}
