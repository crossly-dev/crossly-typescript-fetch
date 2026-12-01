import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderRefundsItemLineItems,
  ListOrderRefundsItemLineItemsFromJSON,
  ListOrderRefundsItemLineItemsFromJSONTyped,
  ListOrderRefundsItemLineItemsToJSON,
} from './ListOrderRefundsItemLineItems.ts';

export interface ListOrderRefundsItem {
  id: string;
  orderId: string;
  amount: number;
  full: boolean;
  reason?: string | null;
  lineItems?: Array<ListOrderRefundsItemLineItems> | null;
  status: string;
  platform: string;
  platformRefundId?: string | null;
  error?: string | null;
  source: string;
  createdAt: Date;
  completedAt?: Date | null;
}

export function ListOrderRefundsItemFromJSON(json: any): ListOrderRefundsItem {
  return ListOrderRefundsItemFromJSONTyped(json, false);
}

export function ListOrderRefundsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderRefundsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'orderId': json['orderId'],
    'amount': json['amount'],
    'full': json['full'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'lineItems': !exists(json, 'lineItems') ? undefined : (json['lineItems'] === null ? null : (json['lineItems'] as Array<any>).map(ListOrderRefundsItemLineItemsFromJSON)),
    'status': json['status'],
    'platform': json['platform'],
    'platformRefundId': !exists(json, 'platformRefundId') ? undefined : json['platformRefundId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'source': json['source'],
    'createdAt': (new Date(json['createdAt'])),
    'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
  };
}

export function ListOrderRefundsItemToJSON(value?: ListOrderRefundsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'orderId': value.orderId,
    'amount': value.amount,
    'full': value.full,
    'reason': value.reason,
    'lineItems': value.lineItems === undefined ? undefined : (value.lineItems === null ? null : (value.lineItems as Array<any>).map(ListOrderRefundsItemLineItemsToJSON)),
    'status': value.status,
    'platform': value.platform,
    'platformRefundId': value.platformRefundId,
    'error': value.error,
    'source': value.source,
    'createdAt': (value.createdAt.toISOString()),
    'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
  };
}

