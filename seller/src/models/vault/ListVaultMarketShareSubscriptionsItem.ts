import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareSubscriptionsItem {
  id: string;
  seriesId: string;
  shares: number;
  priceCents: number;
  amountCents: number;
  status: string;
  venue: string;
  allocatedShares?: number | null;
  earlyAccess: boolean;
  drawRank?: number | null;
  jointVaultId?: string | null;
  note?: string | null;
  createdAt: string;
  allocatedAt?: string | null;
  refundedAt?: string | null;
}

export function ListVaultMarketShareSubscriptionsItemFromJSON(json: any): ListVaultMarketShareSubscriptionsItem {
  return ListVaultMarketShareSubscriptionsItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareSubscriptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSubscriptionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'seriesId': json['seriesId'],
    'shares': json['shares'],
    'priceCents': json['priceCents'],
    'amountCents': json['amountCents'],
    'status': json['status'],
    'venue': json['venue'],
    'allocatedShares': !exists(json, 'allocatedShares') ? undefined : json['allocatedShares'],
    'earlyAccess': json['earlyAccess'],
    'drawRank': !exists(json, 'drawRank') ? undefined : json['drawRank'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdAt': json['createdAt'],
    'allocatedAt': !exists(json, 'allocatedAt') ? undefined : json['allocatedAt'],
    'refundedAt': !exists(json, 'refundedAt') ? undefined : json['refundedAt'],
  };
}

export function ListVaultMarketShareSubscriptionsItemToJSON(value?: ListVaultMarketShareSubscriptionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'seriesId': value.seriesId,
    'shares': value.shares,
    'priceCents': value.priceCents,
    'amountCents': value.amountCents,
    'status': value.status,
    'venue': value.venue,
    'allocatedShares': value.allocatedShares,
    'earlyAccess': value.earlyAccess,
    'drawRank': value.drawRank,
    'jointVaultId': value.jointVaultId,
    'note': value.note,
    'createdAt': value.createdAt,
    'allocatedAt': value.allocatedAt,
    'refundedAt': value.refundedAt,
  };
}

