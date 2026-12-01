import { exists, mapValues } from '../../runtime.ts';
export interface ListCompWatchlistsItem {
  id: string;
  brand?: string | null;
  name: string;
  createdAt: Date;
  userId: string;
  platform?: string | null;
  condition?: string | null;
  categoryMain?: string | null;
  minPrice?: string | null;
  maxPrice?: string | null;
  lastMatchedAt?: Date | null;
  lastScrapedAt?: Date | null;
}

export function ListCompWatchlistsItemFromJSON(json: any): ListCompWatchlistsItem {
  return ListCompWatchlistsItemFromJSONTyped(json, false);
}

export function ListCompWatchlistsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCompWatchlistsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'categoryMain': !exists(json, 'categoryMain') ? undefined : json['categoryMain'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'lastMatchedAt': !exists(json, 'lastMatchedAt') ? undefined : (json['lastMatchedAt'] === null ? null : new Date(json['lastMatchedAt'])),
    'lastScrapedAt': !exists(json, 'lastScrapedAt') ? undefined : (json['lastScrapedAt'] === null ? null : new Date(json['lastScrapedAt'])),
  };
}

export function ListCompWatchlistsItemToJSON(value?: ListCompWatchlistsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'brand': value.brand,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'condition': value.condition,
    'categoryMain': value.categoryMain,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'lastMatchedAt': value.lastMatchedAt === undefined ? undefined : (value.lastMatchedAt === null ? null : value.lastMatchedAt.toISOString()),
    'lastScrapedAt': value.lastScrapedAt === undefined ? undefined : (value.lastScrapedAt === null ? null : value.lastScrapedAt.toISOString()),
  };
}

