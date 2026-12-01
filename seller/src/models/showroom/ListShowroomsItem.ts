import { CreateShowroomPlacementResponseDataPlacements, CreateShowroomPlacementResponseDataPlacementsFromJSON, CreateShowroomPlacementResponseDataPlacementsToJSON } from './CreateShowroomPlacementResponseDataPlacements.ts';
import { ListShowroomsItemBilling, ListShowroomsItemBillingFromJSON, ListShowroomsItemBillingToJSON } from './ListShowroomsItemBilling.ts';
export interface ListShowroomsItem {
	id: string;
	name: string;
	/** 0 = the primary. */
	position: number;
	visibility: ListShowroomsItemVisibilityEnum;
	publicSlug?: string | null;
	autoIncludeInventory: boolean;
	/** Pinned items (what is configured), not the automatic overflow. */
	pinnedCount: number;
	fixtureCount: number;
	billing: ListShowroomsItemBilling;
	placements: Array<CreateShowroomPlacementResponseDataPlacements>;
	createdAt: string;
}
export enum ListShowroomsItemVisibilityEnum {
	Private = 'private',
	Unlisted = 'unlisted',
	Public = 'public'
}
export function ListShowroomsItemFromJSON(json: any): ListShowroomsItem {
	return ListShowroomsItemFromJSONTyped(json, false);
}
export function ListShowroomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'position': json['position'],
		'visibility': json['visibility'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'autoIncludeInventory': json['autoIncludeInventory'],
		'pinnedCount': json['pinnedCount'],
		'fixtureCount': json['fixtureCount'],
		'billing': ListShowroomsItemBillingFromJSON(json['billing']),
		'placements': ((json['placements'] as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsFromJSON)),
		'createdAt': json['createdAt'],
	};
}
export function ListShowroomsItemToJSON(value?: ListShowroomsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'position': value.position,
		'visibility': value.visibility,
		'publicSlug': value.publicSlug,
		'autoIncludeInventory': value.autoIncludeInventory,
		'pinnedCount': value.pinnedCount,
		'fixtureCount': value.fixtureCount,
		'billing': ListShowroomsItemBillingToJSON(value.billing),
		'placements': ((value.placements as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsToJSON)),
		'createdAt': value.createdAt,
	};
}
