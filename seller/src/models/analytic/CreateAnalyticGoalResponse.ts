import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAnalyticGoalResponseData,
  CreateAnalyticGoalResponseDataFromJSON,
  CreateAnalyticGoalResponseDataFromJSONTyped,
  CreateAnalyticGoalResponseDataToJSON,
} from './CreateAnalyticGoalResponseData.ts';

export interface CreateAnalyticGoalResponse {
  data: CreateAnalyticGoalResponseData;
}

export function CreateAnalyticGoalResponseFromJSON(json: any): CreateAnalyticGoalResponse {
  return CreateAnalyticGoalResponseFromJSONTyped(json, false);
}

export function CreateAnalyticGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticGoalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAnalyticGoalResponseDataFromJSON(json['data']),
  };
}

export function CreateAnalyticGoalResponseToJSON(value?: CreateAnalyticGoalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAnalyticGoalResponseDataToJSON(value.data),
  };
}

