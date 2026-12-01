import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMarkDisputedRequest {
  orderIds: Array<string>;
  reason: string;
}

export function CreateOrderBulkMarkDisputedRequestFromJSON(json: any): CreateOrderBulkMarkDisputedRequest {
  return CreateOrderBulkMarkDisputedRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkMarkDisputedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkDisputedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'reason': json['reason'],
  };
}

export function CreateOrderBulkMarkDisputedRequestToJSON(value?: CreateOrderBulkMarkDisputedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'reason': value.reason,
  };
}

