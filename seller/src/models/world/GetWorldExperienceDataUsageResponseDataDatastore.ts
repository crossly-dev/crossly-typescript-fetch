import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceDataUsageResponseDataDatastore {
  requestsPerMinute: number;
  storageBytes: number;
  storageLimitBytes: number;
  keys: number;
}

export function GetWorldExperienceDataUsageResponseDataDatastoreFromJSON(json: any): GetWorldExperienceDataUsageResponseDataDatastore {
  return GetWorldExperienceDataUsageResponseDataDatastoreFromJSONTyped(json, false);
}

export function GetWorldExperienceDataUsageResponseDataDatastoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseDataDatastore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestsPerMinute': json['requestsPerMinute'],
    'storageBytes': json['storageBytes'],
    'storageLimitBytes': json['storageLimitBytes'],
    'keys': json['keys'],
  };
}

export function GetWorldExperienceDataUsageResponseDataDatastoreToJSON(value?: GetWorldExperienceDataUsageResponseDataDatastore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestsPerMinute': value.requestsPerMinute,
    'storageBytes': value.storageBytes,
    'storageLimitBytes': value.storageLimitBytes,
    'keys': value.keys,
  };
}

