import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDcmLinkResponseOneOfAccount {
  accountId: string;
  kind: CreateVaultMarketDcmLinkResponseOneOfAccountKindEnum;
  label: string;
  subaccountId?: string | null;
}

export enum CreateVaultMarketDcmLinkResponseOneOfAccountKindEnum {
  Individual = 'individual',
  Subaccount = 'subaccount'
}

export function CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON(json: any): CreateVaultMarketDcmLinkResponseOneOfAccount {
  return CreateVaultMarketDcmLinkResponseOneOfAccountFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmLinkResponseOneOfAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponseOneOfAccount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'kind': json['kind'],
    'label': json['label'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketDcmLinkResponseOneOfAccountToJSON(value?: CreateVaultMarketDcmLinkResponseOneOfAccount | null): any {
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
    'subaccountId': value.subaccountId,
  };
}

