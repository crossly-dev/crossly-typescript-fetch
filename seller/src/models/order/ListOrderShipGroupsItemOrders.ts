import { exists, mapValues } from '../../runtime.ts';
export interface ListOrderShipGroupsItemOrders {
  id: string;
  platform: string;
  platformOrderId?: string | null;
  orderNumber?: string | null;
  buyerUsername?: string | null;
  itemTitle?: string | null;
  quantity: number;
  /**
   * What the buyer paid for shipping on this order (dollars), when the sale row knows.
   */
  shippingCharged?: number | null;
  createdAt: string;
}

export function ListOrderShipGroupsItemOrdersFromJSON(json: any): ListOrderShipGroupsItemOrders {
  return ListOrderShipGroupsItemOrdersFromJSONTyped(json, false);
}

export function ListOrderShipGroupsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderShipGroupsItemOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'orderNumber': !exists(json, 'orderNumber') ? undefined : json['orderNumber'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'quantity': json['quantity'],
    'shippingCharged': !exists(json, 'shippingCharged') ? undefined : json['shippingCharged'],
    'createdAt': json['createdAt'],
  };
}

export function ListOrderShipGroupsItemOrdersToJSON(value?: ListOrderShipGroupsItemOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'orderNumber': value.orderNumber,
    'buyerUsername': value.buyerUsername,
    'itemTitle': value.itemTitle,
    'quantity': value.quantity,
    'shippingCharged': value.shippingCharged,
    'createdAt': value.createdAt,
  };
}

