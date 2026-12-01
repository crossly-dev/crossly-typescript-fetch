import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemRestockListings {
  platformListingId: string;
  title: string;
  quantity: number;
  active: boolean;
}

export function ListBrandingDropsItemRestockListingsFromJSON(json: any): ListBrandingDropsItemRestockListings {
  return ListBrandingDropsItemRestockListingsFromJSONTyped(json, false);
}

export function ListBrandingDropsItemRestockListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemRestockListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': json['title'],
    'quantity': json['quantity'],
    'active': json['active'],
  };
}

export function ListBrandingDropsItemRestockListingsToJSON(value?: ListBrandingDropsItemRestockListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'title': value.title,
    'quantity': value.quantity,
    'active': value.active,
  };
}

