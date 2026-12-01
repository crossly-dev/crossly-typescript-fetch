export interface GetHomeResponseGiftShelfItems {
	slug?: string | null;
	title: string;
	imageUrl?: string | null;
	priceCents: number;
	remaining: number;
}
export function GetHomeResponseGiftShelfItemsFromJSON(json: any): GetHomeResponseGiftShelfItems {
	return GetHomeResponseGiftShelfItemsFromJSONTyped(json, false);
}
export function GetHomeResponseGiftShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseGiftShelfItems {
	if (json == null) return json;
	return {
		'slug': json['slug'] ?? undefined,
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'],
		'remaining': json['remaining'],
	};
}
export function GetHomeResponseGiftShelfItemsToJSON(value?: GetHomeResponseGiftShelfItems | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'remaining': value.remaining,
	};
}
