import { exists, mapValues } from '../../runtime.ts';
export interface ListOrderPickupReadyItemOrders {
  orderId: string;
  trackingNumber?: string | null;
}

export function ListOrderPickupReadyItemOrdersFromJSON(json: any): ListOrderPickupReadyItemOrders {
  return ListOrderPickupReadyItemOrdersFromJSONTyped(json, false);
}

export function ListOrderPickupReadyItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupReadyItemOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
  };
}

export function ListOrderPickupReadyItemOrdersToJSON(value?: ListOrderPickupReadyItemOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'trackingNumber': value.trackingNumber,
  };
}

