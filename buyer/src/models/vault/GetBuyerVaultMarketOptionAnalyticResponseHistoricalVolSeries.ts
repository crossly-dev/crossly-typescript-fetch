export interface GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	day: string;
	value: number;
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	return GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'],
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
	};
}
