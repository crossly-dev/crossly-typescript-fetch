import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf2Grid {
  cohortDay: string;
  size?: number | null;
  rates: Array<number>;
}

export function GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf2Grid {
  return GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf2GridFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf2Grid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cohortDay': json['cohortDay'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'rates': json['rates'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf2GridToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf2Grid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cohortDay': value.cohortDay,
    'size': value.size,
    'rates': value.rates,
  };
}

