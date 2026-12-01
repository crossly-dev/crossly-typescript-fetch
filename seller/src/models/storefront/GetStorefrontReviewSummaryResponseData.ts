import { GetStorefrontReviewSummaryResponseDataSources, GetStorefrontReviewSummaryResponseDataSourcesFromJSON, GetStorefrontReviewSummaryResponseDataSourcesToJSON } from './GetStorefrontReviewSummaryResponseDataSources.ts';
import { GetStorefrontReviewSummaryResponseDataSummary, GetStorefrontReviewSummaryResponseDataSummaryFromJSON, GetStorefrontReviewSummaryResponseDataSummaryToJSON } from './GetStorefrontReviewSummaryResponseDataSummary.ts';
export interface GetStorefrontReviewSummaryResponseData {
	summary: GetStorefrontReviewSummaryResponseDataSummary;
	sources: Array<GetStorefrontReviewSummaryResponseDataSources>;
}
export function GetStorefrontReviewSummaryResponseDataFromJSON(json: any): GetStorefrontReviewSummaryResponseData {
	return GetStorefrontReviewSummaryResponseDataFromJSONTyped(json, false);
}
export function GetStorefrontReviewSummaryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponseData {
	if (json == null) return json;
	return {
		'summary': GetStorefrontReviewSummaryResponseDataSummaryFromJSON(json['summary']),
		'sources': ((json['sources'] as Array<any>).map(GetStorefrontReviewSummaryResponseDataSourcesFromJSON)),
	};
}
export function GetStorefrontReviewSummaryResponseDataToJSON(value?: GetStorefrontReviewSummaryResponseData | null): any {
	if (value == null) return value;
	return {
		'summary': GetStorefrontReviewSummaryResponseDataSummaryToJSON(value.summary),
		'sources': ((value.sources as Array<any>).map(GetStorefrontReviewSummaryResponseDataSourcesToJSON)),
	};
}
