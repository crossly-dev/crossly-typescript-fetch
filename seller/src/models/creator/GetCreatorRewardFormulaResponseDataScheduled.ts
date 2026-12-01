import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardFormulaResponseDataScheduledFormula,
  GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSON,
  GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSONTyped,
  GetCreatorRewardFormulaResponseDataScheduledFormulaToJSON,
} from './GetCreatorRewardFormulaResponseDataScheduledFormula.ts';

export interface GetCreatorRewardFormulaResponseDataScheduled {
  version: number;
  poolShareBps: number;
  formula: GetCreatorRewardFormulaResponseDataScheduledFormula;
  announcedAt: string;
  effectiveAt: string;
  summary: string;
}

export function GetCreatorRewardFormulaResponseDataScheduledFromJSON(json: any): GetCreatorRewardFormulaResponseDataScheduled {
  return GetCreatorRewardFormulaResponseDataScheduledFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseDataScheduledFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponseDataScheduled {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'poolShareBps': json['poolShareBps'],
    'formula': GetCreatorRewardFormulaResponseDataScheduledFormulaFromJSON(json['formula']),
    'announcedAt': json['announcedAt'],
    'effectiveAt': json['effectiveAt'],
    'summary': json['summary'],
  };
}

export function GetCreatorRewardFormulaResponseDataScheduledToJSON(value?: GetCreatorRewardFormulaResponseDataScheduled | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'poolShareBps': value.poolShareBps,
    'formula': GetCreatorRewardFormulaResponseDataScheduledFormulaToJSON(value.formula),
    'announcedAt': value.announcedAt,
    'effectiveAt': value.effectiveAt,
    'summary': value.summary,
  };
}

