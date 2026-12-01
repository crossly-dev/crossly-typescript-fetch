import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticDashboardResponseSellThroughCohort,
  GetAnalyticDashboardResponseSellThroughCohortFromJSON,
  GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped,
  GetAnalyticDashboardResponseSellThroughCohortToJSON,
} from '../analytic/GetAnalyticDashboardResponseSellThroughCohort.ts';
import {
  GetInventorySellThroughResponseDataComparison,
  GetInventorySellThroughResponseDataComparisonFromJSON,
  GetInventorySellThroughResponseDataComparisonFromJSONTyped,
  GetInventorySellThroughResponseDataComparisonToJSON,
} from './GetInventorySellThroughResponseDataComparison.ts';
import {
  GetInventorySellThroughResponseDataCurrent,
  GetInventorySellThroughResponseDataCurrentFromJSON,
  GetInventorySellThroughResponseDataCurrentFromJSONTyped,
  GetInventorySellThroughResponseDataCurrentToJSON,
} from './GetInventorySellThroughResponseDataCurrent.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface GetInventorySellThroughResponseData {
  current: GetInventorySellThroughResponseDataCurrent;
  previous: GetInventorySellThroughResponseDataCurrent;
  comparison: GetInventorySellThroughResponseDataComparison;
  window: StartEnd;
  cohort: GetAnalyticDashboardResponseSellThroughCohort;
}

export function GetInventorySellThroughResponseDataFromJSON(json: any): GetInventorySellThroughResponseData {
  return GetInventorySellThroughResponseDataFromJSONTyped(json, false);
}

export function GetInventorySellThroughResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': GetInventorySellThroughResponseDataCurrentFromJSON(json['current']),
    'previous': GetInventorySellThroughResponseDataCurrentFromJSON(json['previous']),
    'comparison': GetInventorySellThroughResponseDataComparisonFromJSON(json['comparison']),
    'window': StartEndFromJSON(json['window']),
    'cohort': GetAnalyticDashboardResponseSellThroughCohortFromJSON(json['cohort']),
  };
}

export function GetInventorySellThroughResponseDataToJSON(value?: GetInventorySellThroughResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': GetInventorySellThroughResponseDataCurrentToJSON(value.current),
    'previous': GetInventorySellThroughResponseDataCurrentToJSON(value.previous),
    'comparison': GetInventorySellThroughResponseDataComparisonToJSON(value.comparison),
    'window': StartEndToJSON(value.window),
    'cohort': GetAnalyticDashboardResponseSellThroughCohortToJSON(value.cohort),
  };
}

