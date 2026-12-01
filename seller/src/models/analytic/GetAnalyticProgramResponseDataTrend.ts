import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticProgramResponseDataTrendPoints,
  GetAnalyticProgramResponseDataTrendPointsFromJSON,
  GetAnalyticProgramResponseDataTrendPointsFromJSONTyped,
  GetAnalyticProgramResponseDataTrendPointsToJSON,
} from './GetAnalyticProgramResponseDataTrendPoints.ts';
import {
  GetAnalyticProgramResponseDataTrendSeries,
  GetAnalyticProgramResponseDataTrendSeriesFromJSON,
  GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped,
  GetAnalyticProgramResponseDataTrendSeriesToJSON,
} from './GetAnalyticProgramResponseDataTrendSeries.ts';

export interface GetAnalyticProgramResponseDataTrend {
  /**
   * One unit per chart: two measures of different scale are two charts, so a trend carries one.
   */
  unit: GetAnalyticProgramResponseDataTrendUnitEnum;
  series: Array<GetAnalyticProgramResponseDataTrendSeries>;
  /**
   * One point per UTC day in the range, zero-filled where zero is the truth.
   */
  points: Array<GetAnalyticProgramResponseDataTrendPoints>;
}

export enum GetAnalyticProgramResponseDataTrendUnitEnum {
  Days = 'days',
  Count = 'count',
  Rate = 'rate',
  Cents = 'cents',
  Ratio = 'ratio'
}

export function GetAnalyticProgramResponseDataTrendFromJSON(json: any): GetAnalyticProgramResponseDataTrend {
  return GetAnalyticProgramResponseDataTrendFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataTrendFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataTrend {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unit': json['unit'],
    'series': ((json['series'] as Array<any>).map(GetAnalyticProgramResponseDataTrendSeriesFromJSON)),
    'points': ((json['points'] as Array<any>).map(GetAnalyticProgramResponseDataTrendPointsFromJSON)),
  };
}

export function GetAnalyticProgramResponseDataTrendToJSON(value?: GetAnalyticProgramResponseDataTrend | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unit': value.unit,
    'series': ((value.series as Array<any>).map(GetAnalyticProgramResponseDataTrendSeriesToJSON)),
    'points': ((value.points as Array<any>).map(GetAnalyticProgramResponseDataTrendPointsToJSON)),
  };
}

