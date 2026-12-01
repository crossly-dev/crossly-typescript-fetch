import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodeRedemptionsItem {
  id: string;
  code: string;
  orderId?: string | null;
  buyer: string;
  country?: string | null;
  region?: string | null;
  channel: string;
  subtotalCents: number;
  discountCents: number;
  refunded: boolean;
  createdAt: string;
}

export function ListDiscountCodeRedemptionsItemFromJSON(json: any): ListDiscountCodeRedemptionsItem {
  return ListDiscountCodeRedemptionsItemFromJSONTyped(json, false);
}

export function ListDiscountCodeRedemptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodeRedemptionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'buyer': json['buyer'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'channel': json['channel'],
    'subtotalCents': json['subtotalCents'],
    'discountCents': json['discountCents'],
    'refunded': json['refunded'],
    'createdAt': json['createdAt'],
  };
}

export function ListDiscountCodeRedemptionsItemToJSON(value?: ListDiscountCodeRedemptionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'orderId': value.orderId,
    'buyer': value.buyer,
    'country': value.country,
    'region': value.region,
    'channel': value.channel,
    'subtotalCents': value.subtotalCents,
    'discountCents': value.discountCents,
    'refunded': value.refunded,
    'createdAt': value.createdAt,
  };
}

