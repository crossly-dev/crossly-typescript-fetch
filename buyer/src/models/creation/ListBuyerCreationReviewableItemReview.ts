export interface ListBuyerCreationReviewableItemReview {
	id: string;
	rating: number;
	body?: string | null;
}
export function ListBuyerCreationReviewableItemReviewFromJSON(json: any): ListBuyerCreationReviewableItemReview {
	return ListBuyerCreationReviewableItemReviewFromJSONTyped(json, false);
}
export function ListBuyerCreationReviewableItemReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCreationReviewableItemReview {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rating': json['rating'],
		'body': json['body'] ?? undefined,
	};
}
export function ListBuyerCreationReviewableItemReviewToJSON(value?: ListBuyerCreationReviewableItemReview | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rating': value.rating,
		'body': value.body,
	};
}
