import { SearchInventoryUnitsItemIdentifiers, SearchInventoryUnitsItemIdentifiersFromJSON, SearchInventoryUnitsItemIdentifiersToJSON } from './SearchInventoryUnitsItemIdentifiers.ts';
export interface SearchInventoryUnitsItem {
	id: string;
	status: string;
	inventoryItemId: string;
	itemTitle: string;
	itemSku?: string | null;
	/** The structured location; null when none is picked (`storageBin` may still hold free text). */
	locationId?: string | null;
	locationCode?: string | null;
	locationName?: string | null;
	storageBin?: string | null;
	orderId?: string | null;
	soldAt?: string | null;
	notes?: string | null;
	createdAt: string;
	updatedAt: string;
	identifiers: Array<SearchInventoryUnitsItemIdentifiers>;
}
export function SearchInventoryUnitsItemFromJSON(json: any): SearchInventoryUnitsItem {
	return SearchInventoryUnitsItemFromJSONTyped(json, false);
}
export function SearchInventoryUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): SearchInventoryUnitsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'inventoryItemId': json['inventoryItemId'],
		'itemTitle': json['itemTitle'],
		'itemSku': json['itemSku'] ?? undefined,
		'locationId': json['locationId'] ?? undefined,
		'locationCode': json['locationCode'] ?? undefined,
		'locationName': json['locationName'] ?? undefined,
		'storageBin': json['storageBin'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'soldAt': json['soldAt'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'identifiers': ((json['identifiers'] as Array<any>).map(SearchInventoryUnitsItemIdentifiersFromJSON)),
	};
}
export function SearchInventoryUnitsItemToJSON(value?: SearchInventoryUnitsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'inventoryItemId': value.inventoryItemId,
		'itemTitle': value.itemTitle,
		'itemSku': value.itemSku,
		'locationId': value.locationId,
		'locationCode': value.locationCode,
		'locationName': value.locationName,
		'storageBin': value.storageBin,
		'orderId': value.orderId,
		'soldAt': value.soldAt,
		'notes': value.notes,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'identifiers': ((value.identifiers as Array<any>).map(SearchInventoryUnitsItemIdentifiersToJSON)),
	};
}
