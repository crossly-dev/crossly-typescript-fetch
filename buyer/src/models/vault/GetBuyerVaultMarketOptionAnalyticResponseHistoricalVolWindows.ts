export interface GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	days: number;
	vol?: number | null;
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	return GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
	if (json == null) return json;
	return {
		'days': json['days'],
		'vol': json['vol'] ?? undefined,
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'vol': value.vol,
	};
}
