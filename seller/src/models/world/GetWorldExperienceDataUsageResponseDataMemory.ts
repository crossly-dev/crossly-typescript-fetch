import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceDataUsageResponseDataMemory {
  opsPerMinute: number;
  bytes?: number | null;
  limitBytes?: number | null;
}

export function GetWorldExperienceDataUsageResponseDataMemoryFromJSON(json: any): GetWorldExperienceDataUsageResponseDataMemory {
  return GetWorldExperienceDataUsageResponseDataMemoryFromJSONTyped(json, false);
}

export function GetWorldExperienceDataUsageResponseDataMemoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseDataMemory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'opsPerMinute': json['opsPerMinute'],
    'bytes': !exists(json, 'bytes') ? undefined : json['bytes'],
    'limitBytes': !exists(json, 'limitBytes') ? undefined : json['limitBytes'],
  };
}

export function GetWorldExperienceDataUsageResponseDataMemoryToJSON(value?: GetWorldExperienceDataUsageResponseDataMemory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'opsPerMinute': value.opsPerMinute,
    'bytes': value.bytes,
    'limitBytes': value.limitBytes,
  };
}

