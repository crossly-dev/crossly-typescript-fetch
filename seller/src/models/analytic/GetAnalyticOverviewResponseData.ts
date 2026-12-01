import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticDashboardResponseSellThroughCohort,
  GetAnalyticDashboardResponseSellThroughCohortFromJSON,
  GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped,
  GetAnalyticDashboardResponseSellThroughCohortToJSON,
} from './GetAnalyticDashboardResponseSellThroughCohort.ts';
import {
  GetAnalyticInventoryResponseDataHealth,
  GetAnalyticInventoryResponseDataHealthFromJSON,
  GetAnalyticInventoryResponseDataHealthFromJSONTyped,
  GetAnalyticInventoryResponseDataHealthToJSON,
} from './GetAnalyticInventoryResponseDataHealth.ts';
import {
  GetAnalyticInventoryResponseDataPeriod,
  GetAnalyticInventoryResponseDataPeriodFromJSON,
  GetAnalyticInventoryResponseDataPeriodFromJSONTyped,
  GetAnalyticInventoryResponseDataPeriodToJSON,
} from './GetAnalyticInventoryResponseDataPeriod.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataCategories,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataCategories.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataTopItems,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataTopItems.ts';
import {
  GetAnalyticMarketplaceResponseDataInsights,
  GetAnalyticMarketplaceResponseDataInsightsFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsToJSON,
} from './GetAnalyticMarketplaceResponseDataInsights.ts';
import {
  GetAnalyticOverviewResponseDataByPlatform,
  GetAnalyticOverviewResponseDataByPlatformFromJSON,
  GetAnalyticOverviewResponseDataByPlatformFromJSONTyped,
  GetAnalyticOverviewResponseDataByPlatformToJSON,
} from './GetAnalyticOverviewResponseDataByPlatform.ts';
import {
  GetAnalyticOverviewResponseDataByStore,
  GetAnalyticOverviewResponseDataByStoreFromJSON,
  GetAnalyticOverviewResponseDataByStoreFromJSONTyped,
  GetAnalyticOverviewResponseDataByStoreToJSON,
} from './GetAnalyticOverviewResponseDataByStore.ts';
import {
  GetAnalyticOverviewResponseDataKpis,
  GetAnalyticOverviewResponseDataKpisFromJSON,
  GetAnalyticOverviewResponseDataKpisFromJSONTyped,
  GetAnalyticOverviewResponseDataKpisToJSON,
} from './GetAnalyticOverviewResponseDataKpis.ts';
import {
  GetAnalyticOverviewResponseDataSeries,
  GetAnalyticOverviewResponseDataSeriesFromJSON,
  GetAnalyticOverviewResponseDataSeriesFromJSONTyped,
  GetAnalyticOverviewResponseDataSeriesToJSON,
} from './GetAnalyticOverviewResponseDataSeries.ts';

export interface GetAnalyticOverviewResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  kpis: GetAnalyticOverviewResponseDataKpis;
  series: GetAnalyticOverviewResponseDataSeries;
  byPlatform: Array<GetAnalyticOverviewResponseDataByPlatform>;
  feesCents: number;
  /**
   * Sales cancelled in the period: with kpis.unitsSold, the cancel rate's inputs (cancelled / (sold + cancelled)).
   */
  cancelledCount: number;
  topCategories: Array<GetAnalyticMarketplaceByPlatformResponseDataCategories>;
  topBrands: Array<GetAnalyticMarketplaceByPlatformResponseDataCategories>;
  topItems: Array<GetAnalyticMarketplaceByPlatformResponseDataTopItems>;
  byStore?: Array<GetAnalyticOverviewResponseDataByStore> | null;
  sellThrough: GetAnalyticDashboardResponseSellThroughCohort;
  health: GetAnalyticInventoryResponseDataHealth;
  insights: Array<GetAnalyticMarketplaceResponseDataInsights>;
}

export function GetAnalyticOverviewResponseDataFromJSON(json: any): GetAnalyticOverviewResponseData {
  return GetAnalyticOverviewResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'kpis': GetAnalyticOverviewResponseDataKpisFromJSON(json['kpis']),
    'series': GetAnalyticOverviewResponseDataSeriesFromJSON(json['series']),
    'byPlatform': ((json['byPlatform'] as Array<any>).map(GetAnalyticOverviewResponseDataByPlatformFromJSON)),
    'feesCents': json['feesCents'],
    'cancelledCount': json['cancelledCount'],
    'topCategories': ((json['topCategories'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON)),
    'topBrands': ((json['topBrands'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON)),
    'topItems': ((json['topItems'] as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON)),
    'byStore': !exists(json, 'byStore') ? undefined : (json['byStore'] === null ? null : (json['byStore'] as Array<any>).map(GetAnalyticOverviewResponseDataByStoreFromJSON)),
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortFromJSON(json['sellThrough']),
    'health': GetAnalyticInventoryResponseDataHealthFromJSON(json['health']),
    'insights': ((json['insights'] as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsFromJSON)),
  };
}

export function GetAnalyticOverviewResponseDataToJSON(value?: GetAnalyticOverviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'kpis': GetAnalyticOverviewResponseDataKpisToJSON(value.kpis),
    'series': GetAnalyticOverviewResponseDataSeriesToJSON(value.series),
    'byPlatform': ((value.byPlatform as Array<any>).map(GetAnalyticOverviewResponseDataByPlatformToJSON)),
    'feesCents': value.feesCents,
    'cancelledCount': value.cancelledCount,
    'topCategories': ((value.topCategories as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON)),
    'topBrands': ((value.topBrands as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON)),
    'topItems': ((value.topItems as Array<any>).map(GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON)),
    'byStore': value.byStore === undefined ? undefined : (value.byStore === null ? null : (value.byStore as Array<any>).map(GetAnalyticOverviewResponseDataByStoreToJSON)),
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortToJSON(value.sellThrough),
    'health': GetAnalyticInventoryResponseDataHealthToJSON(value.health),
    'insights': ((value.insights as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsToJSON)),
  };
}

