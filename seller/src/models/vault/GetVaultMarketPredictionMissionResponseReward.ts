import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMissionResponseReward {
  pin: string;
  quest: string;
  note: string;
}

export function GetVaultMarketPredictionMissionResponseRewardFromJSON(json: any): GetVaultMarketPredictionMissionResponseReward {
  return GetVaultMarketPredictionMissionResponseRewardFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMissionResponseRewardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMissionResponseReward {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'quest': json['quest'],
    'note': json['note'],
  };
}

export function GetVaultMarketPredictionMissionResponseRewardToJSON(value?: GetVaultMarketPredictionMissionResponseReward | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
    'quest': value.quest,
    'note': value.note,
  };
}

