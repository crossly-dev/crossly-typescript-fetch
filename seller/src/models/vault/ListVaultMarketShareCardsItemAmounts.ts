/** Only when the owner turned amounts on. */
export interface ListVaultMarketShareCardsItemAmounts {
	fillCents?: number | null;
	exitCents?: number | null;
	valueCents?: number | null;
	pnlCents?: number | null;
}
export function ListVaultMarketShareCardsItemAmountsFromJSON(json: any): ListVaultMarketShareCardsItemAmounts {
	return ListVaultMarketShareCardsItemAmountsFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemAmountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemAmounts {
	if (json == null) return json;
	return {
		'fillCents': json['fillCents'] ?? undefined,
		'exitCents': json['exitCents'] ?? undefined,
		'valueCents': json['valueCents'] ?? undefined,
		'pnlCents': json['pnlCents'] ?? undefined,
	};
}
export function ListVaultMarketShareCardsItemAmountsToJSON(value?: ListVaultMarketShareCardsItemAmounts | null): any {
	if (value == null) return value;
	return {
		'fillCents': value.fillCents,
		'exitCents': value.exitCents,
		'valueCents': value.valueCents,
		'pnlCents': value.pnlCents,
	};
}
