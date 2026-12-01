import { exists, mapValues } from '../../runtime.ts';
export interface ListGameCouponsItem {
  id: string;
  game: string;
  valueCents: number;
  status: ListGameCouponsItemStatusEnum;
  earnedAt: number;
  expiresAt: number;
  /**
   * Bucks it paid, once redeemed.
   */
  paidCents?: number | null;
}

export enum ListGameCouponsItemStatusEnum {
  Expired = 'expired',
  Live = 'live',
  Redeemed = 'redeemed'
}

export function ListGameCouponsItemFromJSON(json: any): ListGameCouponsItem {
  return ListGameCouponsItemFromJSONTyped(json, false);
}

export function ListGameCouponsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameCouponsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'game': json['game'],
    'valueCents': json['valueCents'],
    'status': json['status'],
    'earnedAt': json['earnedAt'],
    'expiresAt': json['expiresAt'],
    'paidCents': !exists(json, 'paidCents') ? undefined : json['paidCents'],
  };
}

export function ListGameCouponsItemToJSON(value?: ListGameCouponsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'game': value.game,
    'valueCents': value.valueCents,
    'status': value.status,
    'earnedAt': value.earnedAt,
    'expiresAt': value.expiresAt,
    'paidCents': value.paidCents,
  };
}

