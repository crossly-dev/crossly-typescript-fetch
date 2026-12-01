import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf1Series {
  day: string;
  sessions: number;
  dau: number;
  playtimeSeconds: number;
  avgSessionSeconds: number;
  newPlayers: number;
  returningSessions: number;
  bounces: number;
  coplaySessions: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf1SeriesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf1Series {
  return GetWorldExperienceAnalyticResponseDataOneOf1SeriesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf1SeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf1Series {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'sessions': json['sessions'],
    'dau': json['dau'],
    'playtimeSeconds': json['playtimeSeconds'],
    'avgSessionSeconds': json['avgSessionSeconds'],
    'newPlayers': json['newPlayers'],
    'returningSessions': json['returningSessions'],
    'bounces': json['bounces'],
    'coplaySessions': json['coplaySessions'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf1SeriesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf1Series | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'sessions': value.sessions,
    'dau': value.dau,
    'playtimeSeconds': value.playtimeSeconds,
    'avgSessionSeconds': value.avgSessionSeconds,
    'newPlayers': value.newPlayers,
    'returningSessions': value.returningSessions,
    'bounces': value.bounces,
    'coplaySessions': value.coplaySessions,
  };
}

