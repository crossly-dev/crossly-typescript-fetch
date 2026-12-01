import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLiveShipmentsItemOrders,
  ListBuyerLiveShipmentsItemOrdersFromJSON,
  ListBuyerLiveShipmentsItemOrdersFromJSONTyped,
  ListBuyerLiveShipmentsItemOrdersToJSON,
} from './ListBuyerLiveShipmentsItemOrders.ts';

export interface ListBuyerLiveShipmentsItem {
  id: string;
  streamId: string;
  streamTitle: string;
  status: string;
  buyerName?: string | null;
  trackingNumber?: string | null;
  carrier?: string | null;
  labelUrl?: string | null;
  refundedPostageCents: number;
  orders: Array<ListBuyerLiveShipmentsItemOrders>;
}

export function ListBuyerLiveShipmentsItemFromJSON(json: any): ListBuyerLiveShipmentsItem {
  return ListBuyerLiveShipmentsItemFromJSONTyped(json, false);
}

export function ListBuyerLiveShipmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveShipmentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'streamId': json['streamId'],
    'streamTitle': json['streamTitle'],
    'status': json['status'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'refundedPostageCents': json['refundedPostageCents'],
    'orders': ((json['orders'] as Array<any>).map(ListBuyerLiveShipmentsItemOrdersFromJSON)),
  };
}

export function ListBuyerLiveShipmentsItemToJSON(value?: ListBuyerLiveShipmentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'streamId': value.streamId,
    'streamTitle': value.streamTitle,
    'status': value.status,
    'buyerName': value.buyerName,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'labelUrl': value.labelUrl,
    'refundedPostageCents': value.refundedPostageCents,
    'orders': ((value.orders as Array<any>).map(ListBuyerLiveShipmentsItemOrdersToJSON)),
  };
}

