import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorRewardFormulaResponseDataScheduledFormula {
  retentionBonusBps: number;
  newPlayerBonusBps: number;
}

export function GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSON(json: any): GetCreatorRewardFormulaResponseDataScheduledFormula {
  return GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponseDataScheduledFormula {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'retentionBonusBps': json['retentionBonusBps'],
    'newPlayerBonusBps': json['newPlayerBonusBps'],
  };
}

export function GetCreatorRewardFormulaResponseDataScheduledFormulaToJSON(value?: GetCreatorRewardFormulaResponseDataScheduledFormula | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'retentionBonusBps': value.retentionBonusBps,
    'newPlayerBonusBps': value.newPlayerBonusBps,
  };
}

