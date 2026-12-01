export interface CreateVaultMarketEntityMemberRequestLimits {
	maxOrderNotionalCents?: number | null;
	maxUnitsPerKey?: number | null;
	maxGrossCents?: number | null;
	maxNetCents?: number | null;
	maxLeverageX100?: number | null;
}
export function CreateVaultMarketEntityMemberRequestLimitsFromJSON(json: any): CreateVaultMarketEntityMemberRequestLimits {
	return CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityMemberRequestLimits {
	if (json == null) return json;
	return {
		'maxOrderNotionalCents': json['maxOrderNotionalCents'] ?? undefined,
		'maxUnitsPerKey': json['maxUnitsPerKey'] ?? undefined,
		'maxGrossCents': json['maxGrossCents'] ?? undefined,
		'maxNetCents': json['maxNetCents'] ?? undefined,
		'maxLeverageX100': json['maxLeverageX100'] ?? undefined,
	};
}
export function CreateVaultMarketEntityMemberRequestLimitsToJSON(value?: CreateVaultMarketEntityMemberRequestLimits | null): any {
	if (value == null) return value;
	return {
		'maxOrderNotionalCents': value.maxOrderNotionalCents,
		'maxUnitsPerKey': value.maxUnitsPerKey,
		'maxGrossCents': value.maxGrossCents,
		'maxNetCents': value.maxNetCents,
		'maxLeverageX100': value.maxLeverageX100,
	};
}
