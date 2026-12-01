export interface TeamMemberStoreResponseDataAccessLimits {
	refundCapCents?: number | null;
	discountCapPct?: number | null;
	adSpendCapCents?: number | null;
	marketplaces?: Array<string> | null;
}
export function TeamMemberStoreResponseDataAccessLimitsFromJSON(json: any): TeamMemberStoreResponseDataAccessLimits {
	return TeamMemberStoreResponseDataAccessLimitsFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseDataAccessLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataAccessLimits {
	if (json == null) return json;
	return {
		'refundCapCents': json['refundCapCents'] ?? undefined,
		'discountCapPct': json['discountCapPct'] ?? undefined,
		'adSpendCapCents': json['adSpendCapCents'] ?? undefined,
		'marketplaces': json['marketplaces'] ?? undefined,
	};
}
export function TeamMemberStoreResponseDataAccessLimitsToJSON(value?: TeamMemberStoreResponseDataAccessLimits | null): any {
	if (value == null) return value;
	return {
		'refundCapCents': value.refundCapCents,
		'discountCapPct': value.discountCapPct,
		'adSpendCapCents': value.adSpendCapCents,
		'marketplaces': value.marketplaces,
	};
}
