import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3StakingUnstakeResponseData {
  unlocksAt: string;
  cooldownDays: number;
}

export function CreateWeb3StakingUnstakeResponseDataFromJSON(json: any): CreateWeb3StakingUnstakeResponseData {
  return CreateWeb3StakingUnstakeResponseDataFromJSONTyped(json, false);
}

export function CreateWeb3StakingUnstakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StakingUnstakeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlocksAt': json['unlocksAt'],
    'cooldownDays': json['cooldownDays'],
  };
}

export function CreateWeb3StakingUnstakeResponseDataToJSON(value?: CreateWeb3StakingUnstakeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlocksAt': value.unlocksAt,
    'cooldownDays': value.cooldownDays,
  };
}

