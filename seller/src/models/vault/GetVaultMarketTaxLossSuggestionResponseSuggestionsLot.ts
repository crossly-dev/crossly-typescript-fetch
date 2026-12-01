export interface GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
	acquiredAt?: string | null;
	how: string;
	basisCents: number;
}
export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSON(json: any): GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
	return GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSONTyped(json, false);
}
export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxLossSuggestionResponseSuggestionsLot {
	if (json == null) return json;
	return {
		'acquiredAt': json['acquiredAt'] ?? undefined,
		'how': json['how'],
		'basisCents': json['basisCents'],
	};
}
export function GetVaultMarketTaxLossSuggestionResponseSuggestionsLotToJSON(value?: GetVaultMarketTaxLossSuggestionResponseSuggestionsLot | null): any {
	if (value == null) return value;
	return {
		'acquiredAt': value.acquiredAt,
		'how': value.how,
		'basisCents': value.basisCents,
	};
}
