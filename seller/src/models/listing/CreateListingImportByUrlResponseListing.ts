import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingImportByUrlResponseListing {
  platformListingId: string;
  title: string;
  description?: string | null;
  price?: number | null;
  /**
   * ISO currency `price` is in, as the platform reported it (eBay UK → GBP).
   */
  currency?: string | null;
  /**
   * The platform SITE this listing is on, for platforms that list one item
   * per site (eBay: EBAY_GB, EBAY_US, …). Drives the import site filter and
   * is stored on platform_listings.marketplace_id.
   */
  marketplaceId?: string | null;
  images?: Array<string> | null;
  brand?: string | null;
  condition?: string | null;
  size?: string | null;
  /**
   * Color(s) the platform's own response exposes (e.g. Poshmark's
   * `colors` array). Only set when actually present in the scrape.
   */
  color?: Array<string> | null;
  sku?: string | null;
  /**
   * Where the goods physically are, when the platform tells us.
   * 
   * Only the consignment-aware marketplaces set it (Alias reports
   * `consigned`; POIZON's consignment listings are created that way). Absent
   * means 'seller', which is correct for every other platform.
   */
  stockLocation?: CreateListingImportByUrlResponseListingStockLocationEnum;
  url?: string | null;
  /**
   * The platform's OWN category, as a top-down path (e.g. Poshmark's
   * ["Kids", "Toys", "Dolls & Accessories"] from department → category →
   * feature). Only set when the platform's list/scrape response actually
   * carries this — never guessed. Mapped onto Crossly's category.main/
   * sub/sub2 (listings) or categoryMain/categorySub (inventory_items) at
   * create/enrich time.
   */
  category?: Array<string> | null;
  /**
   * The platform's raw numeric category id, same space as
   * overrides.<platform>.categoryId — distinct from `category`'s
   * human-readable path. Only set by platforms whose id space is directly
   * comparable to what we publish (currently eBay's drift-check second
   * call — see platform-parsers/ebay/listing-detail.ts). eBay's own
   * CategoryName wording/depth is a different vocabulary from Crossly's
   * master taxonomy breadcrumb and will essentially never string-match
   * it, so drift-detection compares ids instead of names.
   */
  categoryId?: string | null;
  /**
   * Tag-like strings the platform's own response exposes (e.g. Poshmark's
   * marketing "experience" tags). Distinct from a full search-tag
   * generator — just whatever real tag data the scrape already carries.
   */
  tags?: Array<string> | null;
  /**
   * Structured item aspects — the same shape the listing form's Item
   * Details section captures (and templates already persist), now sourced
   * from the platform's own data instead of only manual entry. Only set
   * when the platform's response genuinely carries a semantically-matching
   * field (eBay item specifics, Facebook attributes, Poshmark catalog,
   * Depop's detail-call ride-along) — never derived or guessed.
   */
  material?: string | null;
  style?: string | null;
  pattern?: string | null;
  department?: string | null;
  gender?: string | null;
  itemType?: string | null;
  sizeSystem?: string | null;
  /**
   * Category-specific facets from a per-item DETAIL call (e.g. Facebook's
   * Age Range/Character/Age Group), keyed the same way eBay item-specifics
   * are: aspect name -> value array. Only set by platforms with a genuine
   * per-item attribute source — costs one extra call per listing, so
   * populated by a dedicated enrichment pass, not the main list mapper.
   * Maps onto listings.itemSpecifics; inventory_items has no equivalent
   * column.
   */
  itemSpecifics?: { [key: string]: any; } | null;
  /**
   * When the listing was first published on the platform. Used by
   * the Advanced filter's listedAfter / listedBefore knobs. Optional
   * because not every platform returns it on the listing endpoint.
   */
  listedAt?: Date | null;
  /**
   * Units this platform reports. Only meaningful for platforms
   * `PLATFORM_QUANTITY_SYNC` marks 'native' — relist platforms show one item
   * and say 1 forever, so they leave this undefined rather than voting with
   * a number they cannot actually express. See `_quantity.ts`.
   */
  quantity?: number | null;
  /**
   * Which of the user's connected accounts on this platform this listing
   * was scraped from — stamped by fetchCookieListings as it loops each
   * connected account (see listActiveForPlatform in
   * user-platform-accounts/read.ts). Undefined for API-track platforms
   * (single connection, no multi-account concept) and for any cookie path
   * that hasn't been threaded yet; importOne treats undefined as slot 1,
   * matching the historical single-account default.
   */
  accountSlot?: number | null;
  /**
   * Total item weight in ounces (already summed, not split lb+oz —
   * the write path converts to the DB's weightLb+weightOz split).
   */
  weightOz?: number | null;
  dimensionLIn?: number | null;
  dimensionWIn?: number | null;
  dimensionHIn?: number | null;
  /**
   * Max days the platform's own listing commits to ship within (eBay's
   * DispatchTimeMax, Etsy's processing_max).
   */
  handlingTimeDays?: number | null;
  bestOfferEnabled?: boolean | null;
  bestOfferAutoAcceptCents?: number | null;
  bestOfferAutoDeclineCents?: number | null;
  /**
   * Free text as the platform itself expresses it (e.g. eBay's `Location`
   * is a single seller-typed string like "Austin, TX", not a structured
   * address) — never parsed into city/state.
   */
  itemLocation?: string | null;
  itemLocationZip?: string | null;
  itemLocationCountry?: string | null;
  /**
   * What the platform's OWN listing declares shipping costs — reference
   * only, distinct from a realized post-sale shipping cost.
   */
  declaredShippingCost?: number | null;
  returnPolicyText?: string | null;
}

