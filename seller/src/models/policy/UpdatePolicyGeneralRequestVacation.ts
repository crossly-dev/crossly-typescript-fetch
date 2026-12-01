import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyGeneralResponseVacationAccounts,
  GetPolicyGeneralResponseVacationAccountsFromJSON,
  GetPolicyGeneralResponseVacationAccountsFromJSONTyped,
  GetPolicyGeneralResponseVacationAccountsToJSON,
} from './GetPolicyGeneralResponseVacationAccounts.ts';
import {
  UpdatePolicyGeneralRequestVacationActions,
  UpdatePolicyGeneralRequestVacationActionsFromJSON,
  UpdatePolicyGeneralRequestVacationActionsFromJSONTyped,
  UpdatePolicyGeneralRequestVacationActionsToJSON,
} from './UpdatePolicyGeneralRequestVacationActions.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'scope': !exists(json, 'scope') ? undefined : json['scope'],
    'accounts': !exists(json, 'accounts') ? undefined : ((json['accounts'] as Array<any>).map(GetPolicyGeneralResponseVacationAccountsFromJSON)),
    'actions': !exists(json, 'actions') ? undefined : UpdatePolicyGeneralRequestVacationActionsFromJSON(json['actions']),
  };
}

export function UpdatePolicyGeneralRequestVacationToJSON(value?: UpdatePolicyGeneralRequestVacation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

