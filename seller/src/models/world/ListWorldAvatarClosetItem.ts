export interface ListWorldAvatarClosetItem {
	receiptId: string;
	itemTitle: string;
	itemBrand?: string | null;
	itemSize?: string | null;
	itemImageUrl?: string | null;
	marketSkuId?: string | null;
	marketVariantId?: string | null;
	identifierKeys: Array<string>;
	quantity: number;
	purchasedAt: string;
	sourcePlatform: string;
}
export function ListWorldAvatarClosetItemFromJSON(json: any): ListWorldAvatarClosetItem {
	return ListWorldAvatarClosetItemFromJSONTyped(json, false);
}
export function ListWorldAvatarClosetItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarClosetItem {
	if (json == null) return json;
	return {
		'receiptId': json['receiptId'],
		'itemTitle': json['itemTitle'],
		'itemBrand': json['itemBrand'] ?? undefined,
		'itemSize': json['itemSize'] ?? undefined,
		'itemImageUrl': json['itemImageUrl'] ?? undefined,
		'marketSkuId': json['marketSkuId'] ?? undefined,
		'marketVariantId': json['marketVariantId'] ?? undefined,
		'identifierKeys': json['identifierKeys'],
		'quantity': json['quantity'],
		'purchasedAt': json['purchasedAt'],
		'sourcePlatform': json['sourcePlatform'],
	};
}
export function ListWorldAvatarClosetItemToJSON(value?: ListWorldAvatarClosetItem | null): any {
	if (value == null) return value;
	return {
		'receiptId': value.receiptId,
		'itemTitle': value.itemTitle,
		'itemBrand': value.itemBrand,
		'itemSize': value.itemSize,
		'itemImageUrl': value.itemImageUrl,
		'marketSkuId': value.marketSkuId,
		'marketVariantId': value.marketVariantId,
		'identifierKeys': value.identifierKeys,
		'quantity': value.quantity,
		'purchasedAt': value.purchasedAt,
		'sourcePlatform': value.sourcePlatform,
	};
}
