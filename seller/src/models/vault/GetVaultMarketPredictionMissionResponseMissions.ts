import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMissionResponseMissions {
  done: boolean;
  key: GetVaultMarketPredictionMissionResponseMissionsKeyEnum;
  title: string;
  goal: string;
  how: string;
  learn: string;
}

export enum GetVaultMarketPredictionMissionResponseMissionsKeyEnum {
  FirstCall = 'pm_first_call',
  Settled = 'pm_settled'
}

export function GetVaultMarketPredictionMissionResponseMissionsFromJSON(json: any): GetVaultMarketPredictionMissionResponseMissions {
  return GetVaultMarketPredictionMissionResponseMissionsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMissionResponseMissionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMissionResponseMissions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'done': json['done'],
    'key': json['key'],
    'title': json['title'],
    'goal': json['goal'],
    'how': json['how'],
    'learn': json['learn'],
  };
}

export function GetVaultMarketPredictionMissionResponseMissionsToJSON(value?: GetVaultMarketPredictionMissionResponseMissions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'done': value.done,
    'key': value.key,
    'title': value.title,
    'goal': value.goal,
    'how': value.how,
    'learn': value.learn,
  };
}

