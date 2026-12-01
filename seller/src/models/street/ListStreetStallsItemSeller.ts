import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug2,
  NameSlug2FromJSON,
  NameSlug2FromJSONTyped,
  NameSlug2ToJSON,
} from '../common/NameSlug2.ts';

export interface ListStreetStallsItemSeller {
  name: string;
  shop?: NameSlug2 | null;
  level: number;
}

export function ListStreetStallsItemSellerFromJSON(json: any): ListStreetStallsItemSeller {
  return ListStreetStallsItemSellerFromJSONTyped(json, false);
}

export function ListStreetStallsItemSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetStallsItemSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'shop': !exists(json, 'shop') ? undefined : NameSlug2FromJSON(json['shop']),
    'level': json['level'],
  };
}

export function ListStreetStallsItemSellerToJSON(value?: ListStreetStallsItemSeller | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'shop': NameSlug2ToJSON(value.shop),
    'level': value.level,
  };
}

