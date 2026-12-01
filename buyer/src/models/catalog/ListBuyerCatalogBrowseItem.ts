import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCatalogBrowseItem {
  slug: string;
  title: string;
  priceCents: number;
  /**
   * MSRP / "was" price for the strike-through. Null when there is no real
   * markdown — a fabricated compare-at is worse than none.
   */
  compareAtCents?: number | null;
  thumbnail?: string | null;
  sellerDisplayName?: string | null;
  /**
   * Shop logo. Null is normal — the tile draws a generated fallback.
   */
  sellerAvatarUrl?: string | null;
  /**
   * Storefront handle, so a tile can link to the shop.
   */
  sellerHandle?: string | null;
  brand?: string | null;
  condition?: string | null;
  promoted: boolean;
  viewCount: number;
  watcherCount: number;
  soldCount: number;
  /**
   * The seller's running sale, applied: what checkout will charge. Null when none.
   */
  salePriceCents?: number | null;
  /**
   * When that sale ends — the tile's countdown.
   */
  saleEndsAt?: string | null;
  /**
   * The listing's photos/video include AI-generated media (or the seller declared it) — the tile's AI tag.
   */
  aiMedia: boolean;
  /**
   * The AI tag is there only because Crossly's detector flagged an image (0507).
   */
  aiMediaDetected: boolean;
  /**
   * ISO alpha-2 the seller ships from (storefront ship-from, default US) —
   * the tile's "Ships from {country}" chip when it isn't the buyer's.
   */
  shipsFromCountry: string;
  /**
   * The item has an active Crossly Passport (the tile's "Crossly Passport" chip, docs/PASSPORTS.md §7.4).
   * Optional: only the main browse query reads it; other row builders leave it out.
   */
  hasPassport?: boolean | null;
  /**
   * ISO timestamp of the sale.
   */
  soldAt?: string | null;
  /**
   * Per-unit item price the buyer paid. Also in `priceCents`, so a plain
   * product tile shows the sold price.
   */
  soldPriceCents?: number | null;
  /**
   * Units in this sale.
   */
  soldQuantity?: number | null;
}

export function ListBuyerCatalogBrowseItemFromJSON(json: any): ListBuyerCatalogBrowseItem {
  return ListBuyerCatalogBrowseItemFromJSONTyped(json, false);
}

export function ListBuyerCatalogBrowseItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogBrowseItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'sellerAvatarUrl': !exists(json, 'sellerAvatarUrl') ? undefined : json['sellerAvatarUrl'],
    'sellerHandle': !exists(json, 'sellerHandle') ? undefined : json['sellerHandle'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'promoted': json['promoted'],
    'viewCount': json['viewCount'],
    'watcherCount': json['watcherCount'],
    'soldCount': json['soldCount'],
    'salePriceCents': !exists(json, 'salePriceCents') ? undefined : json['salePriceCents'],
    'saleEndsAt': !exists(json, 'saleEndsAt') ? undefined : json['saleEndsAt'],
    'aiMedia': json['aiMedia'],
    'aiMediaDetected': json['aiMediaDetected'],
    'shipsFromCountry': json['shipsFromCountry'],
    'hasPassport': !exists(json, 'hasPassport') ? undefined : json['hasPassport'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'soldPriceCents': !exists(json, 'soldPriceCents') ? undefined : json['soldPriceCents'],
    'soldQuantity': !exists(json, 'soldQuantity') ? undefined : json['soldQuantity'],
  };
}

export function ListBuyerCatalogBrowseItemToJSON(value?: ListBuyerCatalogBrowseItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'compareAtCents': value.compareAtCents,
    'thumbnail': value.thumbnail,
    'sellerDisplayName': value.sellerDisplayName,
    'sellerAvatarUrl': value.sellerAvatarUrl,
    'sellerHandle': value.sellerHandle,
    'brand': value.brand,
    'condition': value.condition,
    'promoted': value.promoted,
    'viewCount': value.viewCount,
    'watcherCount': value.watcherCount,
    'soldCount': value.soldCount,
    'salePriceCents': value.salePriceCents,
    'saleEndsAt': value.saleEndsAt,
    'aiMedia': value.aiMedia,
    'aiMediaDetected': value.aiMediaDetected,
    'shipsFromCountry': value.shipsFromCountry,
    'hasPassport': value.hasPassport,
    'soldAt': value.soldAt,
    'soldPriceCents': value.soldPriceCents,
    'soldQuantity': value.soldQuantity,
  };
}

