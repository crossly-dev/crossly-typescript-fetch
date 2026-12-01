export interface ListBuyerOffersItemItems {
	id: string;
	/** Listing price now, in cents. */
	priceCents: number;
	slug?: string | null;
	title?: string | null;
	thumbnail?: string | null;
	status?: string | null;
}
export function ListBuyerOffersItemItemsFromJSON(json: any): ListBuyerOffersItemItems {
	return ListBuyerOffersItemItemsFromJSONTyped(json, false);
}
export function ListBuyerOffersItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOffersItemItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function ListBuyerOffersItemItemsToJSON(value?: ListBuyerOffersItemItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
		'slug': value.slug,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'status': value.status,
	};
}
