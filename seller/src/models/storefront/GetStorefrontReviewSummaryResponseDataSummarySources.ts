export interface GetStorefrontReviewSummaryResponseDataSummarySources {
	source: GetStorefrontReviewSummaryResponseDataSummarySourcesSourceEnum;
	count: number;
}
export enum GetStorefrontReviewSummaryResponseDataSummarySourcesSourceEnum {
	Ebay = 'ebay',
	Etsy = 'etsy',
	Crossly = 'crossly'
}
export function GetStorefrontReviewSummaryResponseDataSummarySourcesFromJSON(json: any): GetStorefrontReviewSummaryResponseDataSummarySources {
	return GetStorefrontReviewSummaryResponseDataSummarySourcesFromJSONTyped(json, false);
}
export function GetStorefrontReviewSummaryResponseDataSummarySourcesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponseDataSummarySources {
	if (json == null) return json;
	return {
		'source': json['source'],
		'count': json['count'],
	};
}
export function GetStorefrontReviewSummaryResponseDataSummarySourcesToJSON(value?: GetStorefrontReviewSummaryResponseDataSummarySources | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'count': value.count,
	};
}
