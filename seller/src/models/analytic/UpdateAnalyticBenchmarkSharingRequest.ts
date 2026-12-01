import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAnalyticBenchmarkSharingRequest {
  sharing: boolean;
}

export function UpdateAnalyticBenchmarkSharingRequestFromJSON(json: any): UpdateAnalyticBenchmarkSharingRequest {
  return UpdateAnalyticBenchmarkSharingRequestFromJSONTyped(json, false);
}

export function UpdateAnalyticBenchmarkSharingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAnalyticBenchmarkSharingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sharing': json['sharing'],
  };
}

export function UpdateAnalyticBenchmarkSharingRequestToJSON(value?: UpdateAnalyticBenchmarkSharingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sharing': value.sharing,
  };
}

