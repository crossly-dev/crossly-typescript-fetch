import { exists } from '../../runtime.ts';
import { UpdateShowroom2ResponseDataItemsBadgesItem, UpdateShowroom2ResponseDataItemsBadgesItemFromJSON, UpdateShowroom2ResponseDataItemsBadgesItemToJSON } from './UpdateShowroom2ResponseDataItemsBadgesItem.ts';
export interface UpdateShowroom2ResponseDataItems {
	id: string;
	title: string;
	imageUrl?: string | null;
	categorySlug?: string | null;
	display: string;
	brand?: string | null;
	tags: Array<string>;
	/** Crossly listing slug (`/shop/<listingId>`), when listed. */
	listingId?: string | null;
	priceCents?: number | null;
	ageDays?: number | null;
	/** What it cost (owner and API only). */
	costCents?: number | null;
	/** The store collections (lookbooks) it is in, for `fill` by collection. */
	collectionIds: Array<string>;
	/** Listing / passport / units badges (absent = none). */
	badges?: Array<UpdateShowroom2ResponseDataItemsBadgesItem> | null;
}
export function UpdateShowroom2ResponseDataItemsFromJSON(json: any): UpdateShowroom2ResponseDataItems {
	return UpdateShowroom2ResponseDataItemsFromJSONTyped(json, false);
}
export function UpdateShowroom2ResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'display': json['display'],
		'brand': json['brand'] ?? undefined,
		'tags': json['tags'],
		'listingId': json['listingId'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'ageDays': json['ageDays'] ?? undefined,
		'costCents': json['costCents'] ?? undefined,
		'collectionIds': json['collectionIds'],
		'badges': !exists(json, 'badges') ? undefined : (json['badges'] === null ? null : (json['badges'] as Array<any>).map(UpdateShowroom2ResponseDataItemsBadgesItemFromJSON)),
	};
}
export function UpdateShowroom2ResponseDataItemsToJSON(value?: UpdateShowroom2ResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'categorySlug': value.categorySlug,
		'display': value.display,
		'brand': value.brand,
		'tags': value.tags,
		'listingId': value.listingId,
		'priceCents': value.priceCents,
		'ageDays': value.ageDays,
		'costCents': value.costCents,
		'collectionIds': value.collectionIds,
		'badges': value.badges === undefined ? undefined : (value.badges === null ? null : (value.badges as Array<any>).map(UpdateShowroom2ResponseDataItemsBadgesItemToJSON)),
	};
}
