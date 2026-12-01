import { exists, mapValues } from '../../runtime.ts';
export interface ListProductSetMembersItem {
  id: string;
  title?: string | null;
  sku?: string | null;
  brand?: string | null;
  price?: string | null;
  status: string;
  quantityAvailable?: number | null;
  image?: string | null;
  createdAt: Date;
}

export function ListProductSetMembersItemFromJSON(json: any): ListProductSetMembersItem {
  return ListProductSetMembersItemFromJSONTyped(json, false);
}

export function ListProductSetMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'status': json['status'],
    'quantityAvailable': !exists(json, 'quantityAvailable') ? undefined : json['quantityAvailable'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListProductSetMembersItemToJSON(value?: ListProductSetMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'sku': value.sku,
    'brand': value.brand,
    'price': value.price,
    'status': value.status,
    'quantityAvailable': value.quantityAvailable,
    'image': value.image,
    'createdAt': (value.createdAt.toISOString()),
  };
}

