import { ListVaultMarketWorldCohostsItemCreator, ListVaultMarketWorldCohostsItemCreatorFromJSON, ListVaultMarketWorldCohostsItemCreatorToJSON } from './ListVaultMarketWorldCohostsItemCreator.ts';
export interface ListVaultMarketWorldCreatorRoomsItem {
	slug: string;
	presenceSlug: string;
	title: string;
	blurb?: string | null;
	creator: ListVaultMarketWorldCohostsItemCreator;
	worldHref: string;
	disclosure: string;
}
export function ListVaultMarketWorldCreatorRoomsItemFromJSON(json: any): ListVaultMarketWorldCreatorRoomsItem {
	return ListVaultMarketWorldCreatorRoomsItemFromJSONTyped(json, false);
}
export function ListVaultMarketWorldCreatorRoomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCreatorRoomsItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'presenceSlug': json['presenceSlug'],
		'title': json['title'],
		'blurb': json['blurb'] ?? undefined,
		'creator': ListVaultMarketWorldCohostsItemCreatorFromJSON(json['creator']),
		'worldHref': json['worldHref'],
		'disclosure': json['disclosure'],
	};
}
export function ListVaultMarketWorldCreatorRoomsItemToJSON(value?: ListVaultMarketWorldCreatorRoomsItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'presenceSlug': value.presenceSlug,
		'title': value.title,
		'blurb': value.blurb,
		'creator': ListVaultMarketWorldCohostsItemCreatorToJSON(value.creator),
		'worldHref': value.worldHref,
		'disclosure': value.disclosure,
	};
}
