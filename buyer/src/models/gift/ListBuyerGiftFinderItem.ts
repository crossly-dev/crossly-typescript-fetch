export interface ListBuyerGiftFinderItem {
	slug: string;
	priceCents: number;
	title?: string | null;
	thumbnail?: string | null;
	salePriceCents?: number | null;
}
export function ListBuyerGiftFinderItemFromJSON(json: any): ListBuyerGiftFinderItem {
	return ListBuyerGiftFinderItemFromJSONTyped(json, false);
}
export function ListBuyerGiftFinderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftFinderItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'priceCents': json['priceCents'],
		'title': json['title'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'salePriceCents': json['salePriceCents'] ?? undefined,
	};
}
export function ListBuyerGiftFinderItemToJSON(value?: ListBuyerGiftFinderItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'priceCents': value.priceCents,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'salePriceCents': value.salePriceCents,
	};
}
