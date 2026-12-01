import { exists, mapValues } from '../../runtime.ts';
/**
 * The shop standing here, when it is open to visitors. A shop that has
 * gone private keeps its plot (and address) but shows shuttered.
 */
export interface GetSpatialStreetResponseDataPlotsShop {
  name: string;
  publicSlug: string;
  categorySlug: string;
  /**
   * Unsold stock that lands in this room. The same predicate the room uses.
   */
  itemCount: number;
  /**
   * How many of those a visitor could buy right now.
   */
  forSaleCount: number;
  /**
   * The cheapest and dearest thing for sale, in cents.
   * 
   * A BAND, deliberately, and never a quote: `listPublicSceneOffers` is the
   * only authority on what a given object costs. Null when nothing is for sale
   * — zero would read as free.
   */
  priceFromCents?: number | null;
  priceToCents?: number | null;
  /**
   * Up to PREVIEW_IMAGES item images. Catalog art first, seller photo else.
   */
  previewImages: Array<string>;
  /**
   * Last time the room itself changed. ISO, or null if the row has no date.
   */
  updatedAt?: string | null;
  /**
   * People who walked it in the last 7 days (spatial_item_attention).
   */
  visitorsWeek: number;
  /**
   * The room's accent colour, as a hex string, or null.
   * 
   * Its cove colour — described in `shared/spatial/cosmetics.ts` as the single
   * most character-defining knob a seller has. Sent so the HALL can use it: a
   * seller who spends an afternoon choosing a colour should be able to
   * recognise their own door in a directory, and customisation that stops at
   * the walls of a room nobody has entered yet is customisation nobody sees.
   * 
   * Null when the room has no cosmetics, which is most of them — the door then
   * keeps its default plaque rather than inventing a colour.
   */
  accentColour?: string | null;
  /**
   * How this room's door presents itself in the hall — see SHOPFRONT_STYLES.
   * 
   * Null is "the seller never chose", NOT "bare opening". The hall resolves
   * null to `SHOPFRONT_DEFAULT`; `'none'` is the explicit bare opening. Those
   * are different answers and collapsing them here would take away the only
   * way to ask for a plain door.
   */
  shopfront?: GetSpatialStreetResponseDataPlotsShopShopfrontEnum;
  /**
   * The awning's canvas colour as hex, or null. Distinct from accentColour:
   * the cove lights the inside, this is fabric seen from the street.
   */
  shopfrontColour?: string | null;
  /**
   * Which BUILDING this shop stands in — see FACADE_STYLES in shared.
   * 
   * A different axis from `shopfront`: that dresses the doorway, this is the
   * architecture the doorway is cut into. Both are sent because a seller picks
   * both, and the street composes this with the size their stake bought.
   * 
   * Null is "never chose", resolved to `FACADE_DEFAULT` by the renderer for
   * the same reason `shopfront` is not resolved here — a server that filled in
   * the default would make the stored value unreadable.
   */
  facade?: GetSpatialStreetResponseDataPlotsShopFacadeEnum;
  /**
   * How the name is lettered (shared shop-decor.ts SIGN_STYLES); null = painted.
   */
  signStyle?: GetSpatialStreetResponseDataPlotsShopSignStyleEnum;
  /**
   * The sign's typeface (shared sign-lettering.ts SIGN_FONTS); null = the style's own.
   */
  signFont?: GetSpatialStreetResponseDataPlotsShopSignFontEnum;
  /**
   * The street window's lighting preset (shared WINDOW_MOODS); null = none.
   */
  windowMood?: GetSpatialStreetResponseDataPlotsShopWindowMoodEnum;
  /**
   * How many people are standing in this room RIGHT NOW.
   * 
   * The single most metaverse-shaped number in this payload: a directory of
   * rooms is a menu, and a directory that says somebody is already inside one
   * is a place. `roomOccupancy` has been able to answer this since presence
   * shipped — nothing asked it.
   * 
   * Live, never stored: it comes from the socket table in `presence.ts`, so it
   * cannot drift the way a counter column does, and it is 0 for every room on
   * a process that holds no sockets for it.
   */
  occupants: number;
  /**
   * The shop is shut — the seller is on vacation.
   * 
   * Sourced from `users.vacation_mode` / `vacation_ends_at` — Settings ›
   * Vacation mode, the same flag checkout blocks new orders on
   * (services/vacation/seller-vacation.ts, settings IA audit B3). The old
   * `seller_profiles.vacation_mode` copy had no writer any client used.
   * 
   * A closed room is still WALKABLE on purpose. Vacation pauses selling, it
   * does not hide a collection, and a door that refuses to open is a worse
   * answer than one that opens onto a shop with the shutter down — you can
   * still look, you just cannot buy.
   */
  closed: boolean;
}

