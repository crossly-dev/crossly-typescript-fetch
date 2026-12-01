export interface GetEventPolicyResponseDataMatrixEffective {
	/** After capability fallback (import_and_record → record when !canImportSingle). */
	action: GetEventPolicyResponseDataMatrixEffectiveActionEnum;
	/** What the rule / default said. */
	requested: GetEventPolicyResponseDataMatrixEffectiveRequestedEnum;
	scope: GetEventPolicyResponseDataMatrixEffectiveScopeEnum;
	ruleId?: string | null;
	fallbackReason?: string | null;
}
export enum GetEventPolicyResponseDataMatrixEffectiveActionEnum {
	Record = 'record',
	Ignore = 'ignore',
	Notify = 'notify',
	Review = 'review',
	MarkEnded = 'mark_ended',
	Import = 'import',
	RecordAndDelist = 'record_and_delist',
	ImportAndRecord = 'import_and_record',
	MarkEndedAndDelist = 'mark_ended_and_delist',
	Apply = 'apply',
	ApplyAndRestock = 'apply_and_restock'
}/**
*/
export enum GetEventPolicyResponseDataMatrixEffectiveRequestedEnum {
	Record = 'record',
	Ignore = 'ignore',
	Notify = 'notify',
	Review = 'review',
	MarkEnded = 'mark_ended',
	Import = 'import',
	RecordAndDelist = 'record_and_delist',
	ImportAndRecord = 'import_and_record',
	MarkEndedAndDelist = 'mark_ended_and_delist',
	Apply = 'apply',
	ApplyAndRestock = 'apply_and_restock'
}/**
*/
export enum GetEventPolicyResponseDataMatrixEffectiveScopeEnum {
	Default = 'default',
	App = 'app',
	Platform = 'platform',
	Global = 'global'
}
export function GetEventPolicyResponseDataMatrixEffectiveFromJSON(json: any): GetEventPolicyResponseDataMatrixEffective {
	return GetEventPolicyResponseDataMatrixEffectiveFromJSONTyped(json, false);
}
export function GetEventPolicyResponseDataMatrixEffectiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseDataMatrixEffective {
	if (json == null) return json;
	return {
		'action': json['action'],
		'requested': json['requested'],
		'scope': json['scope'],
		'ruleId': json['ruleId'] ?? undefined,
		'fallbackReason': json['fallbackReason'] ?? undefined,
	};
}
export function GetEventPolicyResponseDataMatrixEffectiveToJSON(value?: GetEventPolicyResponseDataMatrixEffective | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'requested': value.requested,
		'scope': value.scope,
		'ruleId': value.ruleId,
		'fallbackReason': value.fallbackReason,
	};
}
