import { GetStorefrontReviewSummaryResponseData, GetStorefrontReviewSummaryResponseDataFromJSON, GetStorefrontReviewSummaryResponseDataToJSON } from './GetStorefrontReviewSummaryResponseData.ts';
export interface GetStorefrontReviewSummaryResponse {
	data: GetStorefrontReviewSummaryResponseData;
}
export function GetStorefrontReviewSummaryResponseFromJSON(json: any): GetStorefrontReviewSummaryResponse {
	return GetStorefrontReviewSummaryResponseFromJSONTyped(json, false);
}
export function GetStorefrontReviewSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontReviewSummaryResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontReviewSummaryResponseToJSON(value?: GetStorefrontReviewSummaryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontReviewSummaryResponseDataToJSON(value.data),
	};
}
