import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketProEventsItem {
  createdAt: Date;
  userId: string;
  kind: string;
  quantity?: number | null;
  orderId: string;
  detail?: { [key: string]: any; } | null;
  priceCents?: number | null;
  tradeId?: string | null;
  seq: number;
}

export function ListVaultMarketProEventsItemFromJSON(json: any): ListVaultMarketProEventsItem {
  return ListVaultMarketProEventsItemFromJSONTyped(json, false);
}

export function ListVaultMarketProEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'kind': json['kind'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'orderId': json['orderId'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'tradeId': !exists(json, 'tradeId') ? undefined : json['tradeId'],
    'seq': json['seq'],
  };
}

export function ListVaultMarketProEventsItemToJSON(value?: ListVaultMarketProEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'kind': value.kind,
    'quantity': value.quantity,
    'orderId': value.orderId,
    'detail': value.detail,
    'priceCents': value.priceCents,
    'tradeId': value.tradeId,
    'seq': value.seq,
  };
}

