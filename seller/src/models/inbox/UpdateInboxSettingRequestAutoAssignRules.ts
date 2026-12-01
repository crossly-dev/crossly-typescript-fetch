export interface UpdateInboxSettingRequestAutoAssignRules {
	assigneeUserId: string;
	id?: string;
	platform?: string | null;
	label?: string | null;
}
export function UpdateInboxSettingRequestAutoAssignRulesFromJSON(json: any): UpdateInboxSettingRequestAutoAssignRules {
	return UpdateInboxSettingRequestAutoAssignRulesFromJSONTyped(json, false);
}
export function UpdateInboxSettingRequestAutoAssignRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxSettingRequestAutoAssignRules {
	if (json == null) return json;
	return {
		'assigneeUserId': json['assigneeUserId'],
		'id': json['id'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'label': json['label'] ?? undefined,
	};
}
export function UpdateInboxSettingRequestAutoAssignRulesToJSON(value?: UpdateInboxSettingRequestAutoAssignRules | null): any {
	if (value == null) return value;
	return {
		'assigneeUserId': value.assigneeUserId,
		'id': value.id,
		'platform': value.platform,
		'label': value.label,
	};
}
