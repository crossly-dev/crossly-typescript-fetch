import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxDisbursementProgressItem {
  ruleId: string;
  name: string;
  poolBaseUnits: string;
  thresholdBaseUnits: string;
  progressBps: number;
  nextEligibleAt?: string | null;
  lastFiredAt?: string | null;
}

export function ListCbxDisbursementProgressItemFromJSON(json: any): ListCbxDisbursementProgressItem {
  return ListCbxDisbursementProgressItemFromJSONTyped(json, false);
}

export function ListCbxDisbursementProgressItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementProgressItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': json['ruleId'],
    'name': json['name'],
    'poolBaseUnits': json['poolBaseUnits'],
    'thresholdBaseUnits': json['thresholdBaseUnits'],
    'progressBps': json['progressBps'],
    'nextEligibleAt': !exists(json, 'nextEligibleAt') ? undefined : json['nextEligibleAt'],
    'lastFiredAt': !exists(json, 'lastFiredAt') ? undefined : json['lastFiredAt'],
  };
}

export function ListCbxDisbursementProgressItemToJSON(value?: ListCbxDisbursementProgressItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'name': value.name,
    'poolBaseUnits': value.poolBaseUnits,
    'thresholdBaseUnits': value.thresholdBaseUnits,
    'progressBps': value.progressBps,
    'nextEligibleAt': value.nextEligibleAt,
    'lastFiredAt': value.lastFiredAt,
  };
}

