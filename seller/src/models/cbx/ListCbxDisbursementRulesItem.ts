import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxDisbursementRulesItem {
  id: string;
  name: string;
  thresholdBaseUnits: string;
  distributeBps: number;
  checkCadenceHours: number;
  requireCoverageBps: number;
  metric: string;
  lookbackDays: number;
  maxRecipients: number;
  isActive: boolean;
  lastFiredAt?: string | null;
}

export function ListCbxDisbursementRulesItemFromJSON(json: any): ListCbxDisbursementRulesItem {
  return ListCbxDisbursementRulesItemFromJSONTyped(json, false);
}

export function ListCbxDisbursementRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'thresholdBaseUnits': json['thresholdBaseUnits'],
    'distributeBps': json['distributeBps'],
    'checkCadenceHours': json['checkCadenceHours'],
    'requireCoverageBps': json['requireCoverageBps'],
    'metric': json['metric'],
    'lookbackDays': json['lookbackDays'],
    'maxRecipients': json['maxRecipients'],
    'isActive': json['isActive'],
    'lastFiredAt': !exists(json, 'lastFiredAt') ? undefined : json['lastFiredAt'],
  };
}

export function ListCbxDisbursementRulesItemToJSON(value?: ListCbxDisbursementRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'thresholdBaseUnits': value.thresholdBaseUnits,
    'distributeBps': value.distributeBps,
    'checkCadenceHours': value.checkCadenceHours,
    'requireCoverageBps': value.requireCoverageBps,
    'metric': value.metric,
    'lookbackDays': value.lookbackDays,
    'maxRecipients': value.maxRecipients,
    'isActive': value.isActive,
    'lastFiredAt': value.lastFiredAt,
  };
}

