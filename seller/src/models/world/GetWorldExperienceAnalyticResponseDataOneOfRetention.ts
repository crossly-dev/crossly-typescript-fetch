import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfRetention {
  d1?: number | null;
  d7?: number | null;
  d28?: number | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfRetention {
  return GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfRetention {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'd1': !exists(json, 'd1') ? undefined : json['d1'],
    'd7': !exists(json, 'd7') ? undefined : json['d7'],
    'd28': !exists(json, 'd28') ? undefined : json['d28'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfRetentionToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfRetention | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'd1': value.d1,
    'd7': value.d7,
    'd28': value.d28,
  };
}

