import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingLinkRequestSnapshot {
  title: string;
  price: number;
  quantity: number;
  status: CreateListingLinkRequestSnapshotStatusEnum;
  currency?: string;
  url?: string;
  images?: Array<string>;
  description?: string;
  sku?: string;
  identifiers?: { [key: string]: any; };
  condition?: string;
  brand?: string;
  categoryId?: string;
}

export enum CreateListingLinkRequestSnapshotStatusEnum {
  Active = 'active',
  Sold = 'sold',
  Ended = 'ended'
}

export function CreateListingLinkRequestSnapshotFromJSON(json: any): CreateListingLinkRequestSnapshot {
  return CreateListingLinkRequestSnapshotFromJSONTyped(json, false);
}

export function CreateListingLinkRequestSnapshotFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkRequestSnapshot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'price': json['price'],
    'quantity': json['quantity'],
    'status': json['status'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'identifiers': !exists(json, 'identifiers') ? undefined : json['identifiers'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
  };
}

export function CreateListingLinkRequestSnapshotToJSON(value?: CreateListingLinkRequestSnapshot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'price': value.price,
    'quantity': value.quantity,
    'status': value.status,
    'currency': value.currency,
    'url': value.url,
    'images': value.images,
    'description': value.description,
    'sku': value.sku,
    'identifiers': value.identifiers,
    'condition': value.condition,
    'brand': value.brand,
    'categoryId': value.categoryId,
  };
}

