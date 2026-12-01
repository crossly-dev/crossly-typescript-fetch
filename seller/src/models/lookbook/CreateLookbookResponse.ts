import { CreateLookbookResponseData, CreateLookbookResponseDataFromJSON, CreateLookbookResponseDataToJSON } from './CreateLookbookResponseData.ts';
export interface CreateLookbookResponse {
	data: CreateLookbookResponseData;
}
export function CreateLookbookResponseFromJSON(json: any): CreateLookbookResponse {
	return CreateLookbookResponseFromJSONTyped(json, false);
}
export function CreateLookbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponse {
	if (json == null) return json;
	return {
		'data': CreateLookbookResponseDataFromJSON(json['data']),
	};
}
export function CreateLookbookResponseToJSON(value?: CreateLookbookResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLookbookResponseDataToJSON(value.data),
	};
}
