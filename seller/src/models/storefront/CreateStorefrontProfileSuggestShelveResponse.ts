import { CreateStorefrontProfileSuggestShelveResponseData, CreateStorefrontProfileSuggestShelveResponseDataFromJSON, CreateStorefrontProfileSuggestShelveResponseDataToJSON } from './CreateStorefrontProfileSuggestShelveResponseData.ts';
export interface CreateStorefrontProfileSuggestShelveResponse {
	data: CreateStorefrontProfileSuggestShelveResponseData;
}
export function CreateStorefrontProfileSuggestShelveResponseFromJSON(json: any): CreateStorefrontProfileSuggestShelveResponse {
	return CreateStorefrontProfileSuggestShelveResponseFromJSONTyped(json, false);
}
export function CreateStorefrontProfileSuggestShelveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontProfileSuggestShelveResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontProfileSuggestShelveResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontProfileSuggestShelveResponseToJSON(value?: CreateStorefrontProfileSuggestShelveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontProfileSuggestShelveResponseDataToJSON(value.data),
	};
}
