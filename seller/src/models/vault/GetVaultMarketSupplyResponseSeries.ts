export interface GetVaultMarketSupplyResponseSeries {
	day: string;
	vaultUnits: number;
	authenticatedUnits: number;
}
export function GetVaultMarketSupplyResponseSeriesFromJSON(json: any): GetVaultMarketSupplyResponseSeries {
	return GetVaultMarketSupplyResponseSeriesFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponseSeries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'vaultUnits': json['vaultUnits'],
		'authenticatedUnits': json['authenticatedUnits'],
	};
}
export function GetVaultMarketSupplyResponseSeriesToJSON(value?: GetVaultMarketSupplyResponseSeries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'vaultUnits': value.vaultUnits,
		'authenticatedUnits': value.authenticatedUnits,
	};
}
