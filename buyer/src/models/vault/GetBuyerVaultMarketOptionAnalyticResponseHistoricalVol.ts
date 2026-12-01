import { GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries, GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON, GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON } from './GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries.ts';
import { GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows, GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON, GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON } from './GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol {
	source: string;
	windows: Array<GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows>;
	series: Array<GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries>;
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol {
	return GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol {
	if (json == null) return json;
	return {
		'source': json['source'],
		'windows': ((json['windows'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON)),
		'series': ((json['series'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON)),
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVol | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'windows': ((value.windows as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON)),
		'series': ((value.series as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON)),
	};
}
