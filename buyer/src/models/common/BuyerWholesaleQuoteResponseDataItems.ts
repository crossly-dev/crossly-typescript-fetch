import { exists, mapValues } from '../../runtime.ts';
export interface BuyerWholesaleQuoteResponseDataItems {
  id: string;
  platformListingId: string;
  listingVariantId?: string | null;
  slug?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  quantity: number;
  targetUnitPriceCents?: number | null;
  quotedUnitPriceCents?: number | null;
}

export function BuyerWholesaleQuoteResponseDataItemsFromJSON(json: any): BuyerWholesaleQuoteResponseDataItems {
  return BuyerWholesaleQuoteResponseDataItemsFromJSONTyped(json, false);
}

export function BuyerWholesaleQuoteResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleQuoteResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'listingVariantId': !exists(json, 'listingVariantId') ? undefined : json['listingVariantId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'quantity': json['quantity'],
    'targetUnitPriceCents': !exists(json, 'targetUnitPriceCents') ? undefined : json['targetUnitPriceCents'],
    'quotedUnitPriceCents': !exists(json, 'quotedUnitPriceCents') ? undefined : json['quotedUnitPriceCents'],
  };
}

export function BuyerWholesaleQuoteResponseDataItemsToJSON(value?: BuyerWholesaleQuoteResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'listingVariantId': value.listingVariantId,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'quantity': value.quantity,
    'targetUnitPriceCents': value.targetUnitPriceCents,
    'quotedUnitPriceCents': value.quotedUnitPriceCents,
  };
}

