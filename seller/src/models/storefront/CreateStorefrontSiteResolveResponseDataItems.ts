import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSiteResolveResponseDataItems {
  /**
   * platform_listings.id (what manual sources and `/site/:slug/products/:id` carry).
   */
  id: string;
  /**
   * The public listing slug (platform_listing_id): the Crossly product page is `/shop/:slug`.
   */
  slug: string;
  title: string;
  priceCents: number;
  compareAtCents?: number | null;
  currency: string;
  imageUrl?: string | null;
  /**
   * Second photo, for the hover-swap card.
   */
  imageUrl2?: string | null;
  condition?: string | null;
  brand?: string | null;
  size?: string | null;
  tags: Array<string>;
  quantity: number;
  /**
   * Crossly listing page (the profile) or the site's own product page (`/site/:slug/products/:id`).
   */
  href: string;
  createdAt: string;
  /**
   * Program badges (group buy, rent, members, deal…): ./filters.ts PROGRAM_SECTION_LABELS.
   */
  badges?: Array<string> | null;
}

export function CreateStorefrontSiteResolveResponseDataItemsFromJSON(json: any): CreateStorefrontSiteResolveResponseDataItems {
  return CreateStorefrontSiteResolveResponseDataItemsFromJSONTyped(json, false);
}

export function CreateStorefrontSiteResolveResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteResolveResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'currency': json['currency'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'imageUrl2': !exists(json, 'imageUrl2') ? undefined : json['imageUrl2'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'tags': json['tags'],
    'quantity': json['quantity'],
    'href': json['href'],
    'createdAt': json['createdAt'],
    'badges': !exists(json, 'badges') ? undefined : json['badges'],
  };
}

export function CreateStorefrontSiteResolveResponseDataItemsToJSON(value?: CreateStorefrontSiteResolveResponseDataItems | null): any {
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
    'compareAtCents': value.compareAtCents,
    'currency': value.currency,
    'imageUrl': value.imageUrl,
    'imageUrl2': value.imageUrl2,
    'condition': value.condition,
    'brand': value.brand,
    'size': value.size,
    'tags': value.tags,
    'quantity': value.quantity,
    'href': value.href,
    'createdAt': value.createdAt,
    'badges': value.badges,
  };
}

