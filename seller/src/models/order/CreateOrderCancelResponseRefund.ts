import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderCancelResponseRefund {
  id?: string | null;
  amount: number;
  totalRefunded?: number | null;
  status?: string | null;
  rewardsReturned?: boolean | null;
}

export function CreateOrderCancelResponseRefundFromJSON(json: any): CreateOrderCancelResponseRefund {
  return CreateOrderCancelResponseRefundFromJSONTyped(json, false);
}

export function CreateOrderCancelResponseRefundFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelResponseRefund {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'amount': json['amount'],
    'totalRefunded': !exists(json, 'totalRefunded') ? undefined : json['totalRefunded'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'rewardsReturned': !exists(json, 'rewardsReturned') ? undefined : json['rewardsReturned'],
  };
}

export function CreateOrderCancelResponseRefundToJSON(value?: CreateOrderCancelResponseRefund | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amount': value.amount,
    'totalRefunded': value.totalRefunded,
    'status': value.status,
    'rewardsReturned': value.rewardsReturned,
  };
}

