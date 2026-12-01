import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontConsignmentConsignorResponseDataItems {
  itemId: string;
  title: string;
  image?: string | null;
  state: GetStorefrontConsignmentConsignorResponseDataItemsStateEnum;
  splitBps: number;
  minPriceCents?: number | null;
  dueAt?: string | null;
  resolvedAt?: string | null;
  resolution?: GetStorefrontConsignmentConsignorResponseDataItemsResolutionEnum;
  soldAt?: string | null;
  saleCents?: number | null;
  shareCents?: number | null;
}

export enum GetStorefrontConsignmentConsignorResponseDataItemsStateEnum {
  Active = 'active',
  Sold = 'sold',
  Ended = 'ended'
}/**
*/
export enum GetStorefrontConsignmentConsignorResponseDataItemsResolutionEnum {
  Returned = 'returned',
  Extended = 'extended',
  BoughtOut = 'bought_out',
  Donated = 'donated',
  Reduced = 'reduced'
}

export function GetStorefrontConsignmentConsignorResponseDataItemsFromJSON(json: any): GetStorefrontConsignmentConsignorResponseDataItems {
  return GetStorefrontConsignmentConsignorResponseDataItemsFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'title': json['title'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'state': json['state'],
    'splitBps': json['splitBps'],
    'minPriceCents': !exists(json, 'minPriceCents') ? undefined : json['minPriceCents'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'resolvedAt': !exists(json, 'resolvedAt') ? undefined : json['resolvedAt'],
    'resolution': !exists(json, 'resolution') ? undefined : json['resolution'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'saleCents': !exists(json, 'saleCents') ? undefined : json['saleCents'],
    'shareCents': !exists(json, 'shareCents') ? undefined : json['shareCents'],
  };
}

export function GetStorefrontConsignmentConsignorResponseDataItemsToJSON(value?: GetStorefrontConsignmentConsignorResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'title': value.title,
    'image': value.image,
    'state': value.state,
    'splitBps': value.splitBps,
    'minPriceCents': value.minPriceCents,
    'dueAt': value.dueAt,
    'resolvedAt': value.resolvedAt,
    'resolution': value.resolution,
    'soldAt': value.soldAt,
    'saleCents': value.saleCents,
    'shareCents': value.shareCents,
  };
}

