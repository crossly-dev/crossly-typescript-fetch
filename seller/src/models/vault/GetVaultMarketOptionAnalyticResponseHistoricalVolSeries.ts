export interface GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	day: string;
	value: number;
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON(json: any): GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	return GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'],
	};
}
export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON(value?: GetVaultMarketOptionAnalyticResponseHistoricalVolSeries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
	};
}
