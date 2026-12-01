import { exists } from '../../runtime.ts';
import { GetAutomationRuleExportByIdResponseCondition, GetAutomationRuleExportByIdResponseConditionFromJSON, GetAutomationRuleExportByIdResponseConditionToJSON } from './GetAutomationRuleExportByIdResponseCondition.ts';
import { GetAutomationRuleExportByIdResponseMetadata, GetAutomationRuleExportByIdResponseMetadataFromJSON, GetAutomationRuleExportByIdResponseMetadataToJSON } from './GetAutomationRuleExportByIdResponseMetadata.ts';
import { GetAutomationRuleExportByIdResponseTrigger, GetAutomationRuleExportByIdResponseTriggerFromJSON, GetAutomationRuleExportByIdResponseTriggerToJSON } from './GetAutomationRuleExportByIdResponseTrigger.ts';
export interface GetAutomationRuleExportByIdResponse {
	schemaVersion: number;
	name: string;
	trigger: GetAutomationRuleExportByIdResponseTrigger;
	action: GetAutomationRuleExportByIdResponseTrigger;
	/** Optional reference to the public schema URL — purely cosmetic. */
	$schema?: string | null;
	description?: string | null;
	condition?: GetAutomationRuleExportByIdResponseCondition | null;
	platforms?: Array<string> | null;
	metadata?: GetAutomationRuleExportByIdResponseMetadata | null;
}
export function GetAutomationRuleExportByIdResponseFromJSON(json: any): GetAutomationRuleExportByIdResponse {
	return GetAutomationRuleExportByIdResponseFromJSONTyped(json, false);
}
export function GetAutomationRuleExportByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponse {
	if (json == null) return json;
	return {
		'schemaVersion': json['schemaVersion'],
		'name': json['name'],
		'trigger': GetAutomationRuleExportByIdResponseTriggerFromJSON(json['trigger']),
		'action': GetAutomationRuleExportByIdResponseTriggerFromJSON(json['action']),
		'$schema': json['$schema'] ?? undefined,
		'description': json['description'] ?? undefined,
		'condition': !exists(json, 'condition') ? undefined : GetAutomationRuleExportByIdResponseConditionFromJSON(json['condition']),
		'platforms': json['platforms'] ?? undefined,
		'metadata': !exists(json, 'metadata') ? undefined : GetAutomationRuleExportByIdResponseMetadataFromJSON(json['metadata']),
	};
}
export function GetAutomationRuleExportByIdResponseToJSON(value?: GetAutomationRuleExportByIdResponse | null): any {
	if (value == null) return value;
	return {
		'schemaVersion': value.schemaVersion,
		'name': value.name,
		'trigger': GetAutomationRuleExportByIdResponseTriggerToJSON(value.trigger),
		'action': GetAutomationRuleExportByIdResponseTriggerToJSON(value.action),
		'$schema': value.$schema,
		'description': value.description,
		'condition': GetAutomationRuleExportByIdResponseConditionToJSON(value.condition),
		'platforms': value.platforms,
		'metadata': GetAutomationRuleExportByIdResponseMetadataToJSON(value.metadata),
	};
}
