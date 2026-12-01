import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSiteResolveResponseDataItems,
  CreateStorefrontSiteResolveResponseDataItemsFromJSON,
  CreateStorefrontSiteResolveResponseDataItemsFromJSONTyped,
  CreateStorefrontSiteResolveResponseDataItemsToJSON,
} from './CreateStorefrontSiteResolveResponseDataItems.ts';

export interface CreateStorefrontSiteResolveResponseData {
  items: Array<CreateStorefrontSiteResolveResponseDataItems>;
  total: number;
}

export function CreateStorefrontSiteResolveResponseDataFromJSON(json: any): CreateStorefrontSiteResolveResponseData {
  return CreateStorefrontSiteResolveResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontSiteResolveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteResolveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateStorefrontSiteResolveResponseDataItemsFromJSON)),
    'total': json['total'],
  };
}

export function CreateStorefrontSiteResolveResponseDataToJSON(value?: CreateStorefrontSiteResolveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateStorefrontSiteResolveResponseDataItemsToJSON)),
    'total': value.total,
  };
}

