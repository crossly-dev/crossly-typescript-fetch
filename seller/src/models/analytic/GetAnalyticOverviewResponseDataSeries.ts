import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOverviewResponseDataSeriesCompare,
  GetAnalyticOverviewResponseDataSeriesCompareFromJSON,
  GetAnalyticOverviewResponseDataSeriesCompareFromJSONTyped,
  GetAnalyticOverviewResponseDataSeriesCompareToJSON,
} from './GetAnalyticOverviewResponseDataSeriesCompare.ts';
import {
  GetAnalyticOverviewResponseDataSeriesPoints,
  GetAnalyticOverviewResponseDataSeriesPointsFromJSON,
  GetAnalyticOverviewResponseDataSeriesPointsFromJSONTyped,
  GetAnalyticOverviewResponseDataSeriesPointsToJSON,
} from './GetAnalyticOverviewResponseDataSeriesPoints.ts';

export interface GetAnalyticOverviewResponseDataSeries {
  points: Array<GetAnalyticOverviewResponseDataSeriesPoints>;
  compare?: Array<GetAnalyticOverviewResponseDataSeriesCompare> | null;
}

export function GetAnalyticOverviewResponseDataSeriesFromJSON(json: any): GetAnalyticOverviewResponseDataSeries {
  return GetAnalyticOverviewResponseDataSeriesFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': ((json['points'] as Array<any>).map(GetAnalyticOverviewResponseDataSeriesPointsFromJSON)),
    'compare': !exists(json, 'compare') ? undefined : (json['compare'] === null ? null : (json['compare'] as Array<any>).map(GetAnalyticOverviewResponseDataSeriesCompareFromJSON)),
  };
}

export function GetAnalyticOverviewResponseDataSeriesToJSON(value?: GetAnalyticOverviewResponseDataSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': ((value.points as Array<any>).map(GetAnalyticOverviewResponseDataSeriesPointsToJSON)),
    'compare': value.compare === undefined ? undefined : (value.compare === null ? null : (value.compare as Array<any>).map(GetAnalyticOverviewResponseDataSeriesCompareToJSON)),
  };
}

