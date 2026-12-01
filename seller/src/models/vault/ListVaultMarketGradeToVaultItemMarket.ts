/** From the book only: the mark and the best bid for the unit's grade. */
export interface ListVaultMarketGradeToVaultItemMarket {
	markCents?: number | null;
	bestBidCents?: number | null;
	notes: Array<string>;
}
export function ListVaultMarketGradeToVaultItemMarketFromJSON(json: any): ListVaultMarketGradeToVaultItemMarket {
	return ListVaultMarketGradeToVaultItemMarketFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemMarket {
	if (json == null) return json;
	return {
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'notes': json['notes'],
	};
}
export function ListVaultMarketGradeToVaultItemMarketToJSON(value?: ListVaultMarketGradeToVaultItemMarket | null): any {
	if (value == null) return value;
	return {
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'notes': value.notes,
	};
}
