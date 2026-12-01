export interface GetVaultMarketEntityByIdResponseEntityCaps {
	/** Per-order notional, cents. */
	maxOrderNotionalCents?: number | null;
	/** Units of one key held or working at once. */
	maxUnitsPerKey?: number | null;
	/** Gross (long + short) and net exposure at the mark, cents. */
	maxGrossCents?: number | null;
	maxNetCents?: number | null;
	/** 100 = no leverage. */
	maxLeverageX100?: number | null;
}
export function GetVaultMarketEntityByIdResponseEntityCapsFromJSON(json: any): GetVaultMarketEntityByIdResponseEntityCaps {
	return GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped(json, false);
}
export function GetVaultMarketEntityByIdResponseEntityCapsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseEntityCaps {
	if (json == null) return json;
	return {
		'maxOrderNotionalCents': json['maxOrderNotionalCents'] ?? undefined,
		'maxUnitsPerKey': json['maxUnitsPerKey'] ?? undefined,
		'maxGrossCents': json['maxGrossCents'] ?? undefined,
		'maxNetCents': json['maxNetCents'] ?? undefined,
		'maxLeverageX100': json['maxLeverageX100'] ?? undefined,
	};
}
export function GetVaultMarketEntityByIdResponseEntityCapsToJSON(value?: GetVaultMarketEntityByIdResponseEntityCaps | null): any {
	if (value == null) return value;
	return {
		'maxOrderNotionalCents': value.maxOrderNotionalCents,
		'maxUnitsPerKey': value.maxUnitsPerKey,
		'maxGrossCents': value.maxGrossCents,
		'maxNetCents': value.maxNetCents,
		'maxLeverageX100': value.maxLeverageX100,
	};
}
