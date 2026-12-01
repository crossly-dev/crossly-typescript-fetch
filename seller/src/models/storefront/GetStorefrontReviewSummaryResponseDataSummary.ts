import { GetStorefrontReviewSummaryResponseDataSummarySources, GetStorefrontReviewSummaryResponseDataSummarySourcesFromJSON, GetStorefrontReviewSummaryResponseDataSummarySourcesToJSON } from './GetStorefrontReviewSummaryResponseDataSummarySources.ts';
export interface GetStorefrontReviewSummaryResponseDataSummary {
	/** One decimal; null when nothing is counted yet. */
	average?: number | null;
	count: number;
	/** Each source with at least one counted review, most reviews first. */
	sources: Array<GetStorefrontReviewSummaryResponseDataSummarySources>;
}
export function GetStorefrontReviewSummaryResponseDataSummaryFromJSON(json: any): GetStorefrontReviewSummaryResponseDataSummary {
	return GetStorefrontReviewSummaryResponseDataSummaryFromJSONTyped(json, false);
}
export function GetStorefrontReviewSummaryResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponseDataSummary {
	if (json == null) return json;
	return {
		'average': json['average'] ?? undefined,
		'count': json['count'],
		'sources': ((json['sources'] as Array<any>).map(GetStorefrontReviewSummaryResponseDataSummarySourcesFromJSON)),
	};
}
export function GetStorefrontReviewSummaryResponseDataSummaryToJSON(value?: GetStorefrontReviewSummaryResponseDataSummary | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
		'sources': ((value.sources as Array<any>).map(GetStorefrontReviewSummaryResponseDataSummarySourcesToJSON)),
	};
}
