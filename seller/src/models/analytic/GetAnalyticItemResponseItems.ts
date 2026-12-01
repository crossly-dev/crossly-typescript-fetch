export interface GetAnalyticItemResponseItems {
	saleId: string;
	inventoryItemId?: string | null;
	listingId?: string | null;
	platformListingId?: string | null;
	imageUrl?: string | null;
	platform: string;
	platformOrderId?: string | null;
	itemTitle?: string | null;
	itemBrand?: string | null;
	itemSku?: string | null;
	detailsPending: boolean;
	salePrice?: number | null;
	platformFee?: number | null;
	shippingCost?: number | null;
	costOfGoods?: number | null;
	netProfit?: number | null;
	marginPct?: number | null;
	daysToSell?: number | null;
	detectedAt: Date;
}
export function GetAnalyticItemResponseItemsFromJSON(json: any): GetAnalyticItemResponseItems {
	return GetAnalyticItemResponseItemsFromJSONTyped(json, false);
}
export function GetAnalyticItemResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemResponseItems {
	if (json == null) return json;
	return {
		'saleId': json['saleId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'itemBrand': json['itemBrand'] ?? undefined,
		'itemSku': json['itemSku'] ?? undefined,
		'detailsPending': json['detailsPending'],
		'salePrice': json['salePrice'] ?? undefined,
		'platformFee': json['platformFee'] ?? undefined,
		'shippingCost': json['shippingCost'] ?? undefined,
		'costOfGoods': json['costOfGoods'] ?? undefined,
		'netProfit': json['netProfit'] ?? undefined,
		'marginPct': json['marginPct'] ?? undefined,
		'daysToSell': json['daysToSell'] ?? undefined,
		'detectedAt': (new Date(json['detectedAt'])),
	};
}
export function GetAnalyticItemResponseItemsToJSON(value?: GetAnalyticItemResponseItems | null): any {
	if (value == null) return value;
	return {
		'saleId': value.saleId,
		'inventoryItemId': value.inventoryItemId,
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'imageUrl': value.imageUrl,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'itemTitle': value.itemTitle,
		'itemBrand': value.itemBrand,
		'itemSku': value.itemSku,
		'detailsPending': value.detailsPending,
		'salePrice': value.salePrice,
		'platformFee': value.platformFee,
		'shippingCost': value.shippingCost,
		'costOfGoods': value.costOfGoods,
		'netProfit': value.netProfit,
		'marginPct': value.marginPct,
		'daysToSell': value.daysToSell,
		'detectedAt': (value.detectedAt.toISOString()),
	};
}
