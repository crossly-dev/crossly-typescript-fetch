import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingMarketplaceFitRequest {
  listingIds?: Array<string>;
  categoryId?: string;
  brand?: string;
  price?: number;
  platforms?: Array<string>;
}

export function CreateListingMarketplaceFitRequestFromJSON(json: any): CreateListingMarketplaceFitRequest {
  return CreateListingMarketplaceFitRequestFromJSONTyped(json, false);
}

export function CreateListingMarketplaceFitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
  };
}

export function CreateListingMarketplaceFitRequestToJSON(value?: CreateListingMarketplaceFitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'categoryId': value.categoryId,
    'brand': value.brand,
    'price': value.price,
    'platforms': value.platforms,
  };
}

