import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPoolStakesItem {
  id: string;
  status: string;
  stakedBaseUnits: string;
  shares: string;
  stakedValueCents: number;
  paidCents: number;
  redeemsCents: number;
  redeemsBaseUnits?: string | null;
  cooldownUntil?: string | null;
  createdAt: string;
}

export function ListVaultMarketPoolStakesItemFromJSON(json: any): ListVaultMarketPoolStakesItem {
  return ListVaultMarketPoolStakesItemFromJSONTyped(json, false);
}

export function ListVaultMarketPoolStakesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPoolStakesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'stakedBaseUnits': json['stakedBaseUnits'],
    'shares': json['shares'],
    'stakedValueCents': json['stakedValueCents'],
    'paidCents': json['paidCents'],
    'redeemsCents': json['redeemsCents'],
    'redeemsBaseUnits': !exists(json, 'redeemsBaseUnits') ? undefined : json['redeemsBaseUnits'],
    'cooldownUntil': !exists(json, 'cooldownUntil') ? undefined : json['cooldownUntil'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketPoolStakesItemToJSON(value?: ListVaultMarketPoolStakesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'stakedBaseUnits': value.stakedBaseUnits,
    'shares': value.shares,
    'stakedValueCents': value.stakedValueCents,
    'paidCents': value.paidCents,
    'redeemsCents': value.redeemsCents,
    'redeemsBaseUnits': value.redeemsBaseUnits,
    'cooldownUntil': value.cooldownUntil,
    'createdAt': value.createdAt,
  };
}

