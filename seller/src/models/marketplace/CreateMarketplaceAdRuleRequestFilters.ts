export interface CreateMarketplaceAdRuleRequestFilters {
	minDaysListed?: number;
	category?: string;
	priceMinCents?: number;
	priceMaxCents?: number;
	labels?: Array<string>;
}
export function CreateMarketplaceAdRuleRequestFiltersFromJSON(json: any): CreateMarketplaceAdRuleRequestFilters {
	return CreateMarketplaceAdRuleRequestFiltersFromJSONTyped(json, false);
}
export function CreateMarketplaceAdRuleRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRequestFilters {
	if (json == null) return json;
	return {
		'minDaysListed': json['minDaysListed'] ?? undefined,
		'category': json['category'] ?? undefined,
		'priceMinCents': json['priceMinCents'] ?? undefined,
		'priceMaxCents': json['priceMaxCents'] ?? undefined,
		'labels': json['labels'] ?? undefined,
	};
}
export function CreateMarketplaceAdRuleRequestFiltersToJSON(value?: CreateMarketplaceAdRuleRequestFilters | null): any {
	if (value == null) return value;
	return {
		'minDaysListed': value.minDaysListed,
		'category': value.category,
		'priceMinCents': value.priceMinCents,
		'priceMaxCents': value.priceMaxCents,
		'labels': value.labels,
	};
}
