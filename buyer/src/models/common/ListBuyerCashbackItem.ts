import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCashbackItem {
  id: string;
  status: string;
  storeName: string;
  storeHost: string;
  orderCents?: number | null;
  /**
   * What WE will pay. Never the commission — that is our revenue and
   * is not the shopper's business.
   */
  cashbackCents?: number | null;
  activatedAt: Date;
  confirmedAt?: Date | null;
  paidAt?: Date | null;
  expiredAt?: Date | null;
  rejectedReason?: string | null;
}

export function ListBuyerCashbackItemFromJSON(json: any): ListBuyerCashbackItem {
  return ListBuyerCashbackItemFromJSONTyped(json, false);
}

export function ListBuyerCashbackItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCashbackItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'storeName': json['storeName'],
    'storeHost': json['storeHost'],
    'orderCents': !exists(json, 'orderCents') ? undefined : json['orderCents'],
    'cashbackCents': !exists(json, 'cashbackCents') ? undefined : json['cashbackCents'],
    'activatedAt': (new Date(json['activatedAt'])),
    'confirmedAt': !exists(json, 'confirmedAt') ? undefined : (json['confirmedAt'] === null ? null : new Date(json['confirmedAt'])),
    'paidAt': !exists(json, 'paidAt') ? undefined : (json['paidAt'] === null ? null : new Date(json['paidAt'])),
    'expiredAt': !exists(json, 'expiredAt') ? undefined : (json['expiredAt'] === null ? null : new Date(json['expiredAt'])),
    'rejectedReason': !exists(json, 'rejectedReason') ? undefined : json['rejectedReason'],
  };
}

export function ListBuyerCashbackItemToJSON(value?: ListBuyerCashbackItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'storeName': value.storeName,
    'storeHost': value.storeHost,
    'orderCents': value.orderCents,
    'cashbackCents': value.cashbackCents,
    'activatedAt': (value.activatedAt.toISOString()),
    'confirmedAt': value.confirmedAt === undefined ? undefined : (value.confirmedAt === null ? null : value.confirmedAt.toISOString()),
    'paidAt': value.paidAt === undefined ? undefined : (value.paidAt === null ? null : value.paidAt.toISOString()),
    'expiredAt': value.expiredAt === undefined ? undefined : (value.expiredAt === null ? null : value.expiredAt.toISOString()),
    'rejectedReason': value.rejectedReason,
  };
}

