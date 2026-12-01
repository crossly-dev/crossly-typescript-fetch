import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkCancelResponseIneligible {
  orderId: string;
  orderNumber?: string | null;
  platform?: string | null;
  reason: string;
}

export function CreateOrderBulkCancelResponseIneligibleFromJSON(json: any): CreateOrderBulkCancelResponseIneligible {
  return CreateOrderBulkCancelResponseIneligibleFromJSONTyped(json, false);
}

export function CreateOrderBulkCancelResponseIneligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseIneligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'orderNumber': !exists(json, 'orderNumber') ? undefined : json['orderNumber'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'reason': json['reason'],
  };
}

export function CreateOrderBulkCancelResponseIneligibleToJSON(value?: CreateOrderBulkCancelResponseIneligible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'orderNumber': value.orderNumber,
    'platform': value.platform,
    'reason': value.reason,
  };
}

