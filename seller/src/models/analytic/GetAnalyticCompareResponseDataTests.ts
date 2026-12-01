import { exists, mapValues } from '../../runtime.ts';
import {
  AnalyticExperimentResponseDataPrimary,
  AnalyticExperimentResponseDataPrimaryFromJSON,
  AnalyticExperimentResponseDataPrimaryFromJSONTyped,
  AnalyticExperimentResponseDataPrimaryToJSON,
} from '../common/AnalyticExperimentResponseDataPrimary.ts';

export interface GetAnalyticCompareResponseDataTests {
  metric: GetAnalyticCompareResponseDataTestsMetricEnum;
  result: AnalyticExperimentResponseDataPrimary;
}

export enum GetAnalyticCompareResponseDataTestsMetricEnum {
  FavoriteRate = 'favoriteRate',
  ViewToOfferRate = 'viewToOfferRate',
  ViewsPerDay = 'viewsPerDay'
}

export function GetAnalyticCompareResponseDataTestsFromJSON(json: any): GetAnalyticCompareResponseDataTests {
  return GetAnalyticCompareResponseDataTestsFromJSONTyped(json, false);
}

export function GetAnalyticCompareResponseDataTestsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseDataTests {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'result': AnalyticExperimentResponseDataPrimaryFromJSON(json['result']),
  };
}

export function GetAnalyticCompareResponseDataTestsToJSON(value?: GetAnalyticCompareResponseDataTests | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'result': AnalyticExperimentResponseDataPrimaryToJSON(value.result),
  };
}

