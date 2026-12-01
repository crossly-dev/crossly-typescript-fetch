export interface GetCreatorCreationResponseDataReviewsSummary {
	average?: number | null;
	count: number;
	/** Count of 1..5 star reviews, index 0 = 1 star. */
	breakdown: Array<number>;
}
export function GetCreatorCreationResponseDataReviewsSummaryFromJSON(json: any): GetCreatorCreationResponseDataReviewsSummary {
	return GetCreatorCreationResponseDataReviewsSummaryFromJSONTyped(json, false);
}
export function GetCreatorCreationResponseDataReviewsSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataReviewsSummary {
	if (json == null) return json;
	return {
		'average': json['average'] ?? undefined,
		'count': json['count'],
		'breakdown': json['breakdown'],
	};
}
export function GetCreatorCreationResponseDataReviewsSummaryToJSON(value?: GetCreatorCreationResponseDataReviewsSummary | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
		'breakdown': value.breakdown,
	};
}
