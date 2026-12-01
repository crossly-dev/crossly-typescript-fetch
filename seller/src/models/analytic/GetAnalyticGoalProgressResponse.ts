import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticGoalProgressResponseData,
  GetAnalyticGoalProgressResponseDataFromJSON,
  GetAnalyticGoalProgressResponseDataFromJSONTyped,
  GetAnalyticGoalProgressResponseDataToJSON,
} from './GetAnalyticGoalProgressResponseData.ts';

export interface GetAnalyticGoalProgressResponse {
  data: GetAnalyticGoalProgressResponseData;
}

export function GetAnalyticGoalProgressResponseFromJSON(json: any): GetAnalyticGoalProgressResponse {
  return GetAnalyticGoalProgressResponseFromJSONTyped(json, false);
}

export function GetAnalyticGoalProgressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticGoalProgressResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticGoalProgressResponseToJSON(value?: GetAnalyticGoalProgressResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticGoalProgressResponseDataToJSON(value.data),
  };
}

