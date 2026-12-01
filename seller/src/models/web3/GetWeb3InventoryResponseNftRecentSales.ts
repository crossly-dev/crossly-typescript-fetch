export interface GetWeb3InventoryResponseNftRecentSales {
	marketplace: string;
	priceWei?: string | null;
	occurredAt: Date;
	txHash?: string | null;
}
export function GetWeb3InventoryResponseNftRecentSalesFromJSON(json: any): GetWeb3InventoryResponseNftRecentSales {
	return GetWeb3InventoryResponseNftRecentSalesFromJSONTyped(json, false);
}
export function GetWeb3InventoryResponseNftRecentSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3InventoryResponseNftRecentSales {
	if (json == null) return json;
	return {
		'marketplace': json['marketplace'],
		'priceWei': json['priceWei'] ?? undefined,
		'occurredAt': (new Date(json['occurredAt'])),
		'txHash': json['txHash'] ?? undefined,
	};
}
export function GetWeb3InventoryResponseNftRecentSalesToJSON(value?: GetWeb3InventoryResponseNftRecentSales | null): any {
	if (value == null) return value;
	return {
		'marketplace': value.marketplace,
		'priceWei': value.priceWei,
		'occurredAt': (value.occurredAt.toISOString()),
		'txHash': value.txHash,
	};
}
