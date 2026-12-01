export interface GetVaultMarketAccountResponseBalances {
	status: string;
	usdCents: number;
	cbxBaseUnits: string;
	cbxValueCents: number;
	freeCents?: number | null;
	lockedCents?: number | null;
}
export function GetVaultMarketAccountResponseBalancesFromJSON(json: any): GetVaultMarketAccountResponseBalances {
	return GetVaultMarketAccountResponseBalancesFromJSONTyped(json, false);
}
export function GetVaultMarketAccountResponseBalancesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseBalances {
	if (json == null) return json;
	return {
		'status': json['status'],
		'usdCents': json['usdCents'],
		'cbxBaseUnits': json['cbxBaseUnits'],
		'cbxValueCents': json['cbxValueCents'],
		'freeCents': json['freeCents'] ?? undefined,
		'lockedCents': json['lockedCents'] ?? undefined,
	};
}
export function GetVaultMarketAccountResponseBalancesToJSON(value?: GetVaultMarketAccountResponseBalances | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'usdCents': value.usdCents,
		'cbxBaseUnits': value.cbxBaseUnits,
		'cbxValueCents': value.cbxValueCents,
		'freeCents': value.freeCents,
		'lockedCents': value.lockedCents,
	};
}
