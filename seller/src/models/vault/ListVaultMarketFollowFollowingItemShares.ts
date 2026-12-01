export interface ListVaultMarketFollowFollowingItemShares {
	buys: boolean;
	deposits: boolean;
	sales: boolean;
	hallLoans: boolean;
	orders: boolean;
}
export function ListVaultMarketFollowFollowingItemSharesFromJSON(json: any): ListVaultMarketFollowFollowingItemShares {
	return ListVaultMarketFollowFollowingItemSharesFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFollowingItemSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingItemShares {
	if (json == null) return json;
	return {
		'buys': json['buys'],
		'deposits': json['deposits'],
		'sales': json['sales'],
		'hallLoans': json['hallLoans'],
		'orders': json['orders'],
	};
}
export function ListVaultMarketFollowFollowingItemSharesToJSON(value?: ListVaultMarketFollowFollowingItemShares | null): any {
	if (value == null) return value;
	return {
		'buys': value.buys,
		'deposits': value.deposits,
		'sales': value.sales,
		'hallLoans': value.hallLoans,
		'orders': value.orders,
	};
}
