import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf3Series {
  day: string;
  revenueNetCents: number;
  creatorShareCents: number;
  payers: number;
  dau: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf3SeriesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf3Series {
  return GetWorldExperienceAnalyticResponseDataOneOf3SeriesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf3SeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf3Series {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'revenueNetCents': json['revenueNetCents'],
    'creatorShareCents': json['creatorShareCents'],
    'payers': json['payers'],
    'dau': json['dau'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf3SeriesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf3Series | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'revenueNetCents': value.revenueNetCents,
    'creatorShareCents': value.creatorShareCents,
    'payers': value.payers,
    'dau': value.dau,
  };
}

