import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentResponseDataPage,
  GetAnalyticExperimentResponseDataPageFromJSON,
  GetAnalyticExperimentResponseDataPageFromJSONTyped,
  GetAnalyticExperimentResponseDataPageToJSON,
} from './GetAnalyticExperimentResponseDataPage.ts';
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
  GetAnalyticPerformanceResponseDataRows,
  GetAnalyticPerformanceResponseDataRowsFromJSON,
  GetAnalyticPerformanceResponseDataRowsFromJSONTyped,
  GetAnalyticPerformanceResponseDataRowsToJSON,
} from './GetAnalyticPerformanceResponseDataRows.ts';
import {
  GetAnalyticPerformanceResponseDataTotals,
  GetAnalyticPerformanceResponseDataTotalsFromJSON,
  GetAnalyticPerformanceResponseDataTotalsFromJSONTyped,
  GetAnalyticPerformanceResponseDataTotalsToJSON,
} from './GetAnalyticPerformanceResponseDataTotals.ts';
import {
  GetAnalyticPerformanceResponseDataUnlinkedSales,
  GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSON,
  GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSONTyped,
  GetAnalyticPerformanceResponseDataUnlinkedSalesToJSON,
} from './GetAnalyticPerformanceResponseDataUnlinkedSales.ts';

export interface GetAnalyticPerformanceResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  rows: Array<GetAnalyticPerformanceResponseDataRows>;
  page: GetAnalyticExperimentResponseDataPage;
  totals: GetAnalyticPerformanceResponseDataTotals;
  unlinkedSales: GetAnalyticPerformanceResponseDataUnlinkedSales;
  health: GetAnalyticInventoryResponseDataHealth;
}

export function GetAnalyticPerformanceResponseDataFromJSON(json: any): GetAnalyticPerformanceResponseData {
  return GetAnalyticPerformanceResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticPerformanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'rows': ((json['rows'] as Array<any>).map(GetAnalyticPerformanceResponseDataRowsFromJSON)),
    'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
    'totals': GetAnalyticPerformanceResponseDataTotalsFromJSON(json['totals']),
    'unlinkedSales': GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSON(json['unlinkedSales']),
    'health': GetAnalyticInventoryResponseDataHealthFromJSON(json['health']),
  };
}

export function GetAnalyticPerformanceResponseDataToJSON(value?: GetAnalyticPerformanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'rows': ((value.rows as Array<any>).map(GetAnalyticPerformanceResponseDataRowsToJSON)),
    'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
    'totals': GetAnalyticPerformanceResponseDataTotalsToJSON(value.totals),
    'unlinkedSales': GetAnalyticPerformanceResponseDataUnlinkedSalesToJSON(value.unlinkedSales),
    'health': GetAnalyticInventoryResponseDataHealthToJSON(value.health),
  };
}

