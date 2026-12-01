import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceRewardResponseDataLimits {
  minDepositCents: number;
  maxDepositCents: number;
  /**
   * One grant's value.
   */
  maxGrantCents: number;
  maxPlayerDailyCents: number;
  maxPlayerDailyGrants: number;
  maxExperienceDailyCents: number;
  maxPerRewardDaily: number;
  maxDefinitions: number;
}

export function GetWorldExperienceRewardResponseDataLimitsFromJSON(json: any): GetWorldExperienceRewardResponseDataLimits {
  return GetWorldExperienceRewardResponseDataLimitsFromJSONTyped(json, false);
}

export function GetWorldExperienceRewardResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minDepositCents': json['minDepositCents'],
    'maxDepositCents': json['maxDepositCents'],
    'maxGrantCents': json['maxGrantCents'],
    'maxPlayerDailyCents': json['maxPlayerDailyCents'],
    'maxPlayerDailyGrants': json['maxPlayerDailyGrants'],
    'maxExperienceDailyCents': json['maxExperienceDailyCents'],
    'maxPerRewardDaily': json['maxPerRewardDaily'],
    'maxDefinitions': json['maxDefinitions'],
  };
}

export function GetWorldExperienceRewardResponseDataLimitsToJSON(value?: GetWorldExperienceRewardResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minDepositCents': value.minDepositCents,
    'maxDepositCents': value.maxDepositCents,
    'maxGrantCents': value.maxGrantCents,
    'maxPlayerDailyCents': value.maxPlayerDailyCents,
    'maxPlayerDailyGrants': value.maxPlayerDailyGrants,
    'maxExperienceDailyCents': value.maxExperienceDailyCents,
    'maxPerRewardDaily': value.maxPerRewardDaily,
    'maxDefinitions': value.maxDefinitions,
  };
}

