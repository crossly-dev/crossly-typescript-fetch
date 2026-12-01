export interface UpdateListingAdListingRateRequest {
	ratePct: number;
}
export function UpdateListingAdListingRateRequestFromJSON(json: any): UpdateListingAdListingRateRequest {
	return UpdateListingAdListingRateRequestFromJSONTyped(json, false);
}
export function UpdateListingAdListingRateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdListingRateRequest {
	if (json == null) return json;
	return {
		'ratePct': json['ratePct'],
	};
}
export function UpdateListingAdListingRateRequestToJSON(value?: UpdateListingAdListingRateRequest | null): any {
	if (value == null) return value;
	return {
		'ratePct': value.ratePct,
	};
}