export enum GetSpatialStreetResponseDataPlotsShopShopfrontEnum {
  Full = 'full',
  None = 'none',
  Fascia = 'fascia',
  Awning = 'awning',
  NeonFascia = 'neon_fascia',
  GildedFascia = 'gilded_fascia',
  ScallopedAwning = 'scalloped_awning'
}/**
*/
export enum GetSpatialStreetResponseDataPlotsShopFacadeEnum {
  Market = 'market',
  Classic = 'classic',
  Modern = 'modern',
  Boutique = 'boutique',
  ArtDeco = 'art_deco',
  Victorian = 'victorian',
  Brutalist = 'brutalist'
}/**
*/
export enum GetSpatialStreetResponseDataPlotsShopSignStyleEnum {
  Painted = 'painted',
  Neon = 'neon',
  GoldLeaf = 'gold_leaf',
  BladeSign = 'blade_sign',
  Lightbox = 'lightbox'
}/**
*/
export enum GetSpatialStreetResponseDataPlotsShopSignFontEnum {
  Classic = 'classic',
  Script = 'script',
  Roman = 'roman',
  Condensed = 'condensed',
  Slab = 'slab',
  Deco = 'deco',
  Brush = 'brush',
  Marker = 'marker'
}/**
*/
export enum GetSpatialStreetResponseDataPlotsShopWindowMoodEnum {
  None = 'none',
  Party = 'party',
  Warm = 'warm',
  Candle = 'candle',
  Cool = 'cool'
}

export function GetSpatialStreetResponseDataPlotsShopFromJSON(json: any): GetSpatialStreetResponseDataPlotsShop {
  return GetSpatialStreetResponseDataPlotsShopFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataPlotsShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlotsShop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'publicSlug': json['publicSlug'],
    'categorySlug': json['categorySlug'],
    'itemCount': json['itemCount'],
    'forSaleCount': json['forSaleCount'],
    'priceFromCents': !exists(json, 'priceFromCents') ? undefined : json['priceFromCents'],
    'priceToCents': !exists(json, 'priceToCents') ? undefined : json['priceToCents'],
    'previewImages': json['previewImages'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'visitorsWeek': json['visitorsWeek'],
    'accentColour': !exists(json, 'accentColour') ? undefined : json['accentColour'],
    'shopfront': !exists(json, 'shopfront') ? undefined : json['shopfront'],
    'shopfrontColour': !exists(json, 'shopfrontColour') ? undefined : json['shopfrontColour'],
    'facade': !exists(json, 'facade') ? undefined : json['facade'],
    'signStyle': !exists(json, 'signStyle') ? undefined : json['signStyle'],
    'signFont': !exists(json, 'signFont') ? undefined : json['signFont'],
    'windowMood': !exists(json, 'windowMood') ? undefined : json['windowMood'],
    'occupants': json['occupants'],
    'closed': json['closed'],
  };
}

export function GetSpatialStreetResponseDataPlotsShopToJSON(value?: GetSpatialStreetResponseDataPlotsShop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'publicSlug': value.publicSlug,
    'categorySlug': value.categorySlug,
    'itemCount': value.itemCount,
    'forSaleCount': value.forSaleCount,
    'priceFromCents': value.priceFromCents,
    'priceToCents': value.priceToCents,
    'previewImages': value.previewImages,
    'updatedAt': value.updatedAt,
    'visitorsWeek': value.visitorsWeek,
    'accentColour': value.accentColour,
    'shopfront': value.shopfront,
    'shopfrontColour': value.shopfrontColour,
    'facade': value.facade,
    'signStyle': value.signStyle,
    'signFont': value.signFont,
    'windowMood': value.windowMood,
    'occupants': value.occupants,
    'closed': value.closed,
  };
}

