export interface ListWeb3WatchlistItemLastSale {
	priceWei?: string | null;
	at: string;
}
export function ListWeb3WatchlistItemLastSaleFromJSON(json: any): ListWeb3WatchlistItemLastSale {
	return ListWeb3WatchlistItemLastSaleFromJSONTyped(json, false);
}
export function ListWeb3WatchlistItemLastSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistItemLastSale {
	if (json == null) return json;
	return {
		'priceWei': json['priceWei'] ?? undefined,
		'at': json['at'],
	};
}
export function ListWeb3WatchlistItemLastSaleToJSON(value?: ListWeb3WatchlistItemLastSale | null): any {
	if (value == null) return value;
	return {
		'priceWei': value.priceWei,
		'at': value.at,
	};
}
