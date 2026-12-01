import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingAvailabilityResponse {
  slug: string;
  available: boolean;
  quantityAvailable: number;
  priceCents: number;
  currency: string;
  status: string;
}

export function GetBuyerCatalogListingAvailabilityResponseFromJSON(json: any): GetBuyerCatalogListingAvailabilityResponse {
  return GetBuyerCatalogListingAvailabilityResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingAvailabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingAvailabilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'available': json['available'],
    'quantityAvailable': json['quantityAvailable'],
    'priceCents': json['priceCents'],
    'currency': json['currency'],
    'status': json['status'],
  };
}

export function GetBuyerCatalogListingAvailabilityResponseToJSON(value?: GetBuyerCatalogListingAvailabilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'available': value.available,
    'quantityAvailable': value.quantityAvailable,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'status': value.status,
  };
}

