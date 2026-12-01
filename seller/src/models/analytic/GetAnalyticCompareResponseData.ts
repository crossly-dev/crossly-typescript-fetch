import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticCompareResponseDataColumns,
  GetAnalyticCompareResponseDataColumnsFromJSON,
  GetAnalyticCompareResponseDataColumnsFromJSONTyped,
  GetAnalyticCompareResponseDataColumnsToJSON,
} from './GetAnalyticCompareResponseDataColumns.ts';
import {
  GetAnalyticCompareResponseDataCurves,
  GetAnalyticCompareResponseDataCurvesFromJSON,
  GetAnalyticCompareResponseDataCurvesFromJSONTyped,
  GetAnalyticCompareResponseDataCurvesToJSON,
} from './GetAnalyticCompareResponseDataCurves.ts';
import {
  GetAnalyticCompareResponseDataDifferences,
  GetAnalyticCompareResponseDataDifferencesFromJSON,
  GetAnalyticCompareResponseDataDifferencesFromJSONTyped,
  GetAnalyticCompareResponseDataDifferencesToJSON,
} from './GetAnalyticCompareResponseDataDifferences.ts';
import {
  GetAnalyticCompareResponseDataTests,
  GetAnalyticCompareResponseDataTestsFromJSON,
  GetAnalyticCompareResponseDataTestsFromJSONTyped,
  GetAnalyticCompareResponseDataTestsToJSON,
} from './GetAnalyticCompareResponseDataTests.ts';

export interface GetAnalyticCompareResponseData {
  columns: Array<GetAnalyticCompareResponseDataColumns>;
  curves: Array<GetAnalyticCompareResponseDataCurves>;
  differences: Array<GetAnalyticCompareResponseDataDifferences>;
  tests: Array<GetAnalyticCompareResponseDataTests>;
  experimentIds: Array<string>;
}

export function GetAnalyticCompareResponseDataFromJSON(json: any): GetAnalyticCompareResponseData {
  return GetAnalyticCompareResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticCompareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'columns': ((json['columns'] as Array<any>).map(GetAnalyticCompareResponseDataColumnsFromJSON)),
    'curves': ((json['curves'] as Array<any>).map(GetAnalyticCompareResponseDataCurvesFromJSON)),
    'differences': ((json['differences'] as Array<any>).map(GetAnalyticCompareResponseDataDifferencesFromJSON)),
    'tests': ((json['tests'] as Array<any>).map(GetAnalyticCompareResponseDataTestsFromJSON)),
    'experimentIds': json['experimentIds'],
  };
}

export function GetAnalyticCompareResponseDataToJSON(value?: GetAnalyticCompareResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'columns': ((value.columns as Array<any>).map(GetAnalyticCompareResponseDataColumnsToJSON)),
    'curves': ((value.curves as Array<any>).map(GetAnalyticCompareResponseDataCurvesToJSON)),
    'differences': ((value.differences as Array<any>).map(GetAnalyticCompareResponseDataDifferencesToJSON)),
    'tests': ((value.tests as Array<any>).map(GetAnalyticCompareResponseDataTestsToJSON)),
    'experimentIds': value.experimentIds,
  };
}

