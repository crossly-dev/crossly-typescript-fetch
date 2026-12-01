export interface GetBuyerCreationResponseDataReviews {
	id: string;
	rating: number;
	body?: string | null;
	buyerName?: string | null;
	creatorReply?: string | null;
	creatorRepliedAt?: string | null;
	createdAt: string;
	mine: boolean;
}
export function GetBuyerCreationResponseDataReviewsFromJSON(json: any): GetBuyerCreationResponseDataReviews {
	return GetBuyerCreationResponseDataReviewsFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseDataReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataReviews {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rating': json['rating'],
		'body': json['body'] ?? undefined,
		'buyerName': json['buyerName'] ?? undefined,
		'creatorReply': json['creatorReply'] ?? undefined,
		'creatorRepliedAt': json['creatorRepliedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'mine': json['mine'],
	};
}
export function GetBuyerCreationResponseDataReviewsToJSON(value?: GetBuyerCreationResponseDataReviews | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rating': value.rating,
		'body': value.body,
		'buyerName': value.buyerName,
		'creatorReply': value.creatorReply,
		'creatorRepliedAt': value.creatorRepliedAt,
		'createdAt': value.createdAt,
		'mine': value.mine,
	};
}