export enum CreateListingImportByUrlResponseListingStockLocationEnum {
  Seller = 'seller',
  Consigned = 'consigned'
}

export function CreateListingImportByUrlResponseListingFromJSON(json: any): CreateListingImportByUrlResponseListing {
  return CreateListingImportByUrlResponseListingFromJSONTyped(json, false);
}

export function CreateListingImportByUrlResponseListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingImportByUrlResponseListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'marketplaceId': !exists(json, 'marketplaceId') ? undefined : json['marketplaceId'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'stockLocation': !exists(json, 'stockLocation') ? undefined : json['stockLocation'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'itemSpecifics': !exists(json, 'itemSpecifics') ? undefined : json['itemSpecifics'],
    'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionLIn': !exists(json, 'dimensionLIn') ? undefined : json['dimensionLIn'],
    'dimensionWIn': !exists(json, 'dimensionWIn') ? undefined : json['dimensionWIn'],
    'dimensionHIn': !exists(json, 'dimensionHIn') ? undefined : json['dimensionHIn'],
    'handlingTimeDays': !exists(json, 'handlingTimeDays') ? undefined : json['handlingTimeDays'],
    'bestOfferEnabled': !exists(json, 'bestOfferEnabled') ? undefined : json['bestOfferEnabled'],
    'bestOfferAutoAcceptCents': !exists(json, 'bestOfferAutoAcceptCents') ? undefined : json['bestOfferAutoAcceptCents'],
    'bestOfferAutoDeclineCents': !exists(json, 'bestOfferAutoDeclineCents') ? undefined : json['bestOfferAutoDeclineCents'],
    'itemLocation': !exists(json, 'itemLocation') ? undefined : json['itemLocation'],
    'itemLocationZip': !exists(json, 'itemLocationZip') ? undefined : json['itemLocationZip'],
    'itemLocationCountry': !exists(json, 'itemLocationCountry') ? undefined : json['itemLocationCountry'],
    'declaredShippingCost': !exists(json, 'declaredShippingCost') ? undefined : json['declaredShippingCost'],
    'returnPolicyText': !exists(json, 'returnPolicyText') ? undefined : json['returnPolicyText'],
  };
}

export function CreateListingImportByUrlResponseListingToJSON(value?: CreateListingImportByUrlResponseListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'title': value.title,
    'description': value.description,
    'price': value.price,
    'currency': value.currency,
    'marketplaceId': value.marketplaceId,
    'images': value.images,
    'brand': value.brand,
    'condition': value.condition,
    'size': value.size,
    'color': value.color,
    'sku': value.sku,
    'stockLocation': value.stockLocation,
    'url': value.url,
    'category': value.category,
    'categoryId': value.categoryId,
    'tags': value.tags,
    'material': value.material,
    'style': value.style,
    'pattern': value.pattern,
    'department': value.department,
    'gender': value.gender,
    'itemType': value.itemType,
    'sizeSystem': value.sizeSystem,
    'itemSpecifics': value.itemSpecifics,
    'listedAt': value.listedAt === undefined ? undefined : (value.listedAt === null ? null : value.listedAt.toISOString()),
    'quantity': value.quantity,
    'accountSlot': value.accountSlot,
    'weightOz': value.weightOz,
    'dimensionLIn': value.dimensionLIn,
    'dimensionWIn': value.dimensionWIn,
    'dimensionHIn': value.dimensionHIn,
    'handlingTimeDays': value.handlingTimeDays,
    'bestOfferEnabled': value.bestOfferEnabled,
    'bestOfferAutoAcceptCents': value.bestOfferAutoAcceptCents,
    'bestOfferAutoDeclineCents': value.bestOfferAutoDeclineCents,
    'itemLocation': value.itemLocation,
    'itemLocationZip': value.itemLocationZip,
    'itemLocationCountry': value.itemLocationCountry,
    'declaredShippingCost': value.declaredShippingCost,
    'returnPolicyText': value.returnPolicyText,
  };
}

