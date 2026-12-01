import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerLiveShipmentsItemOrders {
  orderId: string;
  purchaseId: string;
  title?: string | null;
  shippingCents: number;
  orderStatus?: string | null;
}

export function ListBuyerLiveShipmentsItemOrdersFromJSON(json: any): ListBuyerLiveShipmentsItemOrders {
  return ListBuyerLiveShipmentsItemOrdersFromJSONTyped(json, false);
}

export function ListBuyerLiveShipmentsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveShipmentsItemOrders {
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

export function ListBuyerLiveShipmentsItemOrdersToJSON(value?: ListBuyerLiveShipmentsItemOrders | null): any {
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

