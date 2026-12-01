import { CreateProfileShareCardResponseData, CreateProfileShareCardResponseDataFromJSON, CreateProfileShareCardResponseDataToJSON } from './CreateProfileShareCardResponseData.ts';
export interface CreateProfileShareCardResponse {
	data: CreateProfileShareCardResponseData;
}
export function CreateProfileShareCardResponseFromJSON(json: any): CreateProfileShareCardResponse {
	return CreateProfileShareCardResponseFromJSONTyped(json, false);
}
export function CreateProfileShareCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardResponse {
	if (json == null) return json;
	return {
		'data': CreateProfileShareCardResponseDataFromJSON(json['data']),
	};
}
export function CreateProfileShareCardResponseToJSON(value?: CreateProfileShareCardResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateProfileShareCardResponseDataToJSON(value.data),
	};
}
