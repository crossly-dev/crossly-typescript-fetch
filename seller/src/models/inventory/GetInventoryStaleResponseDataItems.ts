import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryStaleResponseDataItems {
  id: string;
  title?: string | null;
  imageUrl?: string | null;
  /**
   * The ask, in cents (null when the listing has no price).
   */
  priceCents?: number | null;
  currency?: string | null;
  /**
   * When the listing first went live (its earliest channel listed_at, else its creation), ISO.
   */
  firstLiveAt: string;
  daysListed: number;
  /**
   * Known cost of the linked stock still on the shelf, in cents; null when no linked item has a known cost.
   */
  costCents?: number | null;
  likes: number;
}

export function GetInventoryStaleResponseDataItemsFromJSON(json: any): GetInventoryStaleResponseDataItems {
  return GetInventoryStaleResponseDataItemsFromJSONTyped(json, false);
}

export function GetInventoryStaleResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStaleResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'firstLiveAt': json['firstLiveAt'],
    'daysListed': json['daysListed'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
    'likes': json['likes'],
  };
}

export function GetInventoryStaleResponseDataItemsToJSON(value?: GetInventoryStaleResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'firstLiveAt': value.firstLiveAt,
    'daysListed': value.daysListed,
    'costCents': value.costCents,
    'likes': value.likes,
  };
}

