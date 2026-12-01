export interface ListAutomationSharingSchedulesItemConfigFilters {
	priceMinCents?: number | null;
	priceMaxCents?: number | null;
	minAgeDays?: number | null;
	maxAgeDays?: number | null;
	category?: string | null;
}
export function ListAutomationSharingSchedulesItemConfigFiltersFromJSON(json: any): ListAutomationSharingSchedulesItemConfigFilters {
	return ListAutomationSharingSchedulesItemConfigFiltersFromJSONTyped(json, false);
}
export function ListAutomationSharingSchedulesItemConfigFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingSchedulesItemConfigFilters {
	if (json == null) return json;
	return {
		'priceMinCents': json['priceMinCents'] ?? undefined,
		'priceMaxCents': json['priceMaxCents'] ?? undefined,
		'minAgeDays': json['minAgeDays'] ?? undefined,
		'maxAgeDays': json['maxAgeDays'] ?? undefined,
		'category': json['category'] ?? undefined,
	};
}
export function ListAutomationSharingSchedulesItemConfigFiltersToJSON(value?: ListAutomationSharingSchedulesItemConfigFilters | null): any {
	if (value == null) return value;
	return {
		'priceMinCents': value.priceMinCents,
		'priceMaxCents': value.priceMaxCents,
		'minAgeDays': value.minAgeDays,
		'maxAgeDays': value.maxAgeDays,
		'category': value.category,
	};
}
