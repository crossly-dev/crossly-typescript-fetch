import { GetBuyerCreationResponseDataReviews, GetBuyerCreationResponseDataReviewsFromJSON, GetBuyerCreationResponseDataReviewsToJSON } from './GetBuyerCreationResponseDataReviews.ts';
import { GetBuyerCreationResponseDataSummary, GetBuyerCreationResponseDataSummaryFromJSON, GetBuyerCreationResponseDataSummaryToJSON } from './GetBuyerCreationResponseDataSummary.ts';
import { GetBuyerCreationResponseDataViewer, GetBuyerCreationResponseDataViewerFromJSON, GetBuyerCreationResponseDataViewerToJSON } from './GetBuyerCreationResponseDataViewer.ts';
export interface GetBuyerCreationResponseData {
	ref: string;
	format: string;
	id: string;
	name: string;
	previewImageUrl?: string | null;
	creatorName?: string | null;
	buyHref: string;
	summary: GetBuyerCreationResponseDataSummary;
	reviews: Array<GetBuyerCreationResponseDataReviews>;
	viewer: GetBuyerCreationResponseDataViewer;
}
export function GetBuyerCreationResponseDataFromJSON(json: any): GetBuyerCreationResponseData {
	return GetBuyerCreationResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseData {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'format': json['format'],
		'id': json['id'],
		'name': json['name'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'creatorName': json['creatorName'] ?? undefined,
		'buyHref': json['buyHref'],
		'summary': GetBuyerCreationResponseDataSummaryFromJSON(json['summary']),
		'reviews': ((json['reviews'] as Array<any>).map(GetBuyerCreationResponseDataReviewsFromJSON)),
		'viewer': GetBuyerCreationResponseDataViewerFromJSON(json['viewer']),
	};
}
export function GetBuyerCreationResponseDataToJSON(value?: GetBuyerCreationResponseData | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'format': value.format,
		'id': value.id,
		'name': value.name,
		'previewImageUrl': value.previewImageUrl,
		'creatorName': value.creatorName,
		'buyHref': value.buyHref,
		'summary': GetBuyerCreationResponseDataSummaryToJSON(value.summary),
		'reviews': ((value.reviews as Array<any>).map(GetBuyerCreationResponseDataReviewsToJSON)),
		'viewer': GetBuyerCreationResponseDataViewerToJSON(value.viewer),
	};
}
