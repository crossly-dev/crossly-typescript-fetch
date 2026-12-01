import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAccountsItem {
  accountId: string;
  kind: ListVaultMarketAccountsItemKindEnum;
  label: string;
  entityId?: string | null;
  subaccountId?: string | null;
  role?: ListVaultMarketAccountsItemRoleEnum;
}

export enum ListVaultMarketAccountsItemKindEnum {
  Individual = 'individual',
  Subaccount = 'subaccount'
}/**
*/
export enum ListVaultMarketAccountsItemRoleEnum {
  Viewer = 'viewer',
  Trader = 'trader',
  Admin = 'admin',
  Ops = 'ops',
  Risk = 'risk'
}

export function ListVaultMarketAccountsItemFromJSON(json: any): ListVaultMarketAccountsItem {
  return ListVaultMarketAccountsItemFromJSONTyped(json, false);
}

export function ListVaultMarketAccountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAccountsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'kind': json['kind'],
    'label': json['label'],
    'entityId': !exists(json, 'entityId') ? undefined : json['entityId'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'role': !exists(json, 'role') ? undefined : json['role'],
  };
}

export function ListVaultMarketAccountsItemToJSON(value?: ListVaultMarketAccountsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'kind': value.kind,
    'label': value.label,
    'entityId': value.entityId,
    'subaccountId': value.subaccountId,
    'role': value.role,
  };
}

