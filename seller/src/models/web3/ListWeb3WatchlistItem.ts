import { exists } from '../../runtime.ts';
import { GetWeb3CollectionItemResponseItemsListing, GetWeb3CollectionItemResponseItemsListingFromJSON, GetWeb3CollectionItemResponseItemsListingToJSON } from './GetWeb3CollectionItemResponseItemsListing.ts';
import { ListWeb3WatchlistItemCollection, ListWeb3WatchlistItemCollectionFromJSON, ListWeb3WatchlistItemCollectionToJSON } from './ListWeb3WatchlistItemCollection.ts';
import { ListWeb3WatchlistItemLastSale, ListWeb3WatchlistItemLastSaleFromJSON, ListWeb3WatchlistItemLastSaleToJSON } from './ListWeb3WatchlistItemLastSale.ts';
export interface ListWeb3WatchlistItem {
	chain: string;
	contract: string;
	tokenId: string;
	favoritedAt: string;
	name?: string | null;
	imageUrl?: string | null;
	collection: ListWeb3WatchlistItemCollection;
	listing?: GetWeb3CollectionItemResponseItemsListing | null;
	lastSale?: ListWeb3WatchlistItemLastSale | null;
}
export function ListWeb3WatchlistItemFromJSON(json: any): ListWeb3WatchlistItem {
	return ListWeb3WatchlistItemFromJSONTyped(json, false);
}
export function ListWeb3WatchlistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'favoritedAt': json['favoritedAt'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'collection': ListWeb3WatchlistItemCollectionFromJSON(json['collection']),
		'listing': !exists(json, 'listing') ? undefined : GetWeb3CollectionItemResponseItemsListingFromJSON(json['listing']),
		'lastSale': !exists(json, 'lastSale') ? undefined : ListWeb3WatchlistItemLastSaleFromJSON(json['lastSale']),
	};
}
export function ListWeb3WatchlistItemToJSON(value?: ListWeb3WatchlistItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'favoritedAt': value.favoritedAt,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'collection': ListWeb3WatchlistItemCollectionToJSON(value.collection),
		'listing': GetWeb3CollectionItemResponseItemsListingToJSON(value.listing),
		'lastSale': ListWeb3WatchlistItemLastSaleToJSON(value.lastSale),
	};
}
