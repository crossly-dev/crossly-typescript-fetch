import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderRefundByIdRequestLineItems,
  CreateOrderRefundByIdRequestLineItemsFromJSON,
  CreateOrderRefundByIdRequestLineItemsFromJSONTyped,
  CreateOrderRefundByIdRequestLineItemsToJSON,
} from './CreateOrderRefundByIdRequestLineItems.ts';

export interface CreateOrderRefundByIdRequest {
  /**
   * Free text, or — on a platform that declares refund reasons (GET /v1/orders/:id/refund-options) — one of its keys.
   */
  reason: string;
  /**
   * Dollars (12.5 = $12.50). Omit for everything left, or the line items' value.
   */
  amount?: number;
  /**
   * A note sent with the refund, on platforms whose refund takes one.
   */
  comment?: string;
  lineItems?: Array<CreateOrderRefundByIdRequestLineItems>;
}

export function CreateOrderRefundByIdRequestFromJSON(json: any): CreateOrderRefundByIdRequest {
  return CreateOrderRefundByIdRequestFromJSONTyped(json, false);
}

export function CreateOrderRefundByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundByIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'comment': !exists(json, 'comment') ? undefined : json['comment'],
    'lineItems': !exists(json, 'lineItems') ? undefined : ((json['lineItems'] as Array<any>).map(CreateOrderRefundByIdRequestLineItemsFromJSON)),
  };
}

export function CreateOrderRefundByIdRequestToJSON(value?: CreateOrderRefundByIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'amount': value.amount,
    'comment': value.comment,
    'lineItems': value.lineItems === undefined ? undefined : ((value.lineItems as Array<any>).map(CreateOrderRefundByIdRequestLineItemsToJSON)),
  };
}

