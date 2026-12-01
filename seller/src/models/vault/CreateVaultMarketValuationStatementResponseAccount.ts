import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketValuationStatementResponseAccount {
  label: string;
  kind: CreateVaultMarketValuationStatementResponseAccountKindEnum;
  subaccountId?: string | null;
}

export enum CreateVaultMarketValuationStatementResponseAccountKindEnum {
  Individual = 'individual',
  Subaccount = 'subaccount'
}

export function CreateVaultMarketValuationStatementResponseAccountFromJSON(json: any): CreateVaultMarketValuationStatementResponseAccount {
  return CreateVaultMarketValuationStatementResponseAccountFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseAccount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'kind': json['kind'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketValuationStatementResponseAccountToJSON(value?: CreateVaultMarketValuationStatementResponseAccount | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'kind': value.kind,
    'subaccountId': value.subaccountId,
  };
}

