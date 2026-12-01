export interface GetAutomationRuleExportByIdResponseTrigger {
	type: string;
	config: { [key: string]: any; };
}
export function GetAutomationRuleExportByIdResponseTriggerFromJSON(json: any): GetAutomationRuleExportByIdResponseTrigger {
	return GetAutomationRuleExportByIdResponseTriggerFromJSONTyped(json, false);
}
export function GetAutomationRuleExportByIdResponseTriggerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponseTrigger {
	if (json == null) return json;
	return {
		'type': json['type'],
		'config': json['config'],
	};
}
export function GetAutomationRuleExportByIdResponseTriggerToJSON(value?: GetAutomationRuleExportByIdResponseTrigger | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'config': value.config,
	};
}
