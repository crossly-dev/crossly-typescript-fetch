import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationRuleValidateRecipeResponseResults {
  name: string;
  valid: boolean;
  errors: Array<{ [key: string]: any; }>;
}

export function CreateAutomationRuleValidateRecipeResponseResultsFromJSON(json: any): CreateAutomationRuleValidateRecipeResponseResults {
  return CreateAutomationRuleValidateRecipeResponseResultsFromJSONTyped(json, false);
}

export function CreateAutomationRuleValidateRecipeResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleValidateRecipeResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'valid': json['valid'],
    'errors': json['errors'],
  };
}

export function CreateAutomationRuleValidateRecipeResponseResultsToJSON(value?: CreateAutomationRuleValidateRecipeResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'valid': value.valid,
    'errors': value.errors,
  };
}

