export interface GetVaultMarketCreatorDashboardResponseEarnings {
	accruedCents: number;
	paidCents: number;
	voidCents: number;
	fills: number;
}
export function GetVaultMarketCreatorDashboardResponseEarningsFromJSON(json: any): GetVaultMarketCreatorDashboardResponseEarnings {
	return GetVaultMarketCreatorDashboardResponseEarningsFromJSONTyped(json, false);
}
export function GetVaultMarketCreatorDashboardResponseEarningsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorDashboardResponseEarnings {
	if (json == null) return json;
	return {
		'accruedCents': json['accruedCents'],
		'paidCents': json['paidCents'],
		'voidCents': json['voidCents'],
		'fills': json['fills'],
	};
}
export function GetVaultMarketCreatorDashboardResponseEarningsToJSON(value?: GetVaultMarketCreatorDashboardResponseEarnings | null): any {
	if (value == null) return value;
	return {
		'accruedCents': value.accruedCents,
		'paidCents': value.paidCents,
		'voidCents': value.voidCents,
		'fills': value.fills,
	};
}
