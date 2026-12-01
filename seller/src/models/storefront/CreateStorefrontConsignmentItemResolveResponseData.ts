import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentItemResolveResponseData {
  inventoryItemId: string;
  resolution: CreateStorefrontConsignmentItemResolveResponseDataResolutionEnum;
  dueAt?: string | null;
  buyoutShareCents?: number | null;
}

export enum CreateStorefrontConsignmentItemResolveResponseDataResolutionEnum {
  Returned = 'returned',
  Extended = 'extended',
  BoughtOut = 'bought_out',
  Donated = 'donated',
  Reduced = 'reduced'
}

export function CreateStorefrontConsignmentItemResolveResponseDataFromJSON(json: any): CreateStorefrontConsignmentItemResolveResponseData {
  return CreateStorefrontConsignmentItemResolveResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentItemResolveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentItemResolveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'resolution': json['resolution'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'buyoutShareCents': !exists(json, 'buyoutShareCents') ? undefined : json['buyoutShareCents'],
  };
}

export function CreateStorefrontConsignmentItemResolveResponseDataToJSON(value?: CreateStorefrontConsignmentItemResolveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'resolution': value.resolution,
    'dueAt': value.dueAt,
    'buyoutShareCents': value.buyoutShareCents,
  };
}

