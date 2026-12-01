import { exists, mapValues } from '../../runtime.ts';
/**
 * The owner's plan cap (null = unlimited); invites count.
 */
export interface GetWorldExperienceTeamResponseDataLimit {
  max?: number | null;
  used: number;
}

export function GetWorldExperienceTeamResponseDataLimitFromJSON(json: any): GetWorldExperienceTeamResponseDataLimit {
  return GetWorldExperienceTeamResponseDataLimitFromJSONTyped(json, false);
}

export function GetWorldExperienceTeamResponseDataLimitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponseDataLimit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'max': !exists(json, 'max') ? undefined : json['max'],
    'used': json['used'],
  };
}

export function GetWorldExperienceTeamResponseDataLimitToJSON(value?: GetWorldExperienceTeamResponseDataLimit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'max': value.max,
    'used': value.used,
  };
}

