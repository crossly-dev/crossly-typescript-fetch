import { exists, mapValues } from '../../runtime.ts';
/**
 * The tie-in, resolved (null when `listingId` is null or the listing is no longer live).
 */
export interface ListStorefrontHighlightsItemItemsListing {
  id: string;
  slug: string;
  title: string;
  priceCents: number;
  image?: string | null;
}

export function ListStorefrontHighlightsItemItemsListingFromJSON(json: any): ListStorefrontHighlightsItemItemsListing {
  return ListStorefrontHighlightsItemItemsListingFromJSONTyped(json, false);
}

export function ListStorefrontHighlightsItemItemsListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItemItemsListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'image': !exists(json, 'image') ? undefined : json['image'],
  };
}

export function ListStorefrontHighlightsItemItemsListingToJSON(value?: ListStorefrontHighlightsItemItemsListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'image': value.image,
  };
}

