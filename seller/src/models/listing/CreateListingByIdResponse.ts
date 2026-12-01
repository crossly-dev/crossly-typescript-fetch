import { CreateListingByIdResponseItems, CreateListingByIdResponseItemsFromJSON, CreateListingByIdResponseItemsToJSON } from './CreateListingByIdResponseItems.ts';
export interface CreateListingByIdResponse {
	items: Array<CreateListingByIdResponseItems>;
}
export function CreateListingByIdResponseFromJSON(json: any): CreateListingByIdResponse {
	return CreateListingByIdResponseFromJSONTyped(json, false);
}
export function CreateListingByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingByIdResponse {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateListingByIdResponseItemsFromJSON)),
	};
}
export function CreateListingByIdResponseToJSON(value?: CreateListingByIdResponse | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateListingByIdResponseItemsToJSON)),
	};
}
