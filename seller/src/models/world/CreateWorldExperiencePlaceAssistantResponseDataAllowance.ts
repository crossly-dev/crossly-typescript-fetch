export interface CreateWorldExperiencePlaceAssistantResponseDataAllowance {
	ok: boolean;
	/** Why not (null when ok). */
	reason?: CreateWorldExperiencePlaceAssistantResponseDataAllowanceReasonEnum;
	message?: string | null;
	requestsPerDay: number;
	remainingToday: number;
	monthlyMicroUsd: number;
	remainingMicroUsd: number;
	/** When the binding cap resets. */
	resetsAt?: string | null;
}
export enum CreateWorldExperiencePlaceAssistantResponseDataAllowanceReasonEnum {
	Daily = 'daily',
	Monthly = 'monthly',
	Plan = 'plan'
}
export function CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseDataAllowance {
	return CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantResponseDataAllowanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseDataAllowance {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'reason': json['reason'] ?? undefined,
		'message': json['message'] ?? undefined,
		'requestsPerDay': json['requestsPerDay'],
		'remainingToday': json['remainingToday'],
		'monthlyMicroUsd': json['monthlyMicroUsd'],
		'remainingMicroUsd': json['remainingMicroUsd'],
		'resetsAt': json['resetsAt'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceAssistantResponseDataAllowanceToJSON(value?: CreateWorldExperiencePlaceAssistantResponseDataAllowance | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'reason': value.reason,
		'message': value.message,
		'requestsPerDay': value.requestsPerDay,
		'remainingToday': value.remainingToday,
		'monthlyMicroUsd': value.monthlyMicroUsd,
		'remainingMicroUsd': value.remainingMicroUsd,
		'resetsAt': value.resetsAt,
	};
}
