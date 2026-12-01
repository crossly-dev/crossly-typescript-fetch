import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRefundByIdRequestLineItems {
  quantity: number;
  orderId?: string;
  amount?: number;
}

export function CreateOrderRefundByIdRequestLineItemsFromJSON(json: any): CreateOrderRefundByIdRequestLineItems {
  return CreateOrderRefundByIdRequestLineItemsFromJSONTyped(json, false);
}

export function CreateOrderRefundByIdRequestLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundByIdRequestLineItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quantity': json['quantity'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
  };
}

export function CreateOrderRefundByIdRequestLineItemsToJSON(value?: CreateOrderRefundByIdRequestLineItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quantity': value.quantity,
    'orderId': value.orderId,
    'amount': value.amount,
  };
}

