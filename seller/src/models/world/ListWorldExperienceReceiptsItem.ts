import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceReceiptsItemDrop,
  ListWorldExperienceReceiptsItemDropFromJSON,
  ListWorldExperienceReceiptsItemDropFromJSONTyped,
  ListWorldExperienceReceiptsItemDropToJSON,
} from './ListWorldExperienceReceiptsItemDrop.ts';

export interface ListWorldExperienceReceiptsItem {
  receiptId: string;
  orderId: string;
  sub: string;
  productId: string;
  productKind: string;
  priceCents: number;
  taxCents: number;
  refundedCents: number;
  chargebackCents: number;
  netCents: number;
  state: string;
  attempts: number;
  grantedAt?: string | null;
  drop?: ListWorldExperienceReceiptsItemDrop | null;
  createdAt: string;
}

export function ListWorldExperienceReceiptsItemFromJSON(json: any): ListWorldExperienceReceiptsItem {
  return ListWorldExperienceReceiptsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceReceiptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceReceiptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptId': json['receiptId'],
    'orderId': json['orderId'],
    'sub': json['sub'],
    'productId': json['productId'],
    'productKind': json['productKind'],
    'priceCents': json['priceCents'],
    'taxCents': json['taxCents'],
    'refundedCents': json['refundedCents'],
    'chargebackCents': json['chargebackCents'],
    'netCents': json['netCents'],
    'state': json['state'],
    'attempts': json['attempts'],
    'grantedAt': !exists(json, 'grantedAt') ? undefined : json['grantedAt'],
    'drop': !exists(json, 'drop') ? undefined : ListWorldExperienceReceiptsItemDropFromJSON(json['drop']),
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperienceReceiptsItemToJSON(value?: ListWorldExperienceReceiptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptId': value.receiptId,
    'orderId': value.orderId,
    'sub': value.sub,
    'productId': value.productId,
    'productKind': value.productKind,
    'priceCents': value.priceCents,
    'taxCents': value.taxCents,
    'refundedCents': value.refundedCents,
    'chargebackCents': value.chargebackCents,
    'netCents': value.netCents,
    'state': value.state,
    'attempts': value.attempts,
    'grantedAt': value.grantedAt,
    'drop': ListWorldExperienceReceiptsItemDropToJSON(value.drop),
    'createdAt': value.createdAt,
  };
}

