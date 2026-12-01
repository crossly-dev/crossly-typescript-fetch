export interface GetWorldTransparencyResponseDataPublishReviews {
	approved: number;
	rejected: number;
	changesRequested: number;
}
export function GetWorldTransparencyResponseDataPublishReviewsFromJSON(json: any): GetWorldTransparencyResponseDataPublishReviews {
	return GetWorldTransparencyResponseDataPublishReviewsFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseDataPublishReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataPublishReviews {
	if (json == null) return json;
	return {
		'approved': json['approved'],
		'rejected': json['rejected'],
		'changesRequested': json['changesRequested'],
	};
}
export function GetWorldTransparencyResponseDataPublishReviewsToJSON(value?: GetWorldTransparencyResponseDataPublishReviews | null): any {
	if (value == null) return value;
	return {
		'approved': value.approved,
		'rejected': value.rejected,
		'changesRequested': value.changesRequested,
	};
}
