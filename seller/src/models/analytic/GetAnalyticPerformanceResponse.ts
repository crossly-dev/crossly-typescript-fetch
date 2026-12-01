import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticPerformanceResponseData,
  GetAnalyticPerformanceResponseDataFromJSON,
  GetAnalyticPerformanceResponseDataFromJSONTyped,
  GetAnalyticPerformanceResponseDataToJSON,
} from './GetAnalyticPerformanceResponseData.ts';

export interface GetAnalyticPerformanceResponse {
  data: GetAnalyticPerformanceResponseData;
}

export function GetAnalyticPerformanceResponseFromJSON(json: any): GetAnalyticPerformanceResponse {
  return GetAnalyticPerformanceResponseFromJSONTyped(json, false);
}

export function GetAnalyticPerformanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticPerformanceResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticPerformanceResponseToJSON(value?: GetAnalyticPerformanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticPerformanceResponseDataToJSON(value.data),
  };
}

