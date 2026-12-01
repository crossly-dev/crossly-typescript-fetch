import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerFollowingSellersItem {
  sellerUserId: string;
  followedAt: string;
  activeListings: number;
  /**
   * Active listings put up since you last marked this seller seen.
   */
  newListings: number;
  username?: string | null;
  name?: string | null;
  avatarUrl?: string | null;
  lastSeenAt?: string | null;
}

export function ListBuyerFollowingSellersItemFromJSON(json: any): ListBuyerFollowingSellersItem {
  return ListBuyerFollowingSellersItemFromJSONTyped(json, false);
}

export function ListBuyerFollowingSellersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFollowingSellersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'followedAt': json['followedAt'],
    'activeListings': json['activeListings'],
    'newListings': json['newListings'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'lastSeenAt': !exists(json, 'lastSeenAt') ? undefined : json['lastSeenAt'],
  };
}

export function ListBuyerFollowingSellersItemToJSON(value?: ListBuyerFollowingSellersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'followedAt': value.followedAt,
    'activeListings': value.activeListings,
    'newListings': value.newListings,
    'username': value.username,
    'name': value.name,
    'avatarUrl': value.avatarUrl,
    'lastSeenAt': value.lastSeenAt,
  };
}

