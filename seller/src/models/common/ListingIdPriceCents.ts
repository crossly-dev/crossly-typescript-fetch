import { exists, mapValues } from '../../runtime.ts';
export interface ListingIdPriceCents {
  listingId: string;
  priceCents: number;
}

export function ListingIdPriceCentsFromJSON(json: any): ListingIdPriceCents {
  return ListingIdPriceCentsFromJSONTyped(json, false);
}

export function ListingIdPriceCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingIdPriceCents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'priceCents': json['priceCents'],
  };
}

export function ListingIdPriceCentsToJSON(value?: ListingIdPriceCents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'priceCents': value.priceCents,
  };
}

