export interface GetCreatorOverviewResponseReviews {
	inReview: number;
	changesRequested: number;
	rejected: number;
	oldestWaitingSince?: string | null;
}
export function GetCreatorOverviewResponseReviewsFromJSON(json: any): GetCreatorOverviewResponseReviews {
	return GetCreatorOverviewResponseReviewsFromJSONTyped(json, false);
}
export function GetCreatorOverviewResponseReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseReviews {
	if (json == null) return json;
	return {
		'inReview': json['inReview'],
		'changesRequested': json['changesRequested'],
		'rejected': json['rejected'],
		'oldestWaitingSince': json['oldestWaitingSince'] ?? undefined,
	};
}
export function GetCreatorOverviewResponseReviewsToJSON(value?: GetCreatorOverviewResponseReviews | null): any {
	if (value == null) return value;
	return {
		'inReview': value.inReview,
		'changesRequested': value.changesRequested,
		'rejected': value.rejected,
		'oldestWaitingSince': value.oldestWaitingSince,
	};
}
