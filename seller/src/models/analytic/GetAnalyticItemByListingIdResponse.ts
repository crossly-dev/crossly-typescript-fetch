import { GetAnalyticItemByListingIdResponseData, GetAnalyticItemByListingIdResponseDataFromJSON, GetAnalyticItemByListingIdResponseDataToJSON } from './GetAnalyticItemByListingIdResponseData.ts';
export interface GetAnalyticItemByListingIdResponse {
	data: GetAnalyticItemByListingIdResponseData;
}
export function GetAnalyticItemByListingIdResponseFromJSON(json: any): GetAnalyticItemByListingIdResponse {
	return GetAnalyticItemByListingIdResponseFromJSONTyped(json, false);
}
export function GetAnalyticItemByListingIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemByListingIdResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticItemByListingIdResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticItemByListingIdResponseToJSON(value?: GetAnalyticItemByListingIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticItemByListingIdResponseDataToJSON(value.data),
	};
}
