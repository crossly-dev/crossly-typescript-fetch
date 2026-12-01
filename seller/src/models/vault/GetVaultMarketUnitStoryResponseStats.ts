export interface GetVaultMarketUnitStoryResponseStats {
	owners: number;
	sales: number;
	lastSaleCents?: number | null;
	daysInVault?: number | null;
}
export function GetVaultMarketUnitStoryResponseStatsFromJSON(json: any): GetVaultMarketUnitStoryResponseStats {
	return GetVaultMarketUnitStoryResponseStatsFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseStats {
	if (json == null) return json;
	return {
		'owners': json['owners'],
		'sales': json['sales'],
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'daysInVault': json['daysInVault'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseStatsToJSON(value?: GetVaultMarketUnitStoryResponseStats | null): any {
	if (value == null) return value;
	return {
		'owners': value.owners,
		'sales': value.sales,
		'lastSaleCents': value.lastSaleCents,
		'daysInVault': value.daysInVault,
	};
}
