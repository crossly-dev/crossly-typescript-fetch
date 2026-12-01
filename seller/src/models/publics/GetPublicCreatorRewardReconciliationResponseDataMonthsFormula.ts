import { exists, mapValues } from '../../runtime.ts';
export interface GetPublicCreatorRewardReconciliationResponseDataMonthsFormula {
  version: number;
  retentionBonusBps: number;
  newPlayerBonusBps: number;
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseDataMonthsFormula {
  return GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSONTyped(json, false);
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseDataMonthsFormula {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'retentionBonusBps': json['retentionBonusBps'],
    'newPlayerBonusBps': json['newPlayerBonusBps'],
  };
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaToJSON(value?: GetPublicCreatorRewardReconciliationResponseDataMonthsFormula | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'retentionBonusBps': value.retentionBonusBps,
    'newPlayerBonusBps': value.newPlayerBonusBps,
  };
}

