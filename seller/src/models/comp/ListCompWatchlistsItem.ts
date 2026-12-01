import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'brand': json['brand'] ?? undefined,
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'platform': json['platform'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'categoryMain': json['categoryMain'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'lastMatchedAt': !exists(json, 'lastMatchedAt') ? undefined : (json['lastMatchedAt'] === null ? null : new Date(json['lastMatchedAt'])),
		'lastScrapedAt': !exists(json, 'lastScrapedAt') ? undefined : (json['lastScrapedAt'] === null ? null : new Date(json['lastScrapedAt'])),
	};
}
export function ListCompWatchlistsItemToJSON(value?: ListCompWatchlistsItem | null): any {
	if (value == null) return value;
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
