import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardFormulaResponseDataFormula,
  GetCreatorRewardFormulaResponseDataFormulaFromJSON,
  GetCreatorRewardFormulaResponseDataFormulaFromJSONTyped,
  GetCreatorRewardFormulaResponseDataFormulaToJSON,
} from '../creator/GetCreatorRewardFormulaResponseDataFormula.ts';

export interface GetPublicCreatorRewardReconciliationResponseDataInForce {
  termsVersion: number;
  poolShareBps: number;
  formula: GetCreatorRewardFormulaResponseDataFormula;
}

export function GetPublicCreatorRewardReconciliationResponseDataInForceFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseDataInForce {
  return GetPublicCreatorRewardReconciliationResponseDataInForceFromJSONTyped(json, false);
}

export function GetPublicCreatorRewardReconciliationResponseDataInForceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseDataInForce {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'termsVersion': json['termsVersion'],
    'poolShareBps': json['poolShareBps'],
    'formula': GetCreatorRewardFormulaResponseDataFormulaFromJSON(json['formula']),
  };
}

export function GetPublicCreatorRewardReconciliationResponseDataInForceToJSON(value?: GetPublicCreatorRewardReconciliationResponseDataInForce | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'termsVersion': value.termsVersion,
    'poolShareBps': value.poolShareBps,
    'formula': GetCreatorRewardFormulaResponseDataFormulaToJSON(value.formula),
  };
}

