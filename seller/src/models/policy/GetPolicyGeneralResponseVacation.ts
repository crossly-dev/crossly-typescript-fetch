import { GetPolicyGeneralResponseVacationAccounts, GetPolicyGeneralResponseVacationAccountsFromJSON, GetPolicyGeneralResponseVacationAccountsToJSON } from './GetPolicyGeneralResponseVacationAccounts.ts';
import { GetPolicyGeneralResponseVacationActions, GetPolicyGeneralResponseVacationActionsFromJSON, GetPolicyGeneralResponseVacationActionsToJSON } from './GetPolicyGeneralResponseVacationActions.ts';
export interface GetPolicyGeneralResponseVacation {
	enabled: boolean;
	message?: string | null;
	/** Scheduled start; null = from when it was turned on. */
	startsAt?: string | null;
	endsAt?: string | null;
	startedAt?: string | null;
	scope: GetPolicyGeneralResponseVacationScopeEnum;
	/** scope 'accounts': the accounts vacation reaches. */
	accounts: Array<GetPolicyGeneralResponseVacationAccounts>;
	actions: GetPolicyGeneralResponseVacationActions;
	scheduled: boolean;
}
export enum GetPolicyGeneralResponseVacationScopeEnum {
	All = 'all',
	Accounts = 'accounts'
}
export function GetPolicyGeneralResponseVacationFromJSON(json: any): GetPolicyGeneralResponseVacation {
	return GetPolicyGeneralResponseVacationFromJSONTyped(json, false);
}
export function GetPolicyGeneralResponseVacationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyGeneralResponseVacation {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'message': json['message'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'startedAt': json['startedAt'] ?? undefined,
		'scope': json['scope'],
		'accounts': ((json['accounts'] as Array<any>).map(GetPolicyGeneralResponseVacationAccountsFromJSON)),
		'actions': GetPolicyGeneralResponseVacationActionsFromJSON(json['actions']),
		'scheduled': json['scheduled'],
	};
}
export function GetPolicyGeneralResponseVacationToJSON(value?: GetPolicyGeneralResponseVacation | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'message': value.message,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'startedAt': value.startedAt,
		'scope': value.scope,
		'accounts': ((value.accounts as Array<any>).map(GetPolicyGeneralResponseVacationAccountsToJSON)),
		'actions': GetPolicyGeneralResponseVacationActionsToJSON(value.actions),
		'scheduled': value.scheduled,
	};
}
