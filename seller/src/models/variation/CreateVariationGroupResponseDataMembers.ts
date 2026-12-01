import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupResponseDataMembers {
  listingId: string;
  axisValue?: string | null;
  /**
   * The member's value on every axis of a multi-axis group; null on a single-axis member.
   */
  options?: { [key: string]: any; } | null;
  sortKey: number;
  title?: string | null;
  price?: string | null;
  images?: Array<string> | null;
  status: string;
  sku?: string | null;
  quantityAvailable: number;
}

export function CreateVariationGroupResponseDataMembersFromJSON(json: any): CreateVariationGroupResponseDataMembers {
  return CreateVariationGroupResponseDataMembersFromJSONTyped(json, false);
}

export function CreateVariationGroupResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'axisValue': !exists(json, 'axisValue') ? undefined : json['axisValue'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'sortKey': json['sortKey'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'status': json['status'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantityAvailable': json['quantityAvailable'],
  };
}

export function CreateVariationGroupResponseDataMembersToJSON(value?: CreateVariationGroupResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'axisValue': value.axisValue,
    'options': value.options,
    'sortKey': value.sortKey,
    'title': value.title,
    'price': value.price,
    'images': value.images,
    'status': value.status,
    'sku': value.sku,
    'quantityAvailable': value.quantityAvailable,
  };
}

