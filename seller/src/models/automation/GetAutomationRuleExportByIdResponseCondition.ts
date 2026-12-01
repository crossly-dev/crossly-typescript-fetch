import { exists, mapValues } from '../../runtime.ts';
/**
 * Omit or set `type: 'none'` to fire on every match.
 */
export interface GetAutomationRuleExportByIdResponseCondition {
  type: string;
  config: { [key: string]: any; };
}

export function GetAutomationRuleExportByIdResponseConditionFromJSON(json: any): GetAutomationRuleExportByIdResponseCondition {
  return GetAutomationRuleExportByIdResponseConditionFromJSONTyped(json, false);
}

export function GetAutomationRuleExportByIdResponseConditionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponseCondition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'config': json['config'],
  };
}

export function GetAutomationRuleExportByIdResponseConditionToJSON(value?: GetAutomationRuleExportByIdResponseCondition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'config': value.config,
  };
}

