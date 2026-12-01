import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxDisbursementRuleResponseData {
  ruleId: string;
  isActive: boolean;
}

export function CreateCbxDisbursementRuleResponseDataFromJSON(json: any): CreateCbxDisbursementRuleResponseData {
  return CreateCbxDisbursementRuleResponseDataFromJSONTyped(json, false);
}

export function CreateCbxDisbursementRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': json['ruleId'],
    'isActive': json['isActive'],
  };
}

export function CreateCbxDisbursementRuleResponseDataToJSON(value?: CreateCbxDisbursementRuleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'isActive': value.isActive,
  };
}

