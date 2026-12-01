import { GetCreatorCreationResponseDataReviewsSummary, GetCreatorCreationResponseDataReviewsSummaryFromJSON, GetCreatorCreationResponseDataReviewsSummaryToJSON } from './GetCreatorCreationResponseDataReviewsSummary.ts';
import { ListCreatorCreationReviewsItem, ListCreatorCreationReviewsItemFromJSON, ListCreatorCreationReviewsItemToJSON } from './ListCreatorCreationReviewsItem.ts';
export interface GetCreatorCreationResponseDataReviews {
	summary: GetCreatorCreationResponseDataReviewsSummary;
	recent: Array<ListCreatorCreationReviewsItem>;
}
export function GetCreatorCreationResponseDataReviewsFromJSON(json: any): GetCreatorCreationResponseDataReviews {
	return GetCreatorCreationResponseDataReviewsFromJSONTyped(json, false);
}
export function GetCreatorCreationResponseDataReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataReviews {
	if (json == null) return json;
	return {
		'summary': GetCreatorCreationResponseDataReviewsSummaryFromJSON(json['summary']),
		'recent': ((json['recent'] as Array<any>).map(ListCreatorCreationReviewsItemFromJSON)),
	};
}
export function GetCreatorCreationResponseDataReviewsToJSON(value?: GetCreatorCreationResponseDataReviews | null): any {
	if (value == null) return value;
	return {
		'summary': GetCreatorCreationResponseDataReviewsSummaryToJSON(value.summary),
		'recent': ((value.recent as Array<any>).map(ListCreatorCreationReviewsItemToJSON)),
	};
}
