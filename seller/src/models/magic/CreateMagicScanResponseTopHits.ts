import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicScanResponseTopHits {
  platform: string;
  title: string;
  priceCents: number;
  imageUrl?: string | null;
  listingUrl?: string | null;
  /**
   * Origin marker for the UI badge. Every eBay hit is an image-search hit ('ebay-image');
   * 'ebay-text' is kept in the union only for rows cached before that was fixed.
   */
  origin: string;
  /**
   * CLIP cosine [0,1]; populated after the visual-rank pass. ABSENT = unscored (no image,
   * CLIP down) — never filled in with a made-up value.
   */
  visualSim?: number | null;
  /**
   * Title agreement with the match reference after the hard gates (rank.ts).
   */
  agreement?: number | null;
  /**
   * True when the comp states the photo's own identifier (GTIN / style code).
   */
  carriesIdentifier?: boolean | null;
  /**
   * Price outlier within its condition / grade bucket: shown, but not used for pricing.
   */
  priceOutlier?: boolean | null;
  /**
   * Condition text the platform reported, for the pricing buckets.
   */
  condition?: string | null;
  /**
   * Brand the platform reported, for the brand gate at verdict time.
   */
  brand?: string | null;
  /**
   * 'active' = currently for sale; 'sold' = historical comp. UI
   * renders distinct badges so the seller can see both at a glance.
   */
  state: CreateMagicScanResponseTopHitsStateEnum;
  /**
   * Shipping in cents (0 = free), where the platform reports it (ExternalSoldComp.shippingCents).
   */
  shippingCents?: number | null;
  /**
   * Auction vs fixed price, where the platform says; an active auction's price is a bid (compPriceIsBid).
   */
  format?: CreateMagicScanResponseTopHitsFormatEnum;
}

export enum CreateMagicScanResponseTopHitsStateEnum {
  Active = 'active',
  Sold = 'sold'
}/**
*/
export enum CreateMagicScanResponseTopHitsFormatEnum {
  Auction = 'auction',
  FixedPrice = 'fixed_price'
}

export function CreateMagicScanResponseTopHitsFromJSON(json: any): CreateMagicScanResponseTopHits {
  return CreateMagicScanResponseTopHitsFromJSONTyped(json, false);
}

export function CreateMagicScanResponseTopHitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseTopHits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'listingUrl': !exists(json, 'listingUrl') ? undefined : json['listingUrl'],
    'origin': json['origin'],
    'visualSim': !exists(json, 'visualSim') ? undefined : json['visualSim'],
    'agreement': !exists(json, 'agreement') ? undefined : json['agreement'],
    'carriesIdentifier': !exists(json, 'carriesIdentifier') ? undefined : json['carriesIdentifier'],
    'priceOutlier': !exists(json, 'priceOutlier') ? undefined : json['priceOutlier'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'state': json['state'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'format': !exists(json, 'format') ? undefined : json['format'],
  };
}

export function CreateMagicScanResponseTopHitsToJSON(value?: CreateMagicScanResponseTopHits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'listingUrl': value.listingUrl,
    'origin': value.origin,
    'visualSim': value.visualSim,
    'agreement': value.agreement,
    'carriesIdentifier': value.carriesIdentifier,
    'priceOutlier': value.priceOutlier,
    'condition': value.condition,
    'brand': value.brand,
    'state': value.state,
    'shippingCents': value.shippingCents,
    'format': value.format,
  };
}

