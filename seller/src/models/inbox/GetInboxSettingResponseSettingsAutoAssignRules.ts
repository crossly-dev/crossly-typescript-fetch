export interface GetInboxSettingResponseSettingsAutoAssignRules {
	id: string;
	/** A marketplace id (`ebay`, `poshmark`, ...); null = any. */
	platform?: string | null;
	/** A conversation label; null = any. */
	label?: string | null;
	assigneeUserId: string;
}
export function GetInboxSettingResponseSettingsAutoAssignRulesFromJSON(json: any): GetInboxSettingResponseSettingsAutoAssignRules {
	return GetInboxSettingResponseSettingsAutoAssignRulesFromJSONTyped(json, false);
}
export function GetInboxSettingResponseSettingsAutoAssignRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxSettingResponseSettingsAutoAssignRules {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'] ?? undefined,
		'label': json['label'] ?? undefined,
		'assigneeUserId': json['assigneeUserId'],
	};
}
export function GetInboxSettingResponseSettingsAutoAssignRulesToJSON(value?: GetInboxSettingResponseSettingsAutoAssignRules | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'label': value.label,
		'assigneeUserId': value.assigneeUserId,
	};
}
