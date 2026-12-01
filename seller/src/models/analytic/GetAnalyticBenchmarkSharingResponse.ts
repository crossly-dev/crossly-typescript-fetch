import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkSharingResponseData,
  GetAnalyticBenchmarkSharingResponseDataFromJSON,
  GetAnalyticBenchmarkSharingResponseDataFromJSONTyped,
  GetAnalyticBenchmarkSharingResponseDataToJSON,
} from './GetAnalyticBenchmarkSharingResponseData.ts';

export interface GetAnalyticBenchmarkSharingResponse {
  data: GetAnalyticBenchmarkSharingResponseData;
}

export function GetAnalyticBenchmarkSharingResponseFromJSON(json: any): GetAnalyticBenchmarkSharingResponse {
  return GetAnalyticBenchmarkSharingResponseFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkSharingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkSharingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticBenchmarkSharingResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticBenchmarkSharingResponseToJSON(value?: GetAnalyticBenchmarkSharingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticBenchmarkSharingResponseDataToJSON(value.data),
  };
}

