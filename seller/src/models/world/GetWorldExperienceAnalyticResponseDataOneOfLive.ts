import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfLive {
  ccu: number;
  servers: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfLive {
  return GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfLive {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ccu': json['ccu'],
    'servers': json['servers'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfLiveToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfLive | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ccu': value.ccu,
    'servers': value.servers,
  };
}

