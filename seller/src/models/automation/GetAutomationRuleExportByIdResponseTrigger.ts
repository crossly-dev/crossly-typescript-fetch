import { exists, mapValues } from '../../runtime.ts';
export interface GetAutomationRuleExportByIdResponseTrigger {
  type: string;
  config: { [key: string]: any; };
}

export function GetAutomationRuleExportByIdResponseTriggerFromJSON(json: any): GetAutomationRuleExportByIdResponseTrigger {
  return GetAutomationRuleExportByIdResponseTriggerFromJSONTyped(json, false);
}

export function GetAutomationRuleExportByIdResponseTriggerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponseTrigger {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'config': json['config'],
  };
}

export function GetAutomationRuleExportByIdResponseTriggerToJSON(value?: GetAutomationRuleExportByIdResponseTrigger | null): any {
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

