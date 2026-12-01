export interface GetBuyerOrderEligibilityResponseDataInr {
	eligible: boolean;
	/** Why not: not_paid, refunded, case_exists, delivered, received, too_early, window_closed. */
	reason?: string | null;
	opensAt?: string | null;
	closesAt?: string | null;
}
export function GetBuyerOrderEligibilityResponseDataInrFromJSON(json: any): GetBuyerOrderEligibilityResponseDataInr {
	return GetBuyerOrderEligibilityResponseDataInrFromJSONTyped(json, false);
}
export function GetBuyerOrderEligibilityResponseDataInrFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponseDataInr {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
		'opensAt': json['opensAt'] ?? undefined,
		'closesAt': json['closesAt'] ?? undefined,
	};
}
export function GetBuyerOrderEligibilityResponseDataInrToJSON(value?: GetBuyerOrderEligibilityResponseDataInr | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'reason': value.reason,
		'opensAt': value.opensAt,
		'closesAt': value.closesAt,
	};
}
