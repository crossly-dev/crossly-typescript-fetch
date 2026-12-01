export interface GetVaultMarketItemLocationResponseEligibility {
	eligible: boolean;
	reason: any | null;
	code?: string;
}
export function GetVaultMarketItemLocationResponseEligibilityFromJSON(json: any): GetVaultMarketItemLocationResponseEligibility {
	return GetVaultMarketItemLocationResponseEligibilityFromJSONTyped(json, false);
}
export function GetVaultMarketItemLocationResponseEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseEligibility {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'reason': json['reason'],
		'code': json['code'] ?? undefined,
	};
}
export function GetVaultMarketItemLocationResponseEligibilityToJSON(value?: GetVaultMarketItemLocationResponseEligibility | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'reason': value.reason,
		'code': value.code,
	};
}
