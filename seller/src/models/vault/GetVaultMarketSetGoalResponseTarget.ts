import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSetGoalResponseTarget {
  text: string;
  condition?: string | null;
  gradeMode: GetVaultMarketSetGoalResponseTargetGradeModeEnum;
  gradeKey?: string | null;
}

export enum GetVaultMarketSetGoalResponseTargetGradeModeEnum {
  Any = 'any',
  Exact = 'exact',
  Ungraded = 'ungraded'
}

export function GetVaultMarketSetGoalResponseTargetFromJSON(json: any): GetVaultMarketSetGoalResponseTarget {
  return GetVaultMarketSetGoalResponseTargetFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponseTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponseTarget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeMode': json['gradeMode'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function GetVaultMarketSetGoalResponseTargetToJSON(value?: GetVaultMarketSetGoalResponseTarget | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
    'condition': value.condition,
    'gradeMode': value.gradeMode,
    'gradeKey': value.gradeKey,
  };
}

