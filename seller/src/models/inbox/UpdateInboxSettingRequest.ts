import { exists } from '../../runtime.ts';
import { UpdateInboxSettingRequestAutoAssignRules, UpdateInboxSettingRequestAutoAssignRulesFromJSON, UpdateInboxSettingRequestAutoAssignRulesToJSON } from './UpdateInboxSettingRequestAutoAssignRules.ts';
export interface UpdateInboxSettingRequest {
	slaWarnHours?: number;
	slaBreachHours?: number;
	autoAssignRules?: Array<UpdateInboxSettingRequestAutoAssignRules>;
}
export function UpdateInboxSettingRequestFromJSON(json: any): UpdateInboxSettingRequest {
	return UpdateInboxSettingRequestFromJSONTyped(json, false);
}
export function UpdateInboxSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxSettingRequest {
	if (json == null) return json;
	return {
		'slaWarnHours': json['slaWarnHours'] ?? undefined,
		'slaBreachHours': json['slaBreachHours'] ?? undefined,
		'autoAssignRules': !exists(json, 'autoAssignRules') ? undefined : ((json['autoAssignRules'] as Array<any>).map(UpdateInboxSettingRequestAutoAssignRulesFromJSON)),
	};
}
export function UpdateInboxSettingRequestToJSON(value?: UpdateInboxSettingRequest | null): any {
	if (value == null) return value;
	return {
		'slaWarnHours': value.slaWarnHours,
		'slaBreachHours': value.slaBreachHours,
		'autoAssignRules': value.autoAssignRules === undefined ? undefined : ((value.autoAssignRules as Array<any>).map(UpdateInboxSettingRequestAutoAssignRulesToJSON)),
	};
}
