import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontsItem,
  ListStorefrontsItemFromJSON,
  ListStorefrontsItemFromJSONTyped,
  ListStorefrontsItemToJSON,
} from '../storefront/ListStorefrontsItem.ts';

export interface StorefrontResponse {
  data: ListStorefrontsItem;
}

export function StorefrontResponseFromJSON(json: any): StorefrontResponse {
  return StorefrontResponseFromJSONTyped(json, false);
}

export function StorefrontResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontsItemFromJSON(json['data']),
  };
}

export function StorefrontResponseToJSON(value?: StorefrontResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontsItemToJSON(value.data),
  };
}

