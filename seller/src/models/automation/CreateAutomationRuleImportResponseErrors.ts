export interface CreateAutomationRuleImportResponseErrors {
	name: string;
	errors: Array<any>;
}
export function CreateAutomationRuleImportResponseErrorsFromJSON(json: any): CreateAutomationRuleImportResponseErrors {
	return CreateAutomationRuleImportResponseErrorsFromJSONTyped(json, false);
}
export function CreateAutomationRuleImportResponseErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportResponseErrors {
	if (json == null) return json;
	return {
		'name': json['name'],
		'errors': json['errors'],
	};
}
export function CreateAutomationRuleImportResponseErrorsToJSON(value?: CreateAutomationRuleImportResponseErrors | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'errors': value.errors,
	};
}
