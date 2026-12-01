import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals {
  sources: number;
  sinks: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals {
  return GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sources': json['sources'],
    'sinks': json['sinks'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sources': value.sources,
    'sinks': value.sinks,
  };
}

