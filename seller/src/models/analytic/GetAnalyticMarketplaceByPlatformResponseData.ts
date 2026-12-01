import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataPeriod,
  GetAnalyticInventoryResponseDataPeriodFromJSON,
  GetAnalyticInventoryResponseDataPeriodFromJSONTyped,
  GetAnalyticInventoryResponseDataPeriodToJSON,
} from './GetAnalyticInventoryResponseDataPeriod.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataAtRisk,
  GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataAtRiskToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataAtRisk.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataCategories,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataCategories.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram,
  GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown,
  GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataHeatmap,
  GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataHeatmapToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataHeatmap.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataOffers,
  GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataOffersToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataOffers.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataPriceRealization,
  GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataPriceRealization.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataRow,
  GetAnalyticMarketplaceByPlatformResponseDataRowFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataRowFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataRowToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataRow.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataSeries,
  GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataSeriesToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataSeries.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataTopItems,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataTopItems.ts';

export interface GetAnalyticMarketplaceByPlatformResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  platform: string;
  row: GetAnalyticMarketplaceByPlatformResponseDataRow;
  series: Array<GetAnalyticMarketplaceByPlatformResponseDataSeries>;
  feeBreakdown: GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown;
  daysToSellHistogram: Array<GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram>;
  priceRealization: Array<GetAnalyticMarketplaceByPlatformResponseDataPriceRealization>;
  categories: Array<GetAnalyticMarketplaceByPlatformResponseDataCategories>;
  topItems: Array<GetAnalyticMarketplaceByPlatformResponseDataTopItems>;
  atRisk: Array<GetAnalyticMarketplaceByPlatformResponseDataAtRisk>;
  heatmap: Array<GetAnalyticMarketplaceByPlatformResponseDataHeatmap>;
  offers: GetAnalyticMarketplaceByPlatformResponseDataOffers;
}

export function GetAnalyticMarketplaceByPlatformResponseDataFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseData {
  return GetAnalyticMarketplaceByPlatformResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'platform': json['platform'],
    'row': GetAnalyticMarketplaceByPlatformResponseDataRowFromJSON(json['row']),
    'series': ((json['series'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSON)),
    'feeBreakdown': GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSON(json['feeBreakdown']),
    'daysToSellHistogram': ((json['daysToSellHistogram'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSON)),
    'priceRealization': ((json['priceRealization'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSON)),
    'categories': ((json['categories'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON)),
    'topItems': ((json['topItems'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON)),
    'atRisk': ((json['atRisk'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSON)),
    'heatmap': ((json['heatmap'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSON)),
    'offers': GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSON(json['offers']),
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataToJSON(value?: GetAnalyticMarketplaceByPlatformResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'platform': value.platform,
    'row': GetAnalyticMarketplaceByPlatformResponseDataRowToJSON(value.row),
    'series': ((value.series as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataSeriesToJSON)),
    'feeBreakdown': GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownToJSON(value.feeBreakdown),
    'daysToSellHistogram': ((value.daysToSellHistogram as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramToJSON)),
    'priceRealization': ((value.priceRealization as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationToJSON)),
    'categories': ((value.categories as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON)),
    'topItems': ((value.topItems as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON)),
    'atRisk': ((value.atRisk as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataAtRiskToJSON)),
    'heatmap': ((value.heatmap as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataHeatmapToJSON)),
    'offers': GetAnalyticMarketplaceByPlatformResponseDataOffersToJSON(value.offers),
  };
}

