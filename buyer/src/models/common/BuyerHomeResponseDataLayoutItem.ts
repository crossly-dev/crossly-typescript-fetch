import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataLayoutItem {
  title: string;
  imageUrl?: string | null;
  /**
   * "PSA 10" and the like, when graded.
   */
  grade?: string | null;
  /**
   * Its live Crossly listing, when the owner has it up: /shop/<slug>?offer=1 makes an offer.
   */
  listingSlug?: string | null;
  /**
   * A purchase: the furniture mesh it stands as (re-derived, never trusted from the layout).
   */
  model?: string | null;
  /**
   * Bought through Crossly (an `nft` ref): the clients draw its frame in gold.
   */
  crossly?: boolean | null;
  /**
   * A `portal` ref: the Space slug a click takes the visitor to.
   */
  space?: string | null;
  /**
   * A purchase found in the world (Wave 8.6, provenance.ts): "Found at Amber's stall, Night Market, Oct 2026".
   */
  found?: string | null;
  /**
   * The thing ITSELF as a 3D object in a case or on a shelf (shared listing-space.ts): never a flat photo. Not for NFTs.
   */
  object?: string | null;
  /**
   * A `vault` ref: the unit's market (a book key), so a click opens /trading/<market>.
   */
  market?: string | null;
  /**
   * A `vault` ref, to its OWNER only: visitors may see it (vm_home_display.visitors).
   */
  visitors?: boolean | null;
  /**
   * The owner's open Trade Block post for this same product (trade-posts.ts): "Offer a trade" opens it.
   */
  tradePostId?: string | null;
}

export function BuyerHomeResponseDataLayoutItemFromJSON(json: any): BuyerHomeResponseDataLayoutItem {
  return BuyerHomeResponseDataLayoutItemFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataLayoutItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataLayoutItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'listingSlug': !exists(json, 'listingSlug') ? undefined : json['listingSlug'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'crossly': !exists(json, 'crossly') ? undefined : json['crossly'],
    'space': !exists(json, 'space') ? undefined : json['space'],
    'found': !exists(json, 'found') ? undefined : json['found'],
    'object': !exists(json, 'object') ? undefined : json['object'],
    'market': !exists(json, 'market') ? undefined : json['market'],
    'visitors': !exists(json, 'visitors') ? undefined : json['visitors'],
    'tradePostId': !exists(json, 'tradePostId') ? undefined : json['tradePostId'],
  };
}

export function BuyerHomeResponseDataLayoutItemToJSON(value?: BuyerHomeResponseDataLayoutItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
    'listingSlug': value.listingSlug,
    'model': value.model,
    'crossly': value.crossly,
    'space': value.space,
    'found': value.found,
    'object': value.object,
    'market': value.market,
    'visitors': value.visitors,
    'tradePostId': value.tradePostId,
  };
}

