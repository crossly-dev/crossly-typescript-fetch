import { CreateWholesaleCatalogItemRequestItems, CreateWholesaleCatalogItemRequestItemsFromJSON, CreateWholesaleCatalogItemRequestItemsToJSON } from './CreateWholesaleCatalogItemRequestItems.ts';
export interface CreateWholesaleCatalogItemRequest {
	items: Array<CreateWholesaleCatalogItemRequestItems>;
}
export function CreateWholesaleCatalogItemRequestFromJSON(json: any): CreateWholesaleCatalogItemRequest {
	return CreateWholesaleCatalogItemRequestFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemRequest {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateWholesaleCatalogItemRequestItemsFromJSON)),
	};
}
export function CreateWholesaleCatalogItemRequestToJSON(value?: CreateWholesaleCatalogItemRequest | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateWholesaleCatalogItemRequestItemsToJSON)),
	};
}
