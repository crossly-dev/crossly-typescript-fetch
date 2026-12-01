export interface GetOrderResponseLineItems {
	lineKey?: string | null;
	listingId: string;
	inventoryItemId?: string | null;
	/** The MARKETPLACE's listing id (eBay item id, Poshmark listing id, ...), not Crossly's. */
	platformListingId: string;
	/** The variant SKU the marketplace reported, else the listing's SKU. */
	sku?: string | null;
	variantId?: string | null;
	quantity: number;
	/** DOLLARS per unit (salePrice / quantity, rounded to the cent). */
	unitPrice: number;
	/** DOLLARS for the line: the sale price. */
	total: number;
}
export function GetOrderResponseLineItemsFromJSON(json: any): GetOrderResponseLineItems {
	return GetOrderResponseLineItemsFromJSONTyped(json, false);
}
export function GetOrderResponseLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseLineItems {
	if (json == null) return json;
	return {
		'lineKey': json['lineKey'] ?? undefined,
		'listingId': json['listingId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'platformListingId': json['platformListingId'],
		'sku': json['sku'] ?? undefined,
		'variantId': json['variantId'] ?? undefined,
		'quantity': json['quantity'],
		'unitPrice': json['unitPrice'],
		'total': json['total'],
	};
}
export function GetOrderResponseLineItemsToJSON(value?: GetOrderResponseLineItems | null): any {
	if (value == null) return value;
	return {
		'lineKey': value.lineKey,
		'listingId': value.listingId,
		'inventoryItemId': value.inventoryItemId,
		'platformListingId': value.platformListingId,
		'sku': value.sku,
		'variantId': value.variantId,
		'quantity': value.quantity,
		'unitPrice': value.unitPrice,
		'total': value.total,
	};
}
