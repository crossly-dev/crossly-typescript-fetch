import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticGoalResponseData,
  GetAnalyticGoalResponseDataFromJSON,
  GetAnalyticGoalResponseDataFromJSONTyped,
  GetAnalyticGoalResponseDataToJSON,
} from './GetAnalyticGoalResponseData.ts';

export interface GetAnalyticGoalResponse {
  data: GetAnalyticGoalResponseData;
}

export function GetAnalyticGoalResponseFromJSON(json: any): GetAnalyticGoalResponse {
  return GetAnalyticGoalResponseFromJSONTyped(json, false);
}

export function GetAnalyticGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticGoalResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticGoalResponseToJSON(value?: GetAnalyticGoalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticGoalResponseDataToJSON(value.data),
  };
}

