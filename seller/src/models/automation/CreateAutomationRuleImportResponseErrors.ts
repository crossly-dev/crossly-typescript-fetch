import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationRuleImportResponseErrors {
  name: string;
  errors: Array<any>;
}

export function CreateAutomationRuleImportResponseErrorsFromJSON(json: any): CreateAutomationRuleImportResponseErrors {
  return CreateAutomationRuleImportResponseErrorsFromJSONTyped(json, false);
}

export function CreateAutomationRuleImportResponseErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportResponseErrors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'errors': json['errors'],
  };
}

export function CreateAutomationRuleImportResponseErrorsToJSON(value?: CreateAutomationRuleImportResponseErrors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'errors': value.errors,
  };
}

