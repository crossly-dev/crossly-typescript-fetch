export interface GetWorldTransparencyResponseDataSecondReviews {
	approved: number;
	rejected: number;
}
export function GetWorldTransparencyResponseDataSecondReviewsFromJSON(json: any): GetWorldTransparencyResponseDataSecondReviews {
	return GetWorldTransparencyResponseDataSecondReviewsFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseDataSecondReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataSecondReviews {
	if (json == null) return json;
	return {
		'approved': json['approved'],
		'rejected': json['rejected'],
	};
}
export function GetWorldTransparencyResponseDataSecondReviewsToJSON(value?: GetWorldTransparencyResponseDataSecondReviews | null): any {
	if (value == null) return value;
	return {
		'approved': value.approved,
		'rejected': value.rejected,
	};
}
