import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSetGoalResponseOptions {
  conditions: Array<string>;
  grades: Array<string>;
}

export function GetVaultMarketSetGoalResponseOptionsFromJSON(json: any): GetVaultMarketSetGoalResponseOptions {
  return GetVaultMarketSetGoalResponseOptionsFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponseOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conditions': json['conditions'],
    'grades': json['grades'],
  };
}

export function GetVaultMarketSetGoalResponseOptionsToJSON(value?: GetVaultMarketSetGoalResponseOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conditions': value.conditions,
    'grades': value.grades,
  };
}

