import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAnalyticGoalResponseData,
  CreateAnalyticGoalResponseDataFromJSON,
  CreateAnalyticGoalResponseDataFromJSONTyped,
  CreateAnalyticGoalResponseDataToJSON,
} from './CreateAnalyticGoalResponseData.ts';

export interface GetAnalyticGoalResponseData {
  rows: Array<CreateAnalyticGoalResponseData>;
}

export function GetAnalyticGoalResponseDataFromJSON(json: any): GetAnalyticGoalResponseData {
  return GetAnalyticGoalResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticGoalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': ((json['rows'] as Array<any>).map(CreateAnalyticGoalResponseDataFromJSON)),
  };
}

export function GetAnalyticGoalResponseDataToJSON(value?: GetAnalyticGoalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': ((value.rows as Array<any>).map(CreateAnalyticGoalResponseDataToJSON)),
  };
}

