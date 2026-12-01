export interface ListOfferRulesItemConfigBands {
	fromCents: number;
	/** Exclusive; null = no upper bound (only the last band). */
	toCents?: number | null;
	discountPercent: number;
}
export function ListOfferRulesItemConfigBandsFromJSON(json: any): ListOfferRulesItemConfigBands {
	return ListOfferRulesItemConfigBandsFromJSONTyped(json, false);
}
export function ListOfferRulesItemConfigBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRulesItemConfigBands {
	if (json == null) return json;
	return {
		'fromCents': json['fromCents'],
		'toCents': json['toCents'] ?? undefined,
		'discountPercent': json['discountPercent'],
	};
}
export function ListOfferRulesItemConfigBandsToJSON(value?: ListOfferRulesItemConfigBands | null): any {
	if (value == null) return value;
	return {
		'fromCents': value.fromCents,
		'toCents': value.toCents,
		'discountPercent': value.discountPercent,
	};
}
