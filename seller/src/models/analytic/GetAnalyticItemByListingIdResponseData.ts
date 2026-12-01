export interface GetAnalyticItemByListingIdResponseData {
	redirectListingId: string;
}
export function GetAnalyticItemByListingIdResponseDataFromJSON(json: any): GetAnalyticItemByListingIdResponseData {
	return GetAnalyticItemByListingIdResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticItemByListingIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemByListingIdResponseData {
	if (json == null) return json;
	return {
		'redirectListingId': json['redirectListingId'],
	};
}
export function GetAnalyticItemByListingIdResponseDataToJSON(value?: GetAnalyticItemByListingIdResponseData | null): any {
	if (value == null) return value;
	return {
		'redirectListingId': value.redirectListingId,
	};
}
