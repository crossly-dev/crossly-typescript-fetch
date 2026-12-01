import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationRuleImportRequestOneOf1Recipes {
  schemaVersion: number;
  name: string;
  trigger: { [key: string]: any; };
  action: { [key: string]: any; };
  /**
   * Optional reference to the public schema URL — purely cosmetic.
   */
  $schema?: string;
  description?: string;
  /**
   * Omit or set `type: 'none'` to fire on every match.
   */
  condition?: { [key: string]: any; };
  platforms?: Array<string>;
  /**
   * Community-library metadata. Server ignores; UI may render.
   */
  metadata?: { [key: string]: any; };
}

export function CreateAutomationRuleImportRequestOneOf1RecipesFromJSON(json: any): CreateAutomationRuleImportRequestOneOf1Recipes {
  return CreateAutomationRuleImportRequestOneOf1RecipesFromJSONTyped(json, false);
}

export function CreateAutomationRuleImportRequestOneOf1RecipesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportRequestOneOf1Recipes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'schemaVersion': json['schemaVersion'],
    'name': json['name'],
    'trigger': json['trigger'],
    'action': json['action'],
    '$schema': !exists(json, '$schema') ? undefined : json['$schema'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'metadata': !exists(json, 'metadata') ? undefined : json['metadata'],
  };
}

export function CreateAutomationRuleImportRequestOneOf1RecipesToJSON(value?: CreateAutomationRuleImportRequestOneOf1Recipes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'schemaVersion': value.schemaVersion,
    'name': value.name,
    'trigger': value.trigger,
    'action': value.action,
    '$schema': value.$schema,
    'description': value.description,
    'condition': value.condition,
    'platforms': value.platforms,
    'metadata': value.metadata,
  };
}

