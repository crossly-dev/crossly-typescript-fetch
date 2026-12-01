/** Rows in each table of the project after the last sync. */
export interface GetIntegrationSupabaseResponseDataCounts {
	sales?: number | null;
	listings?: number | null;
	orders?: number | null;
	inventoryItems?: number | null;
	platformListings?: number | null;
}
export function GetIntegrationSupabaseResponseDataCountsFromJSON(json: any): GetIntegrationSupabaseResponseDataCounts {
	return GetIntegrationSupabaseResponseDataCountsFromJSONTyped(json, false);
}
export function GetIntegrationSupabaseResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponseDataCounts {
	if (json == null) return json;
	return {
		'sales': json['sales'] ?? undefined,
		'listings': json['listings'] ?? undefined,
		'orders': json['orders'] ?? undefined,
		'inventoryItems': json['inventory_items'] ?? undefined,
		'platformListings': json['platform_listings'] ?? undefined,
	};
}
export function GetIntegrationSupabaseResponseDataCountsToJSON(value?: GetIntegrationSupabaseResponseDataCounts | null): any {
	if (value == null) return value;
	return {
		'sales': value.sales,
		'listings': value.listings,
		'orders': value.orders,
		'inventory_items': value.inventoryItems,
		'platform_listings': value.platformListings,
	};
}
