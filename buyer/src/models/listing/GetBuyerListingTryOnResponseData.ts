export interface GetBuyerListingTryOnResponseData {
	eligible: boolean;
	configured: boolean;
}
export function GetBuyerListingTryOnResponseDataFromJSON(json: any): GetBuyerListingTryOnResponseData {
	return GetBuyerListingTryOnResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingTryOnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingTryOnResponseData {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'configured': json['configured'],
	};
}
export function GetBuyerListingTryOnResponseDataToJSON(value?: GetBuyerListingTryOnResponseData | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'configured': value.configured,
	};
}
