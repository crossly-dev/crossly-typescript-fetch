import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyWishlistItem {
  listingId: string;
  /**
   * The shop slug (/shop/:slug), null when the listing is no longer live.
   */
  slug?: string | null;
  title: string;
  priceCents?: number | null;
  imageUrl?: string | null;
  addedBy: string;
  addedByName: string;
  createdAt: string;
  /**
   * userId -> vote, for every member who voted.
   */
  votes: { [key: string]: any; };
  up: number;
  down: number;
}

export function CreateWorldPartyWishlistItemFromJSON(json: any): CreateWorldPartyWishlistItem {
  return CreateWorldPartyWishlistItemFromJSONTyped(json, false);
}

export function CreateWorldPartyWishlistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyWishlistItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': json['title'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'addedBy': json['addedBy'],
    'addedByName': json['addedByName'],
    'createdAt': json['createdAt'],
    'votes': json['votes'],
    'up': json['up'],
    'down': json['down'],
  };
}

export function CreateWorldPartyWishlistItemToJSON(value?: CreateWorldPartyWishlistItem | null): any {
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
    'addedBy': value.addedBy,
    'addedByName': value.addedByName,
    'createdAt': value.createdAt,
    'votes': value.votes,
    'up': value.up,
    'down': value.down,
  };
}

