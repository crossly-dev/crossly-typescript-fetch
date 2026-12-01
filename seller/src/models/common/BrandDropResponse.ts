import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandDropsItem,
  ListBrandDropsItemFromJSON,
  ListBrandDropsItemFromJSONTyped,
  ListBrandDropsItemToJSON,
} from '../brand/ListBrandDropsItem.ts';

export interface BrandDropResponse {
  data: ListBrandDropsItem;
}

export function BrandDropResponseFromJSON(json: any): BrandDropResponse {
  return BrandDropResponseFromJSONTyped(json, false);
}

export function BrandDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BrandDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBrandDropsItemFromJSON(json['data']),
  };
}

export function BrandDropResponseToJSON(value?: BrandDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBrandDropsItemToJSON(value.data),
  };
}

