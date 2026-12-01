export interface GetBuyerEventResponseDataListings {
	slug: string;
	title: string;
	priceCents: number;
	thumbnail?: string | null;
}
export function GetBuyerEventResponseDataListingsFromJSON(json: any): GetBuyerEventResponseDataListings {
	return GetBuyerEventResponseDataListingsFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataListings {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'thumbnail': json['thumbnail'] ?? undefined,
	};
}
export function GetBuyerEventResponseDataListingsToJSON(value?: GetBuyerEventResponseDataListings | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'thumbnail': value.thumbnail,
	};
}
