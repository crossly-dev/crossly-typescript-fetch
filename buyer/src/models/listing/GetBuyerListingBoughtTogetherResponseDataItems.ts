export interface GetBuyerListingBoughtTogetherResponseDataItems {
	slug: string;
	title?: string | null;
	priceCents: number;
	image?: string | null;
	sameSeller: boolean;
}
export function GetBuyerListingBoughtTogetherResponseDataItemsFromJSON(json: any): GetBuyerListingBoughtTogetherResponseDataItems {
	return GetBuyerListingBoughtTogetherResponseDataItemsFromJSONTyped(json, false);
}
export function GetBuyerListingBoughtTogetherResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponseDataItems {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'] ?? undefined,
		'priceCents': json['priceCents'],
		'image': json['image'] ?? undefined,
		'sameSeller': json['sameSeller'],
	};
}
export function GetBuyerListingBoughtTogetherResponseDataItemsToJSON(value?: GetBuyerListingBoughtTogetherResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'image': value.image,
		'sameSeller': value.sameSeller,
	};
}
