import { GetAnalyticInventoryResponseDataPeriod, GetAnalyticInventoryResponseDataPeriodFromJSON, GetAnalyticInventoryResponseDataPeriodToJSON } from './GetAnalyticInventoryResponseDataPeriod.ts';
import { GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram, GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSON, GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramToJSON } from './GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram.ts';
import { GetAnalyticMarketplaceByPlatformResponseDataTopItems, GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON, GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON } from './GetAnalyticMarketplaceByPlatformResponseDataTopItems.ts';
import { GetAnalyticOverviewResponseDataByPlatform, GetAnalyticOverviewResponseDataByPlatformFromJSON, GetAnalyticOverviewResponseDataByPlatformToJSON } from './GetAnalyticOverviewResponseDataByPlatform.ts';
import { GetAnalyticPerformanceResponseDataRows, GetAnalyticPerformanceResponseDataRowsFromJSON, GetAnalyticPerformanceResponseDataRowsToJSON } from './GetAnalyticPerformanceResponseDataRows.ts';
import { GetAnalyticSegmentByKeyResponseDataPriceBands, GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSON, GetAnalyticSegmentByKeyResponseDataPriceBandsToJSON } from './GetAnalyticSegmentByKeyResponseDataPriceBands.ts';
import { GetAnalyticSegmentByKeyResponseDataRow, GetAnalyticSegmentByKeyResponseDataRowFromJSON, GetAnalyticSegmentByKeyResponseDataRowToJSON } from './GetAnalyticSegmentByKeyResponseDataRow.ts';
import { GetAnalyticSegmentByKeyResponseDataSeries, GetAnalyticSegmentByKeyResponseDataSeriesFromJSON, GetAnalyticSegmentByKeyResponseDataSeriesToJSON } from './GetAnalyticSegmentByKeyResponseDataSeries.ts';
export interface GetAnalyticSegmentByKeyResponseData {
	period: GetAnalyticInventoryResponseDataPeriod;
	dim: GetAnalyticSegmentByKeyResponseDataDimEnum;
	key: string;
	label: string;
	row: GetAnalyticSegmentByKeyResponseDataRow;
	series: Array<GetAnalyticSegmentByKeyResponseDataSeries>;
	byPlatform: Array<GetAnalyticOverviewResponseDataByPlatform>;
	daysToSellHistogram: Array<GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram>;
	priceBands: Array<GetAnalyticSegmentByKeyResponseDataPriceBands>;
	topItems: Array<GetAnalyticMarketplaceByPlatformResponseDataTopItems>;
	unsold: Array<GetAnalyticPerformanceResponseDataRows>;
}
export enum GetAnalyticSegmentByKeyResponseDataDimEnum {
	Brand = 'brand',
	Label = 'label',
	Category = 'category',
	Source = 'source',
	Condition = 'condition',
	Size = 'size',
	Department = 'department',
	Subcategory = 'subcategory',
	PriceBand = 'priceBand',
	AgeBand = 'ageBand',
	Tag = 'tag',
	BuyerRegion = 'buyer_region'
}
export function GetAnalyticSegmentByKeyResponseDataFromJSON(json: any): GetAnalyticSegmentByKeyResponseData {
	return GetAnalyticSegmentByKeyResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticSegmentByKeyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponseData {
	if (json == null) return json;
	return {
		'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
		'dim': json['dim'],
		'key': json['key'],
		'label': json['label'],
		'row': GetAnalyticSegmentByKeyResponseDataRowFromJSON(json['row']),
		'series': ((json['series'] as Array<any>).map(GetAnalyticSegmentByKeyResponseDataSeriesFromJSON)),
		'byPlatform': ((json['byPlatform'] as Array<any>).map(GetAnalyticOverviewResponseDataByPlatformFromJSON)),
		'daysToSellHistogram': ((json['daysToSellHistogram'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSON)),
		'priceBands': ((json['priceBands'] as Array<any>).map(GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSON)),
		'topItems': ((json['topItems'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON)),
		'unsold': ((json['unsold'] as Array<any>).map(GetAnalyticPerformanceResponseDataRowsFromJSON)),
	};
}
export function GetAnalyticSegmentByKeyResponseDataToJSON(value?: GetAnalyticSegmentByKeyResponseData | null): any {
	if (value == null) return value;
	return {
		'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
		'dim': value.dim,
		'key': value.key,
		'label': value.label,
		'row': GetAnalyticSegmentByKeyResponseDataRowToJSON(value.row),
		'series': ((value.series as Array<any>).map(GetAnalyticSegmentByKeyResponseDataSeriesToJSON)),
		'byPlatform': ((value.byPlatform as Array<any>).map(GetAnalyticOverviewResponseDataByPlatformToJSON)),
		'daysToSellHistogram': ((value.daysToSellHistogram as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramToJSON)),
		'priceBands': ((value.priceBands as Array<any>).map(GetAnalyticSegmentByKeyResponseDataPriceBandsToJSON)),
		'topItems': ((value.topItems as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON)),
		'unsold': ((value.unsold as Array<any>).map(GetAnalyticPerformanceResponseDataRowsToJSON)),
	};
}
