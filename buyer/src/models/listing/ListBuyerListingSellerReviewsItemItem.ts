export interface ListBuyerListingSellerReviewsItemItem {
	title?: string | null;
	slug?: string | null;
}
export function ListBuyerListingSellerReviewsItemItemFromJSON(json: any): ListBuyerListingSellerReviewsItemItem {
	return ListBuyerListingSellerReviewsItemItemFromJSONTyped(json, false);
}
export function ListBuyerListingSellerReviewsItemItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsItemItem {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'slug': json['slug'] ?? undefined,
	};
}
export function ListBuyerListingSellerReviewsItemItemToJSON(value?: ListBuyerListingSellerReviewsItemItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'slug': value.slug,
	};
}
