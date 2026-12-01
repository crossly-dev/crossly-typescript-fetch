import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomationRuleValidateRecipeResponseResults,
  CreateAutomationRuleValidateRecipeResponseResultsFromJSON,
  CreateAutomationRuleValidateRecipeResponseResultsFromJSONTyped,
  CreateAutomationRuleValidateRecipeResponseResultsToJSON,
} from './CreateAutomationRuleValidateRecipeResponseResults.ts';

export interface CreateAutomationRuleValidateRecipeResponse {
  valid: boolean;
  count: number;
  results: Array<CreateAutomationRuleValidateRecipeResponseResults>;
}

export function CreateAutomationRuleValidateRecipeResponseFromJSON(json: any): CreateAutomationRuleValidateRecipeResponse {
  return CreateAutomationRuleValidateRecipeResponseFromJSONTyped(json, false);
}

export function CreateAutomationRuleValidateRecipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleValidateRecipeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valid': json['valid'],
    'count': json['count'],
    'results': ((json['results'] as Array<any>).map(CreateAutomationRuleValidateRecipeResponseResultsFromJSON)),
  };
}

export function CreateAutomationRuleValidateRecipeResponseToJSON(value?: CreateAutomationRuleValidateRecipeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valid': value.valid,
    'count': value.count,
    'results': ((value.results as Array<any>).map(CreateAutomationRuleValidateRecipeResponseResultsToJSON)),
  };
}

