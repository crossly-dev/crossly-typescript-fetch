import { exists, mapValues } from '../../runtime.ts';
export interface ListOrderRefundsItemLineItems {
  /**
   * This order's id. An order is one line, so a line item names how many of its units.
   */
  orderId?: string | null;
  quantity: number;
  /**
   * Dollars for this line; defaults to the unit price × quantity.
   */
  amount?: number | null;
}

export function ListOrderRefundsItemLineItemsFromJSON(json: any): ListOrderRefundsItemLineItems {
  return ListOrderRefundsItemLineItemsFromJSONTyped(json, false);
}

export function ListOrderRefundsItemLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderRefundsItemLineItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'quantity': json['quantity'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
  };
}

export function ListOrderRefundsItemLineItemsToJSON(value?: ListOrderRefundsItemLineItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'quantity': value.quantity,
    'amount': value.amount,
  };
}

