import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkResponseData,
  GetAnalyticBenchmarkResponseDataFromJSON,
  GetAnalyticBenchmarkResponseDataFromJSONTyped,
  GetAnalyticBenchmarkResponseDataToJSON,
} from './GetAnalyticBenchmarkResponseData.ts';

export interface GetAnalyticBenchmarkResponse {
  data: GetAnalyticBenchmarkResponseData;
}

export function GetAnalyticBenchmarkResponseFromJSON(json: any): GetAnalyticBenchmarkResponse {
  return GetAnalyticBenchmarkResponseFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticBenchmarkResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticBenchmarkResponseToJSON(value?: GetAnalyticBenchmarkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticBenchmarkResponseDataToJSON(value.data),
  };
}

