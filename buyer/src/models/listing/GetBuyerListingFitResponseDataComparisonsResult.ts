export interface GetBuyerListingFitResponseDataComparisonsResult {
	verdict: string;
	summary: string;
}
export function GetBuyerListingFitResponseDataComparisonsResultFromJSON(json: any): GetBuyerListingFitResponseDataComparisonsResult {
	return GetBuyerListingFitResponseDataComparisonsResultFromJSONTyped(json, false);
}
export function GetBuyerListingFitResponseDataComparisonsResultFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataComparisonsResult {
	if (json == null) return json;
	return {
		'verdict': json['verdict'],
		'summary': json['summary'],
	};
}
export function GetBuyerListingFitResponseDataComparisonsResultToJSON(value?: GetBuyerListingFitResponseDataComparisonsResult | null): any {
	if (value == null) return value;
	return {
		'verdict': value.verdict,
		'summary': value.summary,
	};
}
