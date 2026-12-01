/** EVM: the Seaport book (needs the fee recipient). Solana: Crossly's Auction House (needs the house); `pnft` = it can settle programmable NFTs. */
export interface GetWeb3CrosslistQuoteResponseCrossly {
	available: boolean;
	feeRecipient?: string | null;
	feeBps: number;
	pnft?: boolean | null;
}
export function GetWeb3CrosslistQuoteResponseCrosslyFromJSON(json: any): GetWeb3CrosslistQuoteResponseCrossly {
	return GetWeb3CrosslistQuoteResponseCrosslyFromJSONTyped(json, false);
}
export function GetWeb3CrosslistQuoteResponseCrosslyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseCrossly {
	if (json == null) return json;
	return {
		'available': json['available'],
		'feeRecipient': json['feeRecipient'] ?? undefined,
		'feeBps': json['feeBps'],
		'pnft': json['pnft'] ?? undefined,
	};
}
export function GetWeb3CrosslistQuoteResponseCrosslyToJSON(value?: GetWeb3CrosslistQuoteResponseCrossly | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'feeRecipient': value.feeRecipient,
		'feeBps': value.feeBps,
		'pnft': value.pnft,
	};
}
