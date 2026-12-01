export interface GetBuyerCreationResponseDataViewerReview {
	id: string;
	rating: number;
	body?: string | null;
	buyerName?: string | null;
	creatorReply?: string | null;
	creatorRepliedAt?: string | null;
	createdAt: string;
	mine: boolean;
}
export function GetBuyerCreationResponseDataViewerReviewFromJSON(json: any): GetBuyerCreationResponseDataViewerReview {
	return GetBuyerCreationResponseDataViewerReviewFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseDataViewerReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataViewerReview {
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
export function GetBuyerCreationResponseDataViewerReviewToJSON(value?: GetBuyerCreationResponseDataViewerReview | null): any {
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
