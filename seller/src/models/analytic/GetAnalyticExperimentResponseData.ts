import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentResponseDataPage,
  GetAnalyticExperimentResponseDataPageFromJSON,
  GetAnalyticExperimentResponseDataPageFromJSONTyped,
  GetAnalyticExperimentResponseDataPageToJSON,
} from './GetAnalyticExperimentResponseDataPage.ts';
import {
  GetAnalyticExperimentResponseDataRows,
  GetAnalyticExperimentResponseDataRowsFromJSON,
  GetAnalyticExperimentResponseDataRowsFromJSONTyped,
  GetAnalyticExperimentResponseDataRowsToJSON,
} from './GetAnalyticExperimentResponseDataRows.ts';

export interface GetAnalyticExperimentResponseData {
  rows: Array<GetAnalyticExperimentResponseDataRows>;
  page: GetAnalyticExperimentResponseDataPage;
}

export function GetAnalyticExperimentResponseDataFromJSON(json: any): GetAnalyticExperimentResponseData {
  return GetAnalyticExperimentResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticExperimentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': ((json['rows'] as Array<any>).map(GetAnalyticExperimentResponseDataRowsFromJSON)),
    'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
  };
}

export function GetAnalyticExperimentResponseDataToJSON(value?: GetAnalyticExperimentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': ((value.rows as Array<any>).map(GetAnalyticExperimentResponseDataRowsToJSON)),
    'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
  };
}

