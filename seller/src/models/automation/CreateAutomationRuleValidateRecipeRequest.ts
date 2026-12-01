import { exists } from '../../runtime.ts';
import { CreateAutomationRuleImportRequestOneOf1Recipes, CreateAutomationRuleImportRequestOneOf1RecipesFromJSON, CreateAutomationRuleImportRequestOneOf1RecipesToJSON } from './CreateAutomationRuleImportRequestOneOf1Recipes.ts';
import { CreateAutomationRuleImportRequestOneOfMetadata, CreateAutomationRuleImportRequestOneOfMetadataFromJSON, CreateAutomationRuleImportRequestOneOfMetadataToJSON } from './CreateAutomationRuleImportRequestOneOfMetadata.ts';
import { CreateAutomationRuleImportRequestOneOfTrigger, CreateAutomationRuleImportRequestOneOfTriggerFromJSON, CreateAutomationRuleImportRequestOneOfTriggerToJSON } from './CreateAutomationRuleImportRequestOneOfTrigger.ts';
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
	if (json == null) return json;
	return {
		'schemaVersion': json['schemaVersion'],
		'name': json['name'] ?? undefined,
		'trigger': !exists(json, 'trigger') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['trigger']),
		'action': !exists(json, 'action') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['action']),
		'$schema': json['$schema'] ?? undefined,
		'description': json['description'] ?? undefined,
		'condition': !exists(json, 'condition') ? undefined : CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json['condition']),
		'platforms': json['platforms'] ?? undefined,
		'metadata': !exists(json, 'metadata') ? undefined : CreateAutomationRuleImportRequestOneOfMetadataFromJSON(json['metadata']),
		'recipes': !exists(json, 'recipes') ? undefined : ((json['recipes'] as Array<any>).map(CreateAutomationRuleImportRequestOneOf1RecipesFromJSON)),
		'exportedAt': json['exportedAt'] ?? undefined,
	};
}
export function CreateAutomationRuleValidateRecipeRequestToJSON(value?: CreateAutomationRuleValidateRecipeRequest | null): any {
	if (value == null) return value;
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
