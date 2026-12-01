import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectStakeUnstakeResponseData {
  unlocksAt: string;
  cooldownDays: number;
  baseUnits: string;
}

export function CreateCbxSubjectStakeUnstakeResponseDataFromJSON(json: any): CreateCbxSubjectStakeUnstakeResponseData {
  return CreateCbxSubjectStakeUnstakeResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSubjectStakeUnstakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeUnstakeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlocksAt': json['unlocksAt'],
    'cooldownDays': json['cooldownDays'],
    'baseUnits': json['baseUnits'],
  };
}

export function CreateCbxSubjectStakeUnstakeResponseDataToJSON(value?: CreateCbxSubjectStakeUnstakeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlocksAt': value.unlocksAt,
    'cooldownDays': value.cooldownDays,
    'baseUnits': value.baseUnits,
  };
}

