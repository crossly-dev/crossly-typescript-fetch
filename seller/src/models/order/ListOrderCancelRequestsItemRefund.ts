import { exists, mapValues } from '../../runtime.ts';
/**
 * What the buyer gets back on an approve (the reported amount, else the order's sale price); null when unknown.
 */
export interface ListOrderCancelRequestsItemRefund {
  amount: number;
  currency?: string | null;
}

export function ListOrderCancelRequestsItemRefundFromJSON(json: any): ListOrderCancelRequestsItemRefund {
  return ListOrderCancelRequestsItemRefundFromJSONTyped(json, false);
}

export function ListOrderCancelRequestsItemRefundFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderCancelRequestsItemRefund {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amount': json['amount'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function ListOrderCancelRequestsItemRefundToJSON(value?: ListOrderCancelRequestsItemRefund | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amount': value.amount,
    'currency': value.currency,
  };
}

