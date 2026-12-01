export interface GetVaultMarketWorthResponseMineSellNow {
	proceedsCents: number;
	units: number;
	lowestCents?: number | null;
}
export function GetVaultMarketWorthResponseMineSellNowFromJSON(json: any): GetVaultMarketWorthResponseMineSellNow {
	return GetVaultMarketWorthResponseMineSellNowFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseMineSellNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMineSellNow {
	if (json == null) return json;
	return {
		'proceedsCents': json['proceedsCents'],
		'units': json['units'],
		'lowestCents': json['lowestCents'] ?? undefined,
	};
}
export function GetVaultMarketWorthResponseMineSellNowToJSON(value?: GetVaultMarketWorthResponseMineSellNow | null): any {
	if (value == null) return value;
	return {
		'proceedsCents': value.proceedsCents,
		'units': value.units,
		'lowestCents': value.lowestCents,
	};
}
