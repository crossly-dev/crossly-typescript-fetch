import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRefundResponse {
  refundId: string;
  amount: number;
  id: string;
  totalRefunded: number;
  remaining?: number | null;
  replayed: boolean;
}

export function CreateOrderRefundResponseFromJSON(json: any): CreateOrderRefundResponse {
  return CreateOrderRefundResponseFromJSONTyped(json, false);
}

export function CreateOrderRefundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundId': json['refundId'],
    'amount': json['amount'],
    'id': json['id'],
    'totalRefunded': json['totalRefunded'],
    'remaining': !exists(json, 'remaining') ? undefined : json['remaining'],
    'replayed': json['replayed'],
  };
}

export function CreateOrderRefundResponseToJSON(value?: CreateOrderRefundResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundId': value.refundId,
    'amount': value.amount,
    'id': value.id,
    'totalRefunded': value.totalRefunded,
    'remaining': value.remaining,
    'replayed': value.replayed,
  };
}

