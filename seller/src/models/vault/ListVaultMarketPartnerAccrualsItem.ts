import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPartnerAccrualsItem {
  id: string;
  vaultItemId: string;
  tradeId: string;
  feeCents: number;
  shareCents: number;
  status: string;
  paidAt?: string | null;
  voidReason?: string | null;
  createdAt: string;
}

export function ListVaultMarketPartnerAccrualsItemFromJSON(json: any): ListVaultMarketPartnerAccrualsItem {
  return ListVaultMarketPartnerAccrualsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPartnerAccrualsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPartnerAccrualsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'vaultItemId': json['vaultItemId'],
    'tradeId': json['tradeId'],
    'feeCents': json['feeCents'],
    'shareCents': json['shareCents'],
    'status': json['status'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
    'voidReason': !exists(json, 'voidReason') ? undefined : json['voidReason'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketPartnerAccrualsItemToJSON(value?: ListVaultMarketPartnerAccrualsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'vaultItemId': value.vaultItemId,
    'tradeId': value.tradeId,
    'feeCents': value.feeCents,
    'shareCents': value.shareCents,
    'status': value.status,
    'paidAt': value.paidAt,
    'voidReason': value.voidReason,
    'createdAt': value.createdAt,
  };
}

