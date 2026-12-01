import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticDashboardResponseSellThroughCohort,
  GetAnalyticDashboardResponseSellThroughCohortFromJSON,
  GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped,
  GetAnalyticDashboardResponseSellThroughCohortToJSON,
} from './GetAnalyticDashboardResponseSellThroughCohort.ts';
import {
  GetAnalyticInventoryResponseDataAging,
  GetAnalyticInventoryResponseDataAgingFromJSON,
  GetAnalyticInventoryResponseDataAgingFromJSONTyped,
  GetAnalyticInventoryResponseDataAgingToJSON,
} from './GetAnalyticInventoryResponseDataAging.ts';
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
  GetAnalyticInventoryResponseDataShelf,
  GetAnalyticInventoryResponseDataShelfFromJSON,
  GetAnalyticInventoryResponseDataShelfFromJSONTyped,
  GetAnalyticInventoryResponseDataShelfToJSON,
} from './GetAnalyticInventoryResponseDataShelf.ts';
import {
  GetAnalyticInventoryResponseDataVelocity,
  GetAnalyticInventoryResponseDataVelocityFromJSON,
  GetAnalyticInventoryResponseDataVelocityFromJSONTyped,
  GetAnalyticInventoryResponseDataVelocityToJSON,
} from './GetAnalyticInventoryResponseDataVelocity.ts';
import {
  GetAnalyticInventoryResponseDataWorst,
  GetAnalyticInventoryResponseDataWorstFromJSON,
  GetAnalyticInventoryResponseDataWorstFromJSONTyped,
  GetAnalyticInventoryResponseDataWorstToJSON,
} from './GetAnalyticInventoryResponseDataWorst.ts';

export interface GetAnalyticInventoryResponseData {
  aging: GetAnalyticInventoryResponseDataAging;
  worst: Array<GetAnalyticInventoryResponseDataWorst>;
  shelf: GetAnalyticInventoryResponseDataShelf;
  sellThrough: GetAnalyticDashboardResponseSellThroughCohort;
  velocity: GetAnalyticInventoryResponseDataVelocity;
  health: GetAnalyticInventoryResponseDataHealth;
  period: GetAnalyticInventoryResponseDataPeriod;
}

export function GetAnalyticInventoryResponseDataFromJSON(json: any): GetAnalyticInventoryResponseData {
  return GetAnalyticInventoryResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'aging': GetAnalyticInventoryResponseDataAgingFromJSON(json['aging']),
    'worst': ((json['worst'] as Array<any>).map(GetAnalyticInventoryResponseDataWorstFromJSON)),
    'shelf': GetAnalyticInventoryResponseDataShelfFromJSON(json['shelf']),
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortFromJSON(json['sellThrough']),
    'velocity': GetAnalyticInventoryResponseDataVelocityFromJSON(json['velocity']),
    'health': GetAnalyticInventoryResponseDataHealthFromJSON(json['health']),
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
  };
}

export function GetAnalyticInventoryResponseDataToJSON(value?: GetAnalyticInventoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'aging': GetAnalyticInventoryResponseDataAgingToJSON(value.aging),
    'worst': ((value.worst as Array<any>).map(GetAnalyticInventoryResponseDataWorstToJSON)),
    'shelf': GetAnalyticInventoryResponseDataShelfToJSON(value.shelf),
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortToJSON(value.sellThrough),
    'velocity': GetAnalyticInventoryResponseDataVelocityToJSON(value.velocity),
    'health': GetAnalyticInventoryResponseDataHealthToJSON(value.health),
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
  };
}

