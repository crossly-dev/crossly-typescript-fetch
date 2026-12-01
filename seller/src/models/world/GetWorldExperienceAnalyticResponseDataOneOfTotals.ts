import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfTotals {
  plays: number;
  dauAvg: number;
  mau: number;
  newPlayers: number;
  returningSessions: number;
  ccuPeak: number;
  avgSessionSeconds: number;
  playtimeHours: number;
  firstPlayBounceRate?: number | null;
  revenueNetCents: number;
  creatorShareCents: number;
  payers: number;
  crashes: number;
  errors: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOfTotalsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfTotals {
  return GetWorldExperienceAnalyticResponseDataOneOfTotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plays': json['plays'],
    'dauAvg': json['dauAvg'],
    'mau': json['mau'],
    'newPlayers': json['newPlayers'],
    'returningSessions': json['returningSessions'],
    'ccuPeak': json['ccuPeak'],
    'avgSessionSeconds': json['avgSessionSeconds'],
    'playtimeHours': json['playtimeHours'],
    'firstPlayBounceRate': !exists(json, 'firstPlayBounceRate') ? undefined : json['firstPlayBounceRate'],
    'revenueNetCents': json['revenueNetCents'],
    'creatorShareCents': json['creatorShareCents'],
    'payers': json['payers'],
    'crashes': json['crashes'],
    'errors': json['errors'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfTotalsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plays': value.plays,
    'dauAvg': value.dauAvg,
    'mau': value.mau,
    'newPlayers': value.newPlayers,
    'returningSessions': value.returningSessions,
    'ccuPeak': value.ccuPeak,
    'avgSessionSeconds': value.avgSessionSeconds,
    'playtimeHours': value.playtimeHours,
    'firstPlayBounceRate': value.firstPlayBounceRate,
    'revenueNetCents': value.revenueNetCents,
    'creatorShareCents': value.creatorShareCents,
    'payers': value.payers,
    'crashes': value.crashes,
    'errors': value.errors,
  };
}

