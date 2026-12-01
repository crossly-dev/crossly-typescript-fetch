import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkCancelRequest {
  orderIds: Array<string>;
  /**
   * One platform cancel-reason code for the selection, passed through per order (the single cancel's rule).
   */
  reason?: string;
  /**
   * Allow refunding Crossly-marketplace buyers (their orders cannot cancel without it). Default true.
   */
  refund?: boolean;
  /**
   * false / absent: check only. true: cancel the eligible orders.
   */
  confirm?: boolean;
}

export function CreateOrderBulkCancelRequestFromJSON(json: any): CreateOrderBulkCancelRequest {
  return CreateOrderBulkCancelRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkCancelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'refund': !exists(json, 'refund') ? undefined : json['refund'],
    'confirm': !exists(json, 'confirm') ? undefined : json['confirm'],
  };
}

export function CreateOrderBulkCancelRequestToJSON(value?: CreateOrderBulkCancelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'reason': value.reason,
    'refund': value.refund,
    'confirm': value.confirm,
  };
}

