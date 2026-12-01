export interface GetOrderCancelEligibilityResponse {
	eligible: boolean;
	eligibleCancelReason: Array<any>;
	failureReason: Array<any>;
	source: string;
}
export function GetOrderCancelEligibilityResponseFromJSON(json: any): GetOrderCancelEligibilityResponse {
	return GetOrderCancelEligibilityResponseFromJSONTyped(json, false);
}
export function GetOrderCancelEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderCancelEligibilityResponse {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'eligibleCancelReason': json['eligibleCancelReason'],
		'failureReason': json['failureReason'],
		'source': json['source'],
	};
}
export function GetOrderCancelEligibilityResponseToJSON(value?: GetOrderCancelEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'eligibleCancelReason': value.eligibleCancelReason,
		'failureReason': value.failureReason,
		'source': value.source,
	};
}
