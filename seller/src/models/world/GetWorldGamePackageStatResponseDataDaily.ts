import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGamePackageStatResponseDataDaily {
  day: string;
  uniques: number;
  sessions: number;
  newPlayers: number;
  playtimeSeconds: number;
  firstPlayBounces: number;
  d1Retained: number;
  d7Retained: number;
  d28Retained: number;
  votes: number;
  reports: number;
  crashes: number;
  spendCents: number;
}

export function GetWorldGamePackageStatResponseDataDailyFromJSON(json: any): GetWorldGamePackageStatResponseDataDaily {
  return GetWorldGamePackageStatResponseDataDailyFromJSONTyped(json, false);
}

export function GetWorldGamePackageStatResponseDataDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponseDataDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'uniques': json['uniques'],
    'sessions': json['sessions'],
    'newPlayers': json['newPlayers'],
    'playtimeSeconds': json['playtimeSeconds'],
    'firstPlayBounces': json['firstPlayBounces'],
    'd1Retained': json['d1Retained'],
    'd7Retained': json['d7Retained'],
    'd28Retained': json['d28Retained'],
    'votes': json['votes'],
    'reports': json['reports'],
    'crashes': json['crashes'],
    'spendCents': json['spendCents'],
  };
}

export function GetWorldGamePackageStatResponseDataDailyToJSON(value?: GetWorldGamePackageStatResponseDataDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'uniques': value.uniques,
    'sessions': value.sessions,
    'newPlayers': value.newPlayers,
    'playtimeSeconds': value.playtimeSeconds,
    'firstPlayBounces': value.firstPlayBounces,
    'd1Retained': value.d1Retained,
    'd7Retained': value.d7Retained,
    'd28Retained': value.d28Retained,
    'votes': value.votes,
    'reports': value.reports,
    'crashes': value.crashes,
    'spendCents': value.spendCents,
  };
}

