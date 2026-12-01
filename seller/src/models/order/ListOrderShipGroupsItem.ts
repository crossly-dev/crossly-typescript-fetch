import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderShipGroupsItemOrders,
  ListOrderShipGroupsItemOrdersFromJSON,
  ListOrderShipGroupsItemOrdersFromJSONTyped,
  ListOrderShipGroupsItemOrdersToJSON,
} from './ListOrderShipGroupsItemOrders.ts';

export interface ListOrderShipGroupsItem {
  /**
   * `a-<hash>` (same address) or `b-<hash>` (same buyer on one marketplace, no address yet).
   */
  key: string;
  matchedBy: ListOrderShipGroupsItemMatchedByEnum;
  /**
   * The order the combined label is bought on: get its rates, then buy the group label. Null when none can.
   */
  leadOrderId?: string | null;
  /**
   * Distinct parcels the group saves (members' marketplace orders, minus the one that ships).
   */
  parcelsSaved: number;
  /**
   * The members' recipient names do not all match: check before packing them together.
   */
  namesDiffer: boolean;
  /**
   * Where it ships ("Portland, OR 97201"): never the street.
   */
  destination?: string | null;
  orders: Array<ListOrderShipGroupsItemOrders>;
}

export enum ListOrderShipGroupsItemMatchedByEnum {
  Address = 'address',
  Buyer = 'buyer'
}

export function ListOrderShipGroupsItemFromJSON(json: any): ListOrderShipGroupsItem {
  return ListOrderShipGroupsItemFromJSONTyped(json, false);
}

export function ListOrderShipGroupsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderShipGroupsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'matchedBy': json['matchedBy'],
    'leadOrderId': !exists(json, 'leadOrderId') ? undefined : json['leadOrderId'],
    'parcelsSaved': json['parcelsSaved'],
    'namesDiffer': json['namesDiffer'],
    'destination': !exists(json, 'destination') ? undefined : json['destination'],
    'orders': ((json['orders'] as Array<any>).map(ListOrderShipGroupsItemOrdersFromJSON)),
  };
}

export function ListOrderShipGroupsItemToJSON(value?: ListOrderShipGroupsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'matchedBy': value.matchedBy,
    'leadOrderId': value.leadOrderId,
    'parcelsSaved': value.parcelsSaved,
    'namesDiffer': value.namesDiffer,
    'destination': value.destination,
    'orders': ((value.orders as Array<any>).map(ListOrderShipGroupsItemOrdersToJSON)),
  };
}

