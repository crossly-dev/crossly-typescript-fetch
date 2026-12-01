export interface GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
	tier: GetVaultMarketVaultSuggestionItemResponseSuggestionMarketTierEnum;
	tierLabel: string;
	markCents?: number | null;
	markQuality: string;
	bestBidCents?: number | null;
	bestAskCents?: number | null;
	spreadBps?: number | null;
}
export enum GetVaultMarketVaultSuggestionItemResponseSuggestionMarketTierEnum {
	C = 'C',
	A = 'A',
	B = 'B',
	D = 'D'
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
	return GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSONTyped(json, false);
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionMarket {
	if (json == null) return json;
	return {
		'tier': json['tier'],
		'tierLabel': json['tierLabel'],
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'bestAskCents': json['bestAskCents'] ?? undefined,
		'spreadBps': json['spreadBps'] ?? undefined,
	};
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionMarketToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionMarket | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'tierLabel': value.tierLabel,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
		'spreadBps': value.spreadBps,
	};
}
