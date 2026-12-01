export interface ListBuyerCatalogListingSoldHistoryItem {
	/** Per-unit item price the buyer paid, in cents — excludes shipping and tax. */
	priceCents: number;
	quantity: number;
	soldAt: string;
}
export function ListBuyerCatalogListingSoldHistoryItemFromJSON(json: any): ListBuyerCatalogListingSoldHistoryItem {
	return ListBuyerCatalogListingSoldHistoryItemFromJSONTyped(json, false);
}
export function ListBuyerCatalogListingSoldHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogListingSoldHistoryItem {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'quantity': json['quantity'],
		'soldAt': json['soldAt'],
	};
}
export function ListBuyerCatalogListingSoldHistoryItemToJSON(value?: ListBuyerCatalogListingSoldHistoryItem | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'quantity': value.quantity,
		'soldAt': value.soldAt,
	};
}
