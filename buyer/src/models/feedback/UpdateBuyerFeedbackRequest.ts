export interface UpdateBuyerFeedbackRequest {
	/** Overall stars, 1-5. */
	rating: number;
	/** The new comment. Omit to clear it. */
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
export function UpdateBuyerFeedbackRequestFromJSON(json: any): UpdateBuyerFeedbackRequest {
	return UpdateBuyerFeedbackRequestFromJSONTyped(json, false);
}
export function UpdateBuyerFeedbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerFeedbackRequest {
	if (json == null) return json;
	return {
		'rating': json['rating'],
		'body': json['body'] ?? undefined,
		'ratingAsDescribed': json['ratingAsDescribed'] ?? undefined,
		'ratingCommunication': json['ratingCommunication'] ?? undefined,
		'ratingShipSpeed': json['ratingShipSpeed'] ?? undefined,
		'ratingShipCost': json['ratingShipCost'] ?? undefined,
	};
}
export function UpdateBuyerFeedbackRequestToJSON(value?: UpdateBuyerFeedbackRequest | null): any {
	if (value == null) return value;
	return {
		'rating': value.rating,
		'body': value.body,
		'ratingAsDescribed': value.ratingAsDescribed,
		'ratingCommunication': value.ratingCommunication,
		'ratingShipSpeed': value.ratingShipSpeed,
		'ratingShipCost': value.ratingShipCost,
	};
}
