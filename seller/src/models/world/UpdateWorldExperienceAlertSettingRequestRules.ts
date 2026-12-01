export interface UpdateWorldExperienceAlertSettingRequestRules {
	kind: UpdateWorldExperienceAlertSettingRequestRulesKindEnum;
	enabled?: boolean;
	threshold?: number;
	inbox?: boolean;
	webhook?: boolean;
}
export enum UpdateWorldExperienceAlertSettingRequestRulesKindEnum {
	CrashSpike = 'crash_spike',
	ScriptErrorSpike = 'script_error_spike',
	RetentionDrop = 'retention_drop',
	RevenueDrop = 'revenue_drop',
	RevenueSpike = 'revenue_spike',
	EconomyInflation = 'economy_inflation',
	ExperimentGuardrail = 'experiment_guardrail'
}
export function UpdateWorldExperienceAlertSettingRequestRulesFromJSON(json: any): UpdateWorldExperienceAlertSettingRequestRules {
	return UpdateWorldExperienceAlertSettingRequestRulesFromJSONTyped(json, false);
}
export function UpdateWorldExperienceAlertSettingRequestRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAlertSettingRequestRules {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'enabled': json['enabled'] ?? undefined,
		'threshold': json['threshold'] ?? undefined,
		'inbox': json['inbox'] ?? undefined,
		'webhook': json['webhook'] ?? undefined,
	};
}
export function UpdateWorldExperienceAlertSettingRequestRulesToJSON(value?: UpdateWorldExperienceAlertSettingRequestRules | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'enabled': value.enabled,
		'threshold': value.threshold,
		'inbox': value.inbox,
		'webhook': value.webhook,
	};
}
