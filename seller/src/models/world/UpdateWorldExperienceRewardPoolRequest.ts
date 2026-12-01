import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceRewardPoolRequest {
  dailyCapCents?: number;
  playerDailyCents?: number;
  playerDailyGrants?: number;
}

export function UpdateWorldExperienceRewardPoolRequestFromJSON(json: any): UpdateWorldExperienceRewardPoolRequest {
  return UpdateWorldExperienceRewardPoolRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceRewardPoolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardPoolRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyCapCents': !exists(json, 'dailyCapCents') ? undefined : json['dailyCapCents'],
    'playerDailyCents': !exists(json, 'playerDailyCents') ? undefined : json['playerDailyCents'],
    'playerDailyGrants': !exists(json, 'playerDailyGrants') ? undefined : json['playerDailyGrants'],
  };
}

export function UpdateWorldExperienceRewardPoolRequestToJSON(value?: UpdateWorldExperienceRewardPoolRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyCapCents': value.dailyCapCents,
    'playerDailyCents': value.playerDailyCents,
    'playerDailyGrants': value.playerDailyGrants,
  };
}

