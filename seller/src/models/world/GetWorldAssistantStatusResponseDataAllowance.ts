export interface GetWorldAssistantStatusResponseDataAllowance {
	ok: boolean;
	/** Why not (null when ok). */
	reason?: GetWorldAssistantStatusResponseDataAllowanceReasonEnum;
	message?: string | null;
	requestsPerDay: number;
	remainingToday: number;
	monthlyMicroUsd: number;
	remainingMicroUsd: number;
	/** When the binding cap resets. */
	resetsAt?: string | null;
}
export enum GetWorldAssistantStatusResponseDataAllowanceReasonEnum {
	Daily = 'daily',
	Monthly = 'monthly',
	Plan = 'plan'
}
export function GetWorldAssistantStatusResponseDataAllowanceFromJSON(json: any): GetWorldAssistantStatusResponseDataAllowance {
	return GetWorldAssistantStatusResponseDataAllowanceFromJSONTyped(json, false);
}
export function GetWorldAssistantStatusResponseDataAllowanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAssistantStatusResponseDataAllowance {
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
export function GetWorldAssistantStatusResponseDataAllowanceToJSON(value?: GetWorldAssistantStatusResponseDataAllowance | null): any {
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
