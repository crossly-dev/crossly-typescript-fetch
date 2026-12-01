import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxDisbursementRuleRequest {
  name: string;
  thresholdBaseUnits: any | null;
  distributeBps?: number;
  checkCadenceHours?: number;
  requireCoverageBps?: number;
  metric?: string;
  lookbackDays?: number;
  maxRecipients?: number;
}

export function CreateCbxDisbursementRuleRequestFromJSON(json: any): CreateCbxDisbursementRuleRequest {
  return CreateCbxDisbursementRuleRequestFromJSONTyped(json, false);
}

export function CreateCbxDisbursementRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'thresholdBaseUnits': json['thresholdBaseUnits'],
    'distributeBps': !exists(json, 'distributeBps') ? undefined : json['distributeBps'],
    'checkCadenceHours': !exists(json, 'checkCadenceHours') ? undefined : json['checkCadenceHours'],
    'requireCoverageBps': !exists(json, 'requireCoverageBps') ? undefined : json['requireCoverageBps'],
    'metric': !exists(json, 'metric') ? undefined : json['metric'],
    'lookbackDays': !exists(json, 'lookbackDays') ? undefined : json['lookbackDays'],
    'maxRecipients': !exists(json, 'maxRecipients') ? undefined : json['maxRecipients'],
  };
}

export function CreateCbxDisbursementRuleRequestToJSON(value?: CreateCbxDisbursementRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'thresholdBaseUnits': value.thresholdBaseUnits,
    'distributeBps': value.distributeBps,
    'checkCadenceHours': value.checkCadenceHours,
    'requireCoverageBps': value.requireCoverageBps,
    'metric': value.metric,
    'lookbackDays': value.lookbackDays,
    'maxRecipients': value.maxRecipients,
  };
}

