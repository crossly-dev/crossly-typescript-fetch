export interface ListBuyerListingSellerReviewsItemMedia {
	kind: string;
	url: string;
}
export function ListBuyerListingSellerReviewsItemMediaFromJSON(json: any): ListBuyerListingSellerReviewsItemMedia {
	return ListBuyerListingSellerReviewsItemMediaFromJSONTyped(json, false);
}
export function ListBuyerListingSellerReviewsItemMediaFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsItemMedia {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'url': json['url'],
	};
}
export function ListBuyerListingSellerReviewsItemMediaToJSON(value?: ListBuyerListingSellerReviewsItemMedia | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'url': value.url,
	};
}
