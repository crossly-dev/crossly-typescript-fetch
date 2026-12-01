export interface ListWeb3StoreWalletBalancesItemNative {
	chain: string;
	symbol: string;
	decimals: number;
	/** Base units as a decimal string; null when the chain could not be read in time. */
	amount?: string | null;
}
export function ListWeb3StoreWalletBalancesItemNativeFromJSON(json: any): ListWeb3StoreWalletBalancesItemNative {
	return ListWeb3StoreWalletBalancesItemNativeFromJSONTyped(json, false);
}
export function ListWeb3StoreWalletBalancesItemNativeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletBalancesItemNative {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'symbol': json['symbol'],
		'decimals': json['decimals'],
		'amount': json['amount'] ?? undefined,
	};
}
export function ListWeb3StoreWalletBalancesItemNativeToJSON(value?: ListWeb3StoreWalletBalancesItemNative | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'symbol': value.symbol,
		'decimals': value.decimals,
		'amount': value.amount,
	};
}
