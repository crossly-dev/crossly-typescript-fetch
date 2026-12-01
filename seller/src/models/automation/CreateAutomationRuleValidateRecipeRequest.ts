import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomationRuleImportRequestOneOf1Recipes,
  CreateAutomationRuleImportRequestOneOf1RecipesFromJSON,
  CreateAutomationRuleImportRequestOneOf1RecipesFromJSONTyped,
  CreateAutomationRuleImportRequestOneOf1RecipesToJSON,
} from './CreateAutomationRuleImportRequestOneOf1Recipes.ts';
import {
  CreateAutomationRuleImportRequestOneOfMetadata,
  CreateAutomationRuleImportRequestOneOfMetadataFromJSON,
  CreateAutomationRuleImportRequestOneOfMetadataFromJSONTyped,
  CreateAutomationRuleImportRequestOneOfMetadataToJSON,
} from './CreateAutomationRuleImportRequestOneOfMetadata.ts';
import {
  CreateAutomationRuleImportRequestOneOfTrigger,
  CreateAutomationRuleImportRequestOneOfTriggerFromJSON,
  CreateAutomationRuleImportRequestOneOfTriggerFromJSONTyped,
  CreateAutomationRuleImportRequestOneOfTriggerToJSON,
} from './CreateAutomationRuleImportRequestOneOfTrigger.ts';

export interface CreateAutomationRuleValidateRecipeRequest {
  schemaVersion: number;
  name?: string;
  trigger?: CreateAutomationRuleImportRequestOneOfTrigger;
  action?: CreateAutomationRuleImportRequestOneOfTrigger;
  $schema?: string;
  description?: string;
  condition?: CreateAutomationRuleImportRequestOneOfTrigger;
  platforms?: Array<string>;
  metadata?: CreateAutomationRuleImportRequestOneOfMetadata;
  recipes?: Array<CreateAutomationRuleImportRequestOneOf1Recipes>;
  exportedAt?: string;
}

export function CreateAutomationRuleValidateRecipeRequestFromJSON(json: any): CreateAutomationRuleValidateRecipeRequest {
  return CreateAutomationRuleValidateRecipeRequestFromJSONTyped(json, false);
}

export function CreateAutomationRuleValidateRecipeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleValidateRecipeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'schemaVersion': json['schemaVersion'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'trigger': !exists(json, 'trigger') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['trigger']),
    'action': !exists(json, 'action') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['action']),
    '$schema': !exists(json, '$schema') ? undefined : json['$schema'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'condition': !exists(json, 'condition') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['condition']),
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'metadata': !exists(json, 'metadata') ? undefined : CreateAutomationRuleImportRequestOneOfMetadataFromJSON(json['metadata']),
    'recipes': !exists(json, 'recipes') ? undefined : ((json['recipes'] as Array<any>).map(CreateAutomationRuleImportRequestOneOf1RecipesFromJSON)),
    'exportedAt': !exists(json, 'exportedAt') ? undefined : json['exportedAt'],
  };
}

export function CreateAutomationRuleValidateRecipeRequestToJSON(value?: CreateAutomationRuleValidateRecipeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'schemaVersion': value.schemaVersion,
    'name': value.name,
    'trigger': CreateAutomationRuleImportRequestOneOfTriggerToJSON(value.trigger),
    'action': CreateAutomationRuleImportRequestOneOfTriggerToJSON(value.action),
    '$schema': value.$schema,
    'description': value.description,
    'condition': CreateAutomationRuleImportRequestOneOfTriggerToJSON(value.condition),
    'platforms': value.platforms,
    'metadata': CreateAutomationRuleImportRequestOneOfMetadataToJSON(value.metadata),
    'recipes': value.recipes === undefined ? undefined : ((value.recipes as Array<any>).map(CreateAutomationRuleImportRequestOneOf1RecipesToJSON)),
    'exportedAt': value.exportedAt,
  };
}

