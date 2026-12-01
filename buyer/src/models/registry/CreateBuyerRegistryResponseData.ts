import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRegistryResponseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  ownerUserId: string;
  kind: string;
  token: string;
  message?: string | null;
  wishlistId: string;
  eventDate?: string | null;
  shipAddressId?: string | null;
}

export function CreateBuyerRegistryResponseDataFromJSON(json: any): CreateBuyerRegistryResponseData {
  return CreateBuyerRegistryResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerRegistryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'ownerUserId': json['ownerUserId'],
    'kind': json['kind'],
    'token': json['token'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'wishlistId': json['wishlistId'],
    'eventDate': !exists(json, 'eventDate') ? undefined : json['eventDate'],
    'shipAddressId': !exists(json, 'shipAddressId') ? undefined : json['shipAddressId'],
  };
}

export function CreateBuyerRegistryResponseDataToJSON(value?: CreateBuyerRegistryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'ownerUserId': value.ownerUserId,
    'kind': value.kind,
    'token': value.token,
    'message': value.message,
    'wishlistId': value.wishlistId,
    'eventDate': value.eventDate,
    'shipAddressId': value.shipAddressId,
  };
}

