import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRefundRequest {
  amount?: number;
  reason?: string;
}

export function CreateOrderRefundRequestFromJSON(json: any): CreateOrderRefundRequest {
  return CreateOrderRefundRequestFromJSONTyped(json, false);
}

export function CreateOrderRefundRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateOrderRefundRequestToJSON(value?: CreateOrderRefundRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amount': value.amount,
    'reason': value.reason,
  };
}

