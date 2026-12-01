import { GetBuyerCreationResponseDataReviews, GetBuyerCreationResponseDataReviewsFromJSON, GetBuyerCreationResponseDataReviewsToJSON } from './GetBuyerCreationResponseDataReviews.ts';
export interface UpdateBuyerCreationReviewResponse {
	data: GetBuyerCreationResponseDataReviews;
}
export function UpdateBuyerCreationReviewResponseFromJSON(json: any): UpdateBuyerCreationReviewResponse {
	return UpdateBuyerCreationReviewResponseFromJSONTyped(json, false);
}
export function UpdateBuyerCreationReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCreationReviewResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCreationResponseDataReviewsFromJSON(json['data']),
	};
}
export function UpdateBuyerCreationReviewResponseToJSON(value?: UpdateBuyerCreationReviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCreationResponseDataReviewsToJSON(value.data),
	};
}
