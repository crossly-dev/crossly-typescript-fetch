export interface GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	days: number;
	vol?: number | null;
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON(json: any): GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	return GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	if (json == null) return json;
	return {
		'days': json['days'],
		'vol': json['vol'] ?? undefined,
	};
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON(value?: GetVaultMarketOptionAnalyticResponseHistoricalVolWindows | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'vol': value.vol,
	};
}
