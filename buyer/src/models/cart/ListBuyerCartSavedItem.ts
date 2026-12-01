import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCartSavedItem {
  id: string;
  platformListingId: string;
  slug: string;
  title: string;
  /**
   * The listing's price NOW, in cents — what moving it back would charge.
   */
  priceCents: number;
  quantity: number;
  inStock: boolean;
  availableQuantity: number;
  sellerUserId: string;
  savedAt: string;
  thumbnail?: string | null;
  sellerDisplayName?: string | null;
  /**
   * The option it was saved as (catalog `variants[].id`), restored on move-to-cart; null otherwise.
   */
  listingVariantId?: string | null;
  /**
   * That option's label ("M").
   */
  variantName?: string | null;
  /**
   * The listing has options and this item names none: add it again with an option (move-to-cart refuses).
   */
  needsOption?: boolean | null;
}

export function ListBuyerCartSavedItemFromJSON(json: any): ListBuyerCartSavedItem {
  return ListBuyerCartSavedItemFromJSONTyped(json, false);
}

export function ListBuyerCartSavedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCartSavedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'quantity': json['quantity'],
    'inStock': json['inStock'],
    'availableQuantity': json['availableQuantity'],
    'sellerUserId': json['sellerUserId'],
    'savedAt': json['savedAt'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'listingVariantId': !exists(json, 'listingVariantId') ? undefined : json['listingVariantId'],
    'variantName': !exists(json, 'variantName') ? undefined : json['variantName'],
    'needsOption': !exists(json, 'needsOption') ? undefined : json['needsOption'],
  };
}

export function ListBuyerCartSavedItemToJSON(value?: ListBuyerCartSavedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'quantity': value.quantity,
    'inStock': value.inStock,
    'availableQuantity': value.availableQuantity,
    'sellerUserId': value.sellerUserId,
    'savedAt': value.savedAt,
    'thumbnail': value.thumbnail,
    'sellerDisplayName': value.sellerDisplayName,
    'listingVariantId': value.listingVariantId,
    'variantName': value.variantName,
    'needsOption': value.needsOption,
  };
}

