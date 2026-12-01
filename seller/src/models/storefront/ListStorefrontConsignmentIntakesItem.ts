import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontConsignmentIntakesItem {
  id: string;
  status: ListStorefrontConsignmentIntakesItemStatusEnum;
  name: string;
  email?: string | null;
  phone?: string | null;
  description: string;
  photos: Array<string>;
  itemCount: number;
  consignorId?: string | null;
  itemIds: Array<string>;
  declineReason?: string | null;
  createdAt: string;
  decidedAt?: string | null;
}

export enum ListStorefrontConsignmentIntakesItemStatusEnum {
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined'
}

export function ListStorefrontConsignmentIntakesItemFromJSON(json: any): ListStorefrontConsignmentIntakesItem {
  return ListStorefrontConsignmentIntakesItemFromJSONTyped(json, false);
}

export function ListStorefrontConsignmentIntakesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontConsignmentIntakesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'description': json['description'],
    'photos': json['photos'],
    'itemCount': json['itemCount'],
    'consignorId': !exists(json, 'consignorId') ? undefined : json['consignorId'],
    'itemIds': json['itemIds'],
    'declineReason': !exists(json, 'declineReason') ? undefined : json['declineReason'],
    'createdAt': json['createdAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function ListStorefrontConsignmentIntakesItemToJSON(value?: ListStorefrontConsignmentIntakesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'name': value.name,
    'email': value.email,
    'phone': value.phone,
    'description': value.description,
    'photos': value.photos,
    'itemCount': value.itemCount,
    'consignorId': value.consignorId,
    'itemIds': value.itemIds,
    'declineReason': value.declineReason,
    'createdAt': value.createdAt,
    'decidedAt': value.decidedAt,
  };
}

