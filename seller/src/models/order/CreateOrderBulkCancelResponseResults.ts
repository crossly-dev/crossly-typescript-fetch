import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkCancelResponseResults {
  orderId: string;
  ok: boolean;
  /**
   * The marketplace outcome ('sent', 'failed', 'recorded_only', ...) when Crossly cancelled it.
   */
  platformCancel?: string | null;
  /**
   * Major units refunded to a Crossly-marketplace buyer.
   */
  refundAmount?: number | null;
  error?: string | null;
  code?: string | null;
}

export function CreateOrderBulkCancelResponseResultsFromJSON(json: any): CreateOrderBulkCancelResponseResults {
  return CreateOrderBulkCancelResponseResultsFromJSONTyped(json, false);
}

export function CreateOrderBulkCancelResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'ok': json['ok'],
    'platformCancel': !exists(json, 'platformCancel') ? undefined : json['platformCancel'],
    'refundAmount': !exists(json, 'refundAmount') ? undefined : json['refundAmount'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateOrderBulkCancelResponseResultsToJSON(value?: CreateOrderBulkCancelResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'ok': value.ok,
    'platformCancel': value.platformCancel,
    'refundAmount': value.refundAmount,
    'error': value.error,
    'code': value.code,
  };
}

