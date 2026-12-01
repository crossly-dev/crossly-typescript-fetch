import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceDataUsageResponseDataMessaging {
  publishesPerMinute: number;
}

export function GetWorldExperienceDataUsageResponseDataMessagingFromJSON(json: any): GetWorldExperienceDataUsageResponseDataMessaging {
  return GetWorldExperienceDataUsageResponseDataMessagingFromJSONTyped(json, false);
}

export function GetWorldExperienceDataUsageResponseDataMessagingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseDataMessaging {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'publishesPerMinute': json['publishesPerMinute'],
  };
}

export function GetWorldExperienceDataUsageResponseDataMessagingToJSON(value?: GetWorldExperienceDataUsageResponseDataMessaging | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'publishesPerMinute': value.publishesPerMinute,
  };
}

