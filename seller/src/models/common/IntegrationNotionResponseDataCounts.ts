/** Rows mirrored in each database after the last sync. */
export interface IntegrationNotionResponseDataCounts {
	sales?: number | null;
	listings?: number | null;
	inventory?: number | null;
}
export function IntegrationNotionResponseDataCountsFromJSON(json: any): IntegrationNotionResponseDataCounts {
	return IntegrationNotionResponseDataCountsFromJSONTyped(json, false);
}
export function IntegrationNotionResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataCounts {
	if (json == null) return json;
	return {
		'sales': json['sales'] ?? undefined,
		'listings': json['listings'] ?? undefined,
		'inventory': json['inventory'] ?? undefined,
	};
}
export function IntegrationNotionResponseDataCountsToJSON(value?: IntegrationNotionResponseDataCounts | null): any {
	if (value == null) return value;
	return {
		'sales': value.sales,
		'listings': value.listings,
		'inventory': value.inventory,
	};
}
