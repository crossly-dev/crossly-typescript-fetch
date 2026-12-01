import { exists, mapValues } from '../../runtime.ts';
export interface ListLiveShipmentsItemOrders {
  orderId: string;
  purchaseId: string;
  title?: string | null;
  shippingCents: number;
  orderStatus?: string | null;
}

export function ListLiveShipmentsItemOrdersFromJSON(json: any): ListLiveShipmentsItemOrders {
  return ListLiveShipmentsItemOrdersFromJSONTyped(json, false);
}

export function ListLiveShipmentsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveShipmentsItemOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'purchaseId': json['purchaseId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'shippingCents': json['shippingCents'],
    'orderStatus': !exists(json, 'orderStatus') ? undefined : json['orderStatus'],
  };
}

export function ListLiveShipmentsItemOrdersToJSON(value?: ListLiveShipmentsItemOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'purchaseId': value.purchaseId,
    'title': value.title,
    'shippingCents': value.shippingCents,
    'orderStatus': value.orderStatus,
  };
}

