import { CreateBuyerFeedbackRequestReviews, CreateBuyerFeedbackRequestReviewsFromJSON, CreateBuyerFeedbackRequestReviewsToJSON } from './CreateBuyerFeedbackRequestReviews.ts';
export interface CreateBuyerFeedbackRequest {
	/** One entry per order. */
	reviews: Array<CreateBuyerFeedbackRequestReviews>;
}
export function CreateBuyerFeedbackRequestFromJSON(json: any): CreateBuyerFeedbackRequest {
	return CreateBuyerFeedbackRequestFromJSONTyped(json, false);
}
export function CreateBuyerFeedbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackRequest {
	if (json == null) return json;
	return {
		'reviews': ((json['reviews'] as Array<any>).map(CreateBuyerFeedbackRequestReviewsFromJSON)),
	};
}
export function CreateBuyerFeedbackRequestToJSON(value?: CreateBuyerFeedbackRequest | null): any {
	if (value == null) return value;
	return {
		'reviews': ((value.reviews as Array<any>).map(CreateBuyerFeedbackRequestReviewsToJSON)),
	};
}
