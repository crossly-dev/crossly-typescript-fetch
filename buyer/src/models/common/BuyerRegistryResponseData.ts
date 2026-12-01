import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerRegistryResponseDataItems,
  BuyerRegistryResponseDataItemsFromJSON,
  BuyerRegistryResponseDataItemsFromJSONTyped,
  BuyerRegistryResponseDataItemsToJSON,
} from './BuyerRegistryResponseDataItems.ts';

export interface BuyerRegistryResponseData {
  items: Array<BuyerRegistryResponseDataItems>;
  wishlistId?: string | null;
  shipAddressId?: string | null;
  id: string;
  title: string;
  kind: string;
  eventDate?: string | null;
  message?: string | null;
  registrantName: string;
  token: string;
  mine: boolean;
  canShip: boolean;
}

export function BuyerRegistryResponseDataFromJSON(json: any): BuyerRegistryResponseData {
  return BuyerRegistryResponseDataFromJSONTyped(json, false);
}

export function BuyerRegistryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRegistryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(BuyerRegistryResponseDataItemsFromJSON)),
    'wishlistId': !exists(json, 'wishlistId') ? undefined : json['wishlistId'],
    'shipAddressId': !exists(json, 'shipAddressId') ? undefined : json['shipAddressId'],
    'id': json['id'],
    'title': json['title'],
    'kind': json['kind'],
    'eventDate': !exists(json, 'eventDate') ? undefined : json['eventDate'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'registrantName': json['registrantName'],
    'token': json['token'],
    'mine': json['mine'],
    'canShip': json['canShip'],
  };
}

export function BuyerRegistryResponseDataToJSON(value?: BuyerRegistryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(BuyerRegistryResponseDataItemsToJSON)),
    'wishlistId': value.wishlistId,
    'shipAddressId': value.shipAddressId,
    'id': value.id,
    'title': value.title,
    'kind': value.kind,
    'eventDate': value.eventDate,
    'message': value.message,
    'registrantName': value.registrantName,
    'token': value.token,
    'mine': value.mine,
    'canShip': value.canShip,
  };
}

