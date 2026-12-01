export interface ListMarketplaceAdRulesItemFilters {
	/** Listed on the marketplace at least this many days. */
	minDaysListed?: number | null;
	/** The master listing's category contains this text (case-insensitive). */
	category?: string | null;
	priceMinCents?: number | null;
	priceMaxCents?: number | null;
	/** The listing carries at least one of these labels (its tags). */
	labels?: Array<string> | null;
}
export function ListMarketplaceAdRulesItemFiltersFromJSON(json: any): ListMarketplaceAdRulesItemFilters {
	return ListMarketplaceAdRulesItemFiltersFromJSONTyped(json, false);
}
export function ListMarketplaceAdRulesItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesItemFilters {
	if (json == null) return json;
	return {
		'minDaysListed': json['minDaysListed'] ?? undefined,
		'category': json['category'] ?? undefined,
		'priceMinCents': json['priceMinCents'] ?? undefined,
		'priceMaxCents': json['priceMaxCents'] ?? undefined,
		'labels': json['labels'] ?? undefined,
	};
}
export function ListMarketplaceAdRulesItemFiltersToJSON(value?: ListMarketplaceAdRulesItemFilters | null): any {
	if (value == null) return value;
	return {
		'minDaysListed': value.minDaysListed,
		'category': value.category,
		'priceMinCents': value.priceMinCents,
		'priceMaxCents': value.priceMaxCents,
		'labels': value.labels,
	};
}
