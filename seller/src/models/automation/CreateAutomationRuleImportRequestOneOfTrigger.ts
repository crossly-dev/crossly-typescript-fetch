import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationRuleImportRequestOneOfTrigger {
  type: string;
  config?: { [key: string]: any; };
}

export function CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json: any): CreateAutomationRuleImportRequestOneOfTrigger {
  return CreateAutomationRuleImportRequestOneOfTriggerFromJSONTyped(json, false);
}

export function CreateAutomationRuleImportRequestOneOfTriggerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportRequestOneOfTrigger {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'config': !exists(json, 'config') ? undefined : json['config'],
  };
}

export function CreateAutomationRuleImportRequestOneOfTriggerToJSON(value?: CreateAutomationRuleImportRequestOneOfTrigger | null): any {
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

