import { exists, mapValues } from '../../runtime.ts';
export interface CreateCompWatchlistRequest {
  name: string;
  brand?: any | null;
  categoryMain?: any | null;
  platform?: any | null;
  condition?: any | null;
  minPrice?: number | null;
  maxPrice?: number | null;
}

export function CreateCompWatchlistRequestFromJSON(json: any): CreateCompWatchlistRequest {
  return CreateCompWatchlistRequestFromJSONTyped(json, false);
}

export function CreateCompWatchlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCompWatchlistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'categoryMain': !exists(json, 'categoryMain') ? undefined : json['categoryMain'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
  };
}

export function CreateCompWatchlistRequestToJSON(value?: CreateCompWatchlistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'brand': value.brand,
    'categoryMain': value.categoryMain,
    'platform': value.platform,
    'condition': value.condition,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
  };
}

