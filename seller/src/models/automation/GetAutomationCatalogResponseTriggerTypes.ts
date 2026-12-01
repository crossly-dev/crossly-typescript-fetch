export interface GetAutomationCatalogResponseTriggerTypes {
	id: string;
	label: string;
	description: string;
	/** JSON schema for the trigger/action/condition `*Config` field. */
	configSchema: { [key: string]: any; };
}
export function GetAutomationCatalogResponseTriggerTypesFromJSON(json: any): GetAutomationCatalogResponseTriggerTypes {
	return GetAutomationCatalogResponseTriggerTypesFromJSONTyped(json, false);
}
export function GetAutomationCatalogResponseTriggerTypesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationCatalogResponseTriggerTypes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'description': json['description'],
		'configSchema': json['configSchema'],
	};
}
export function GetAutomationCatalogResponseTriggerTypesToJSON(value?: GetAutomationCatalogResponseTriggerTypes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'description': value.description,
		'configSchema': value.configSchema,
	};
}
