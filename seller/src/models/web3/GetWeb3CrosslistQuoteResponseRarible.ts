/** Rarible takes its own signed order (POST /api/shop/web3/rarible/draft, then /listings). */
export interface GetWeb3CrosslistQuoteResponseRarible {
	available: boolean;
	reason?: string | null;
	protocolFeeBps?: number | null;
}
export function GetWeb3CrosslistQuoteResponseRaribleFromJSON(json: any): GetWeb3CrosslistQuoteResponseRarible {
	return GetWeb3CrosslistQuoteResponseRaribleFromJSONTyped(json, false);
}
export function GetWeb3CrosslistQuoteResponseRaribleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseRarible {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'protocolFeeBps': json['protocolFeeBps'] ?? undefined,
	};
}
export function GetWeb3CrosslistQuoteResponseRaribleToJSON(value?: GetWeb3CrosslistQuoteResponseRarible | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'protocolFeeBps': value.protocolFeeBps,
	};
}
