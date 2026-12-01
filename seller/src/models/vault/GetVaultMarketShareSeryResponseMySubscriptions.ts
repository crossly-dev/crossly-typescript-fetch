import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryResponseMySubscriptions {
  id: string;
  shares: number;
  amountCents: number;
  status: string;
  createdAt: string;
}

export function GetVaultMarketShareSeryResponseMySubscriptionsFromJSON(json: any): GetVaultMarketShareSeryResponseMySubscriptions {
  return GetVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMySubscriptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shares': json['shares'],
    'amountCents': json['amountCents'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketShareSeryResponseMySubscriptionsToJSON(value?: GetVaultMarketShareSeryResponseMySubscriptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shares': value.shares,
    'amountCents': value.amountCents,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

