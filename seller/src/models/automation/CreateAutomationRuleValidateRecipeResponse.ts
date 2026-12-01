import { CreateAutomationRuleValidateRecipeResponseResults, CreateAutomationRuleValidateRecipeResponseResultsFromJSON, CreateAutomationRuleValidateRecipeResponseResultsToJSON } from './CreateAutomationRuleValidateRecipeResponseResults.ts';
export interface CreateAutomationRuleValidateRecipeResponse {
	valid: boolean;
	count: number;
	results: Array<CreateAutomationRuleValidateRecipeResponseResults>;
}
export function CreateAutomationRuleValidateRecipeResponseFromJSON(json: any): CreateAutomationRuleValidateRecipeResponse {
	return CreateAutomationRuleValidateRecipeResponseFromJSONTyped(json, false);
}
export function CreateAutomationRuleValidateRecipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleValidateRecipeResponse {
	if (json == null) return json;
	return {
		'valid': json['valid'],
		'count': json['count'],
		'results': ((json['results'] as Array<any>).map(CreateAutomationRuleValidateRecipeResponseResultsFromJSON)),
	};
}
export function CreateAutomationRuleValidateRecipeResponseToJSON(value?: CreateAutomationRuleValidateRecipeResponse | null): any {
	if (value == null) return value;
	return {
		'valid': value.valid,
		'count': value.count,
		'results': ((value.results as Array<any>).map(CreateAutomationRuleValidateRecipeResponseResultsToJSON)),
	};
}
