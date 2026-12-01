import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfSeries {
  day: string;
  dau: number;
  sessions: number;
  newPlayers: number;
  ccuPeak: number;
  playtimeSeconds: number;
  revenueNetCents: number;
  creatorShareCents: number;
  crashes: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOfSeriesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfSeries {
  return GetWorldExperienceAnalyticResponseDataOneOfSeriesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'dau': json['dau'],
    'sessions': json['sessions'],
    'newPlayers': json['newPlayers'],
    'ccuPeak': json['ccuPeak'],
    'playtimeSeconds': json['playtimeSeconds'],
    'revenueNetCents': json['revenueNetCents'],
    'creatorShareCents': json['creatorShareCents'],
    'crashes': json['crashes'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfSeriesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'dau': value.dau,
    'sessions': value.sessions,
    'newPlayers': value.newPlayers,
    'ccuPeak': value.ccuPeak,
    'playtimeSeconds': value.playtimeSeconds,
    'revenueNetCents': value.revenueNetCents,
    'creatorShareCents': value.creatorShareCents,
    'crashes': value.crashes,
  };
}

