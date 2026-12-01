export interface CreateAutomationRuleImportRequestOneOfTrigger {
	type: string;
	config?: { [key: string]: any; };
}
export function CreateAutomationRuleImportRequestOneOfTriggerFromJSON(json: any): CreateAutomationRuleImportRequestOneOfTrigger {
	return CreateAutomationRuleImportRequestOneOfTriggerFromJSONTyped(json, false);
}
export function CreateAutomationRuleImportRequestOneOfTriggerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportRequestOneOfTrigger {
	if (json == null) return json;
	return {
		'type': json['type'],
		'config': json['config'] ?? undefined,
	};
}
export function CreateAutomationRuleImportRequestOneOfTriggerToJSON(value?: CreateAutomationRuleImportRequestOneOfTrigger | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'config': value.config,
	};
}
