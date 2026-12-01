import { GetAutomationCatalogResponseTriggerTypes, GetAutomationCatalogResponseTriggerTypesFromJSON, GetAutomationCatalogResponseTriggerTypesToJSON } from './GetAutomationCatalogResponseTriggerTypes.ts';
export interface GetAutomationCatalogResponse {
	triggerTypes: Array<GetAutomationCatalogResponseTriggerTypes>;
	actionTypes: Array<GetAutomationCatalogResponseTriggerTypes>;
	conditionTypes: Array<GetAutomationCatalogResponseTriggerTypes>;
}
export function GetAutomationCatalogResponseFromJSON(json: any): GetAutomationCatalogResponse {
	return GetAutomationCatalogResponseFromJSONTyped(json, false);
}
export function GetAutomationCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationCatalogResponse {
	if (json == null) return json;
	return {
		'triggerTypes': ((json['triggerTypes'] as Array<any>).map(GetAutomationCatalogResponseTriggerTypesFromJSON)),
		'actionTypes': ((json['actionTypes'] as Array<any>).map(GetAutomationCatalogResponseTriggerTypesFromJSON)),
		'conditionTypes': ((json['conditionTypes'] as Array<any>).map(GetAutomationCatalogResponseTriggerTypesFromJSON)),
	};
}
export function GetAutomationCatalogResponseToJSON(value?: GetAutomationCatalogResponse | null): any {
	if (value == null) return value;
	return {
		'triggerTypes': ((value.triggerTypes as Array<any>).map(GetAutomationCatalogResponseTriggerTypesToJSON)),
		'actionTypes': ((value.actionTypes as Array<any>).map(GetAutomationCatalogResponseTriggerTypesToJSON)),
		'conditionTypes': ((value.conditionTypes as Array<any>).map(GetAutomationCatalogResponseTriggerTypesToJSON)),
	};
}
