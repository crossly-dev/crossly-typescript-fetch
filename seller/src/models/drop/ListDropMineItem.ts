import { exists } from '../../runtime.ts';
import { ListDropMineItemListings, ListDropMineItemListingsFromJSON, ListDropMineItemListingsToJSON } from './ListDropMineItemListings.ts';
import { ListDropMineItemSeller, ListDropMineItemSellerFromJSON, ListDropMineItemSellerToJSON } from './ListDropMineItemSeller.ts';
import { ListDropMineItemStats, ListDropMineItemStatsFromJSON, ListDropMineItemStatsToJSON } from './ListDropMineItemStats.ts';
import { ListDropMineItemStreet, ListDropMineItemStreetFromJSON, ListDropMineItemStreetToJSON } from './ListDropMineItemStreet.ts';
export interface ListDropMineItem {
	listingIds: Array<string>;
	stats: ListDropMineItemStats;
	editable: boolean;
	id: string;
	title: string;
	status: ListDropMineItemStatusEnum;
	units: number;
	eligibility: ListDropMineItemEligibilityEnum;
	opensLineAt: string;
	releaseAt: string;
	/** sha256(seed), hex; null until the line opens. */
	seedHash?: string | null;
	/** Revealed at release. */
	seed?: string | null;
	drawVersion: string;
	entries: number;
	/** Sorted entry ids and the draw order, after release (capped; `truncated` says so). */
	entryIds?: Array<string> | null;
	order?: Array<string> | null;
	truncated: boolean;
	claimed: number;
	seller: ListDropMineItemSeller;
	listings: Array<ListDropMineItemListings>;
	street?: ListDropMineItemStreet | null;
}
export enum ListDropMineItemStatusEnum {
	Cancelled = 'cancelled',
	Scheduled = 'scheduled',
	Closed = 'closed',
	LineOpen = 'line_open',
	Released = 'released'
}/**
*/
export enum ListDropMineItemEligibilityEnum {
	Verified = 'verified',
	SignedIn = 'signed_in'
}
export function ListDropMineItemFromJSON(json: any): ListDropMineItem {
	return ListDropMineItemFromJSONTyped(json, false);
}
export function ListDropMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItem {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'stats': ListDropMineItemStatsFromJSON(json['stats']),
		'editable': json['editable'],
		'id': json['id'],
		'title': json['title'],
		'status': json['status'],
		'units': json['units'],
		'eligibility': json['eligibility'],
		'opensLineAt': json['opensLineAt'],
		'releaseAt': json['releaseAt'],
		'seedHash': json['seedHash'] ?? undefined,
		'seed': json['seed'] ?? undefined,
		'drawVersion': json['drawVersion'],
		'entries': json['entries'],
		'entryIds': json['entryIds'] ?? undefined,
		'order': json['order'] ?? undefined,
		'truncated': json['truncated'],
		'claimed': json['claimed'],
		'seller': ListDropMineItemSellerFromJSON(json['seller']),
		'listings': ((json['listings'] as Array<any>).map(ListDropMineItemListingsFromJSON)),
		'street': !exists(json, 'street') ? undefined : ListDropMineItemStreetFromJSON(json['street']),
	};
}
export function ListDropMineItemToJSON(value?: ListDropMineItem | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'stats': ListDropMineItemStatsToJSON(value.stats),
		'editable': value.editable,
		'id': value.id,
		'title': value.title,
		'status': value.status,
		'units': value.units,
		'eligibility': value.eligibility,
		'opensLineAt': value.opensLineAt,
		'releaseAt': value.releaseAt,
		'seedHash': value.seedHash,
		'seed': value.seed,
		'drawVersion': value.drawVersion,
		'entries': value.entries,
		'entryIds': value.entryIds,
		'order': value.order,
		'truncated': value.truncated,
		'claimed': value.claimed,
		'seller': ListDropMineItemSellerToJSON(value.seller),
		'listings': ((value.listings as Array<any>).map(ListDropMineItemListingsToJSON)),
		'street': ListDropMineItemStreetToJSON(value.street),
	};
}
