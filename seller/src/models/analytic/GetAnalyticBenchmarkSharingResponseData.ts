import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticBenchmarkSharingResponseData {
  sharing: boolean;
  updatedAt?: string | null;
}

export function GetAnalyticBenchmarkSharingResponseDataFromJSON(json: any): GetAnalyticBenchmarkSharingResponseData {
  return GetAnalyticBenchmarkSharingResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkSharingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkSharingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sharing': json['sharing'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetAnalyticBenchmarkSharingResponseDataToJSON(value?: GetAnalyticBenchmarkSharingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sharing': value.sharing,
    'updatedAt': value.updatedAt,
  };
}

