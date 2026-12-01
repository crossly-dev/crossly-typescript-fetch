export interface ListVaultMarketShareCardsItemLevel {
	value?: number | null;
	asOf?: string | null;
	quality: string;
	n: number;
	insufficient: boolean;
}
export function ListVaultMarketShareCardsItemLevelFromJSON(json: any): ListVaultMarketShareCardsItemLevel {
	return ListVaultMarketShareCardsItemLevelFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemLevelFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemLevel {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'asOf': json['asOf'] ?? undefined,
		'quality': json['quality'],
		'n': json['n'],
		'insufficient': json['insufficient'],
	};
}
export function ListVaultMarketShareCardsItemLevelToJSON(value?: ListVaultMarketShareCardsItemLevel | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'asOf': value.asOf,
		'quality': value.quality,
		'n': value.n,
		'insufficient': value.insufficient,
	};
}
