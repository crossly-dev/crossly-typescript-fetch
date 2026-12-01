import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorRewardFormulaResponseDataFormula {
  retentionBonusBps: number;
  newPlayerBonusBps: number;
  weight: string;
  retained: string;
  newPlayer: string;
  eligibility: string;
}

export function GetCreatorRewardFormulaResponseDataFormulaFromJSON(json: any): GetCreatorRewardFormulaResponseDataFormula {
  return GetCreatorRewardFormulaResponseDataFormulaFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseDataFormulaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponseDataFormula {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'retentionBonusBps': json['retentionBonusBps'],
    'newPlayerBonusBps': json['newPlayerBonusBps'],
    'weight': json['weight'],
    'retained': json['retained'],
    'newPlayer': json['newPlayer'],
    'eligibility': json['eligibility'],
  };
}

export function GetCreatorRewardFormulaResponseDataFormulaToJSON(value?: GetCreatorRewardFormulaResponseDataFormula | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'retentionBonusBps': value.retentionBonusBps,
    'newPlayerBonusBps': value.newPlayerBonusBps,
    'weight': value.weight,
    'retained': value.retained,
    'newPlayer': value.newPlayer,
    'eligibility': value.eligibility,
  };
}

