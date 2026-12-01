import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticGoalProgressResponseDataRows,
  GetAnalyticGoalProgressResponseDataRowsFromJSON,
  GetAnalyticGoalProgressResponseDataRowsFromJSONTyped,
  GetAnalyticGoalProgressResponseDataRowsToJSON,
} from './GetAnalyticGoalProgressResponseDataRows.ts';

export interface GetAnalyticGoalProgressResponseData {
  rows: Array<GetAnalyticGoalProgressResponseDataRows>;
  asOf: string;
}

export function GetAnalyticGoalProgressResponseDataFromJSON(json: any): GetAnalyticGoalProgressResponseData {
  return GetAnalyticGoalProgressResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticGoalProgressResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': ((json['rows'] as Array<any>).map(GetAnalyticGoalProgressResponseDataRowsFromJSON)),
    'asOf': json['asOf'],
  };
}

export function GetAnalyticGoalProgressResponseDataToJSON(value?: GetAnalyticGoalProgressResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': ((value.rows as Array<any>).map(GetAnalyticGoalProgressResponseDataRowsToJSON)),
    'asOf': value.asOf,
  };
}

