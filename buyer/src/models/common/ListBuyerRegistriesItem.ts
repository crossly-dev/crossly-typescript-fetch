import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerRegistriesItem {
  id: string;
  wishlistId: string;
  title: string;
  kind: string;
  eventDate?: string | null;
  token: string;
  hasShipAddress: boolean;
  itemCount: number;
}

export function ListBuyerRegistriesItemFromJSON(json: any): ListBuyerRegistriesItem {
  return ListBuyerRegistriesItemFromJSONTyped(json, false);
}

export function ListBuyerRegistriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'wishlistId': json['wishlistId'],
    'title': json['title'],
    'kind': json['kind'],
    'eventDate': !exists(json, 'eventDate') ? undefined : json['eventDate'],
    'token': json['token'],
    'hasShipAddress': json['hasShipAddress'],
    'itemCount': json['itemCount'],
  };
}

export function ListBuyerRegistriesItemToJSON(value?: ListBuyerRegistriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'wishlistId': value.wishlistId,
    'title': value.title,
    'kind': value.kind,
    'eventDate': value.eventDate,
    'token': value.token,
    'hasShipAddress': value.hasShipAddress,
    'itemCount': value.itemCount,
  };
}

