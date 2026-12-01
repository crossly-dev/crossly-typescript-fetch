import { exists } from '../../runtime.ts';
import { UpdateWholesaleCatalogItemRequestItems, UpdateWholesaleCatalogItemRequestItemsFromJSON, UpdateWholesaleCatalogItemRequestItemsToJSON } from './UpdateWholesaleCatalogItemRequestItems.ts';
import { UpdateWholesaleCatalogItemRequestSet, UpdateWholesaleCatalogItemRequestSetFromJSON, UpdateWholesaleCatalogItemRequestSetToJSON } from './UpdateWholesaleCatalogItemRequestSet.ts';
export interface UpdateWholesaleCatalogItemRequest {
	items?: Array<UpdateWholesaleCatalogItemRequestItems>;
	platformListingIds?: Array<string>;
	set?: UpdateWholesaleCatalogItemRequestSet;
}
export function UpdateWholesaleCatalogItemRequestFromJSON(json: any): UpdateWholesaleCatalogItemRequest {
	return UpdateWholesaleCatalogItemRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemRequest {
	if (json == null) return json;
	return {
		'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(UpdateWholesaleCatalogItemRequestItemsFromJSON)),
		'platformListingIds': json['platformListingIds'] ?? undefined,
		'set': !exists(json, 'set') ? undefined : UpdateWholesaleCatalogItemRequestSetFromJSON(json['set']),
	};
}
export function UpdateWholesaleCatalogItemRequestToJSON(value?: UpdateWholesaleCatalogItemRequest | null): any {
	if (value == null) return value;
	return {
		'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(UpdateWholesaleCatalogItemRequestItemsToJSON)),
		'platformListingIds': value.platformListingIds,
		'set': UpdateWholesaleCatalogItemRequestSetToJSON(value.set),
	};
}
