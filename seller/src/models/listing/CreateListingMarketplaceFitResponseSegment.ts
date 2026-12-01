import { exists, mapValues } from '../../runtime.ts';
/**
 * The segment the figures are for. `priceCents` is the median of the scored prices.
 */
export interface CreateListingMarketplaceFitResponseSegment {
  category?: string | null;
  brand?: string | null;
  priceCents?: number | null;
  listings: number;
}

export function CreateListingMarketplaceFitResponseSegmentFromJSON(json: any): CreateListingMarketplaceFitResponseSegment {
  return CreateListingMarketplaceFitResponseSegmentFromJSONTyped(json, false);
}

export function CreateListingMarketplaceFitResponseSegmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitResponseSegment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': !exists(json, 'category') ? undefined : json['category'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'listings': json['listings'],
  };
}

export function CreateListingMarketplaceFitResponseSegmentToJSON(value?: CreateListingMarketplaceFitResponseSegment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'brand': value.brand,
    'priceCents': value.priceCents,
    'listings': value.listings,
  };
}

