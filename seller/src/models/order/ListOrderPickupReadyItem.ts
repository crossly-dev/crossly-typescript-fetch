import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderPickupReadyItemOrders,
  ListOrderPickupReadyItemOrdersFromJSON,
  ListOrderPickupReadyItemOrdersFromJSONTyped,
  ListOrderPickupReadyItemOrdersToJSON,
} from './ListOrderPickupReadyItemOrders.ts';

export interface ListOrderPickupReadyItem {
  carrier: string;
  orders: Array<ListOrderPickupReadyItemOrders>;
}

export function ListOrderPickupReadyItemFromJSON(json: any): ListOrderPickupReadyItem {
  return ListOrderPickupReadyItemFromJSONTyped(json, false);
}

export function ListOrderPickupReadyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupReadyItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'carrier': json['carrier'],
    'orders': ((json['orders'] as Array<any>).map(ListOrderPickupReadyItemOrdersFromJSON)),
  };
}

export function ListOrderPickupReadyItemToJSON(value?: ListOrderPickupReadyItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'carrier': value.carrier,
    'orders': ((value.orders as Array<any>).map(ListOrderPickupReadyItemOrdersToJSON)),
  };
}

