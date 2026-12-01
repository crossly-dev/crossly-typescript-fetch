export interface BuyerHomeResponseDataGiftShelfItems {
	slug?: string | null;
	title: string;
	imageUrl?: string | null;
	priceCents: number;
	remaining: number;
}
export function BuyerHomeResponseDataGiftShelfItemsFromJSON(json: any): BuyerHomeResponseDataGiftShelfItems {
	return BuyerHomeResponseDataGiftShelfItemsFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataGiftShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGiftShelfItems {
	if (json == null) return json;
	return {
		'slug': json['slug'] ?? undefined,
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'],
		'remaining': json['remaining'],
	};
}
export function BuyerHomeResponseDataGiftShelfItemsToJSON(value?: BuyerHomeResponseDataGiftShelfItems | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'remaining': value.remaining,
	};
}
