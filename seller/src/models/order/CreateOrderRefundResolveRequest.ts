import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRefundResolveRequest {
  outcome: CreateOrderRefundResolveRequestOutcomeEnum;
  /**
   * Dollars, when the marketplace refunded a different amount than requested.
   */
  amount?: number;
  platformRefundId?: string;
}

export enum CreateOrderRefundResolveRequestOutcomeEnum {
  Failed = 'failed',
  Succeeded = 'succeeded'
}

export function CreateOrderRefundResolveRequestFromJSON(json: any): CreateOrderRefundResolveRequest {
  return CreateOrderRefundResolveRequestFromJSONTyped(json, false);
}

export function CreateOrderRefundResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundResolveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'platformRefundId': !exists(json, 'platformRefundId') ? undefined : json['platformRefundId'],
  };
}

export function CreateOrderRefundResolveRequestToJSON(value?: CreateOrderRefundResolveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'amount': value.amount,
    'platformRefundId': value.platformRefundId,
  };
}

