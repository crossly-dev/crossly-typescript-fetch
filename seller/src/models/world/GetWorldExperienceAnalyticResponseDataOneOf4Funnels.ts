import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf4Funnels {
  name: string;
  steps: Array<{ [key: string]: any; }>;
  byVersion: Array<{ [key: string]: any; }>;
}

export function GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf4Funnels {
  return GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf4FunnelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf4Funnels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'steps': json['steps'],
    'byVersion': json['byVersion'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf4FunnelsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf4Funnels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'steps': value.steps,
    'byVersion': value.byVersion,
  };
}

