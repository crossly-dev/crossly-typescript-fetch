import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardFormulaResponseDataFormula,
  GetCreatorRewardFormulaResponseDataFormulaFromJSON,
  GetCreatorRewardFormulaResponseDataFormulaFromJSONTyped,
  GetCreatorRewardFormulaResponseDataFormulaToJSON,
} from './GetCreatorRewardFormulaResponseDataFormula.ts';
import {
  GetCreatorRewardFormulaResponseDataRules,
  GetCreatorRewardFormulaResponseDataRulesFromJSON,
  GetCreatorRewardFormulaResponseDataRulesFromJSONTyped,
  GetCreatorRewardFormulaResponseDataRulesToJSON,
} from './GetCreatorRewardFormulaResponseDataRules.ts';
import {
  GetCreatorRewardFormulaResponseDataScheduled,
  GetCreatorRewardFormulaResponseDataScheduledFromJSON,
  GetCreatorRewardFormulaResponseDataScheduledFromJSONTyped,
  GetCreatorRewardFormulaResponseDataScheduledToJSON,
} from './GetCreatorRewardFormulaResponseDataScheduled.ts';

export interface GetCreatorRewardFormulaResponseData {
  formula: GetCreatorRewardFormulaResponseDataFormula;
  poolShareBps: number;
  termsVersion: number;
  noticeDays: number;
  scheduled: Array<GetCreatorRewardFormulaResponseDataScheduled>;
  rules: GetCreatorRewardFormulaResponseDataRules;
}

export function GetCreatorRewardFormulaResponseDataFromJSON(json: any): GetCreatorRewardFormulaResponseData {
  return GetCreatorRewardFormulaResponseDataFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'formula': GetCreatorRewardFormulaResponseDataFormulaFromJSON(json['formula']),
    'poolShareBps': json['poolShareBps'],
    'termsVersion': json['termsVersion'],
    'noticeDays': json['noticeDays'],
    'scheduled': ((json['scheduled'] as Array<any>).map(GetCreatorRewardFormulaResponseDataScheduledFromJSON)),
    'rules': GetCreatorRewardFormulaResponseDataRulesFromJSON(json['rules']),
  };
}

export function GetCreatorRewardFormulaResponseDataToJSON(value?: GetCreatorRewardFormulaResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'formula': GetCreatorRewardFormulaResponseDataFormulaToJSON(value.formula),
    'poolShareBps': value.poolShareBps,
    'termsVersion': value.termsVersion,
    'noticeDays': value.noticeDays,
    'scheduled': ((value.scheduled as Array<any>).map(GetCreatorRewardFormulaResponseDataScheduledToJSON)),
    'rules': GetCreatorRewardFormulaResponseDataRulesToJSON(value.rules),
  };
}

