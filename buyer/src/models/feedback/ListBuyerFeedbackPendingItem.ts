export interface ListBuyerFeedbackPendingItem {
	purchaseId: string;
	itemTitle: string;
	imageUrl?: string | null;
	deliveredAt?: string | null;
	shippedAt?: string | null;
	orderedAt?: string | null;
	sellerName?: string | null;
}
export function ListBuyerFeedbackPendingItemFromJSON(json: any): ListBuyerFeedbackPendingItem {
	return ListBuyerFeedbackPendingItemFromJSONTyped(json, false);
}
export function ListBuyerFeedbackPendingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackPendingItem {
	if (json == null) return json;
	return {
		'purchaseId': json['purchaseId'],
		'itemTitle': json['itemTitle'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'shippedAt': json['shippedAt'] ?? undefined,
		'orderedAt': json['orderedAt'] ?? undefined,
		'sellerName': json['sellerName'] ?? undefined,
	};
}
export function ListBuyerFeedbackPendingItemToJSON(value?: ListBuyerFeedbackPendingItem | null): any {
	if (value == null) return value;
	return {
		'purchaseId': value.purchaseId,
		'itemTitle': value.itemTitle,
		'imageUrl': value.imageUrl,
		'deliveredAt': value.deliveredAt,
		'shippedAt': value.shippedAt,
		'orderedAt': value.orderedAt,
		'sellerName': value.sellerName,
	};
}
