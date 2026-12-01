import { ListVaultMarketFollowFollowingItemPerson, ListVaultMarketFollowFollowingItemPersonFromJSON, ListVaultMarketFollowFollowingItemPersonToJSON } from './ListVaultMarketFollowFollowingItemPerson.ts';
import { ListVaultMarketFollowFollowingItemShares, ListVaultMarketFollowFollowingItemSharesFromJSON, ListVaultMarketFollowFollowingItemSharesToJSON } from './ListVaultMarketFollowFollowingItemShares.ts';
export interface ListVaultMarketFollowFollowingItem {
	person: ListVaultMarketFollowFollowingItemPerson;
	since?: string | null;
	shares: ListVaultMarketFollowFollowingItemShares;
	copyWatching: boolean;
}
export function ListVaultMarketFollowFollowingItemFromJSON(json: any): ListVaultMarketFollowFollowingItem {
	return ListVaultMarketFollowFollowingItemFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFollowingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingItem {
	if (json == null) return json;
	return {
		'person': ListVaultMarketFollowFollowingItemPersonFromJSON(json['person']),
		'since': json['since'] ?? undefined,
		'shares': ListVaultMarketFollowFollowingItemSharesFromJSON(json['shares']),
		'copyWatching': json['copyWatching'],
	};
}
export function ListVaultMarketFollowFollowingItemToJSON(value?: ListVaultMarketFollowFollowingItem | null): any {
	if (value == null) return value;
	return {
		'person': ListVaultMarketFollowFollowingItemPersonToJSON(value.person),
		'since': value.since,
		'shares': ListVaultMarketFollowFollowingItemSharesToJSON(value.shares),
		'copyWatching': value.copyWatching,
	};
}
