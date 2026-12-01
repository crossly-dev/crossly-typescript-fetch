import { GetDeveloperAppReviewResponseData, GetDeveloperAppReviewResponseDataFromJSON, GetDeveloperAppReviewResponseDataToJSON } from './GetDeveloperAppReviewResponseData.ts';
export interface GetDeveloperAppReviewResponse {
	data: GetDeveloperAppReviewResponseData;
}
export function GetDeveloperAppReviewResponseFromJSON(json: any): GetDeveloperAppReviewResponse {
	return GetDeveloperAppReviewResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponse {
	if (json == null) return json;
	return {
		'data': GetDeveloperAppReviewResponseDataFromJSON(json['data']),
	};
}
export function GetDeveloperAppReviewResponseToJSON(value?: GetDeveloperAppReviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeveloperAppReviewResponseDataToJSON(value.data),
	};
}
