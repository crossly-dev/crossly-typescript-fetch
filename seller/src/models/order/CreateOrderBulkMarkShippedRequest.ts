import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMarkShippedRequest {
  orderIds: Array<string>;
  trackingNumber?: string;
  carrier?: string;
}

export function CreateOrderBulkMarkShippedRequestFromJSON(json: any): CreateOrderBulkMarkShippedRequest {
  return CreateOrderBulkMarkShippedRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkMarkShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkShippedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
  };
}

export function CreateOrderBulkMarkShippedRequestToJSON(value?: CreateOrderBulkMarkShippedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
  };
}

