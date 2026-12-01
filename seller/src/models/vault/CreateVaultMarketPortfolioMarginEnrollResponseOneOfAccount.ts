import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
  accountId: string;
  kind: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountKindEnum;
  label: string;
  subaccountId?: string | null;
  entityId?: string | null;
}

export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountKindEnum {
  Individual = 'individual',
  Subaccount = 'subaccount'
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
  return CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'kind': json['kind'],
    'label': json['label'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'entityId': !exists(json, 'entityId') ? undefined : json['entityId'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount | null): any {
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
    'entityId': value.entityId,
  };
}

