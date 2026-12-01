import { CreateStorefrontProfileSuggestShelveResponseDataShelves, CreateStorefrontProfileSuggestShelveResponseDataShelvesFromJSON, CreateStorefrontProfileSuggestShelveResponseDataShelvesToJSON } from './CreateStorefrontProfileSuggestShelveResponseDataShelves.ts';
export interface CreateStorefrontProfileSuggestShelveResponseData {
	shelves: Array<CreateStorefrontProfileSuggestShelveResponseDataShelves>;
}
export function CreateStorefrontProfileSuggestShelveResponseDataFromJSON(json: any): CreateStorefrontProfileSuggestShelveResponseData {
	return CreateStorefrontProfileSuggestShelveResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontProfileSuggestShelveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontProfileSuggestShelveResponseData {
	if (json == null) return json;
	return {
		'shelves': ((json['shelves'] as Array<any>).map(CreateStorefrontProfileSuggestShelveResponseDataShelvesFromJSON)),
	};
}
export function CreateStorefrontProfileSuggestShelveResponseDataToJSON(value?: CreateStorefrontProfileSuggestShelveResponseData | null): any {
	if (value == null) return value;
	return {
		'shelves': ((value.shelves as Array<any>).map(CreateStorefrontProfileSuggestShelveResponseDataShelvesToJSON)),
	};
}
