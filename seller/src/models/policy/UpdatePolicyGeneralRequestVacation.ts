import { exists } from '../../runtime.ts';
import { GetPolicyGeneralResponseVacationAccounts, GetPolicyGeneralResponseVacationAccountsFromJSON, GetPolicyGeneralResponseVacationAccountsToJSON } from './GetPolicyGeneralResponseVacationAccounts.ts';
import { UpdatePolicyGeneralRequestVacationActions, UpdatePolicyGeneralRequestVacationActionsFromJSON, UpdatePolicyGeneralRequestVacationActionsToJSON } from './UpdatePolicyGeneralRequestVacationActions.ts';
export interface UpdatePolicyGeneralRequestVacation {
	enabled: boolean;
	message?: string | null;
	startsAt?: string | null;
	endsAt?: string | null;
	scope?: UpdatePolicyGeneralRequestVacationScopeEnum;
	accounts?: Array<GetPolicyGeneralResponseVacationAccounts>;
	actions?: UpdatePolicyGeneralRequestVacationActions;
}
export enum UpdatePolicyGeneralRequestVacationScopeEnum {
	All = 'all',
	Accounts = 'accounts'
}
export function UpdatePolicyGeneralRequestVacationFromJSON(json: any): UpdatePolicyGeneralRequestVacation {
	return UpdatePolicyGeneralRequestVacationFromJSONTyped(json, false);
}
export function UpdatePolicyGeneralRequestVacationFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralRequestVacation {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'message': json['message'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'scope': json['scope'] ?? undefined,
		'accounts': !exists(json, 'accounts') ? undefined : ((json['accounts'] as Array<any>).map(GetPolicyGeneralResponseVacationAccountsFromJSON)),
		'actions': !exists(json, 'actions') ? undefined : UpdatePolicyGeneralRequestVacationActionsFromJSON(json['actions']),
	};
}
export function UpdatePolicyGeneralRequestVacationToJSON(value?: UpdatePolicyGeneralRequestVacation | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'message': value.message,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'scope': value.scope,
		'accounts': value.accounts === undefined ? undefined : ((value.accounts as Array<any>).map(GetPolicyGeneralResponseVacationAccountsToJSON)),
		'actions': UpdatePolicyGeneralRequestVacationActionsToJSON(value.actions),
	};
}
