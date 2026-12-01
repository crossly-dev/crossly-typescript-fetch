import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWindowResponseDataChoices {
  listingId: string;
  slug: string;
  title: string;
  priceCents: number;
  imageUrl?: string | null;
  model?: string | null;
  /**
   * A catalogue piece in one of Crossly's storefronts (api catalogue-room.ts):
   * its market page's path (`/shop/market/...`, shared marketSkuPath). Such a piece is not a listing --
   * no price of its own (`priceCents` 0), nothing to cart or offer on; the card
   * says "See prices" and opens the market page with its asks, bids and sales.
   */
  market?: string | null;
}

export function GetSpatialSceneWindowResponseDataChoicesFromJSON(json: any): GetSpatialSceneWindowResponseDataChoices {
  return GetSpatialSceneWindowResponseDataChoicesFromJSONTyped(json, false);
}

export function GetSpatialSceneWindowResponseDataChoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWindowResponseDataChoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'market': !exists(json, 'market') ? undefined : json['market'],
  };
}

export function GetSpatialSceneWindowResponseDataChoicesToJSON(value?: GetSpatialSceneWindowResponseDataChoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'model': value.model,
    'market': value.market,
  };
}

