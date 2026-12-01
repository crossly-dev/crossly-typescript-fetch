export interface CreateBuyerFeedbackRequestReviews {
	/** The order. */
	purchaseId: string;
	/** Overall stars, 1-5. */
	rating: number;
	/** Optional comment. */
	body?: string;
	/** Item as described, 1-5. */
	ratingAsDescribed?: number;
	/** Communication, 1-5. */
	ratingCommunication?: number;
	/** Shipping speed, 1-5. */
	ratingShipSpeed?: number;
	/** Shipping cost, 1-5. */
	ratingShipCost?: number;
}
export function CreateBuyerFeedbackRequestReviewsFromJSON(json: any): CreateBuyerFeedbackRequestReviews {
	return CreateBuyerFeedbackRequestReviewsFromJSONTyped(json, false);
}
export function CreateBuyerFeedbackRequestReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackRequestReviews {
	if (json == null) return json;
	return {
		'purchaseId': json['purchaseId'],
		'rating': json['rating'],
		'body': json['body'] ?? undefined,
		'ratingAsDescribed': json['ratingAsDescribed'] ?? undefined,
		'ratingCommunication': json['ratingCommunication'] ?? undefined,
		'ratingShipSpeed': json['ratingShipSpeed'] ?? undefined,
		'ratingShipCost': json['ratingShipCost'] ?? undefined,
	};
}
export function CreateBuyerFeedbackRequestReviewsToJSON(value?: CreateBuyerFeedbackRequestReviews | null): any {
	if (value == null) return value;
	return {
		'purchaseId': value.purchaseId,
		'rating': value.rating,
		'body': value.body,
		'ratingAsDescribed': value.ratingAsDescribed,
		'ratingCommunication': value.ratingCommunication,
		'ratingShipSpeed': value.ratingShipSpeed,
		'ratingShipCost': value.ratingShipCost,
	};
}
