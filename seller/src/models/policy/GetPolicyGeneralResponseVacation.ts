import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyGeneralResponseVacationAccounts,
  GetPolicyGeneralResponseVacationAccountsFromJSON,
  GetPolicyGeneralResponseVacationAccountsFromJSONTyped,
  GetPolicyGeneralResponseVacationAccountsToJSON,
} from './GetPolicyGeneralResponseVacationAccounts.ts';
import {
  GetPolicyGeneralResponseVacationActions,
  GetPolicyGeneralResponseVacationActionsFromJSON,
  GetPolicyGeneralResponseVacationActionsFromJSONTyped,
  GetPolicyGeneralResponseVacationActionsToJSON,
} from './GetPolicyGeneralResponseVacationActions.ts';

export interface GetPolicyGeneralResponseVacation {
  enabled: boolean;
  message?: string | null;
  /**
   * Scheduled start; null = from when it was turned on.
   */
  startsAt?: string | null;
  endsAt?: string | null;
  startedAt?: string | null;
  scope: GetPolicyGeneralResponseVacationScopeEnum;
  /**
   * scope 'accounts': the accounts vacation reaches.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'scope': json['scope'],
    'accounts': ((json['accounts'] as Array<any>).map(GetPolicyGeneralResponseVacationAccountsFromJSON)),
    'actions': GetPolicyGeneralResponseVacationActionsFromJSON(json['actions']),
    'scheduled': json['scheduled'],
  };
}

export function GetPolicyGeneralResponseVacationToJSON(value?: GetPolicyGeneralResponseVacation | null): any {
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
    'startedAt': value.startedAt,
    'scope': value.scope,
    'accounts': ((value.accounts as Array<any>).map(GetPolicyGeneralResponseVacationAccountsToJSON)),
    'actions': GetPolicyGeneralResponseVacationActionsToJSON(value.actions),
    'scheduled': value.scheduled,
  };
}

