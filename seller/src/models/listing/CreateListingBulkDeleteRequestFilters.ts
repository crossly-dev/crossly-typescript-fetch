/**
 * Optional narrowing filters from the dialog's Advanced section.
 * Applied server-side BEFORE coordinator fan-out.
 */
export interface CreateListingBulkDeleteRequestFilters {
	/**
	 * Listing went live > N days ago anywhere. Uses MIN(listed_at)
	 * across the listing's platform_listings; falls back to
	 * listings.createdAt when there's no platform_listing yet.
	 */
	listedMoreThanDays?: number;
	/**
	 * No sale in the last N days. Joins against the sales table on
	 * inventory_item_id. "Never sold" passes.
	 */
	noSaleDays?: number;
	/** Effective price (listings.price → inventory_items.default_price) ≥ X. */
	priceMin?: number;
	priceMax?: number;
	/**
	 * SUM(platform_listings.views) across all active PLs for the listing
	 * is strictly less than this. Use 1 to catch "zero views".
	 */
	viewsLessThan?: number;
	/** SUM(platform_listings.favorites) strictly less than this. */
	favoritesLessThan?: number;
	/** listings.quantity_available ≤ X. quantity=0 catches OOS items. */
	quantityAvailableLessThanOrEqual?: number;
	/**
	 * Count of distinct active platform_listings for this listing < X.
	 * listedOnLessThan=2 = "only on one platform" (under-crossposted).
	 */
	listedOnLessThan?: number;
	/** Count of distinct active platform_listings ≥ X (over-exposed). */
	listedOnAtLeast?: number;
	/**
	 * Case-insensitive brand contains. Effective brand
	 * (listings.brand → inventory_items.brand).
	 */
	brandContains?: string;
	/**
	 * OR-match: at least one of these labels present on the listing's
	 * inventory_item.labels array.
	 */
	hasAnyLabels?: Array<string>;
	/** NONE of these labels present. */
	hasNoneLabels?: Array<string>;
	/** Effective condition exactly matches (e.g. 'used', 'new_with_tags'). */
	condition?: string;
}
export function CreateListingBulkDeleteRequestFiltersFromJSON(json: any): CreateListingBulkDeleteRequestFilters {
	return CreateListingBulkDeleteRequestFiltersFromJSONTyped(json, false);
}
export function CreateListingBulkDeleteRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDeleteRequestFilters {
	if (json == null) return json;
	return {
		'listedMoreThanDays': json['listedMoreThanDays'] ?? undefined,
		'noSaleDays': json['noSaleDays'] ?? undefined,
		'priceMin': json['priceMin'] ?? undefined,
		'priceMax': json['priceMax'] ?? undefined,
		'viewsLessThan': json['viewsLessThan'] ?? undefined,
		'favoritesLessThan': json['favoritesLessThan'] ?? undefined,
		'quantityAvailableLessThanOrEqual': json['quantityAvailableLessThanOrEqual'] ?? undefined,
		'listedOnLessThan': json['listedOnLessThan'] ?? undefined,
		'listedOnAtLeast': json['listedOnAtLeast'] ?? undefined,
		'brandContains': json['brandContains'] ?? undefined,
		'hasAnyLabels': json['hasAnyLabels'] ?? undefined,
		'hasNoneLabels': json['hasNoneLabels'] ?? undefined,
		'condition': json['condition'] ?? undefined,
	};
}
export function CreateListingBulkDeleteRequestFiltersToJSON(value?: CreateListingBulkDeleteRequestFilters | null): any {
	if (value == null) return value;
	return {
		'listedMoreThanDays': value.listedMoreThanDays,
		'noSaleDays': value.noSaleDays,
		'priceMin': value.priceMin,
		'priceMax': value.priceMax,
		'viewsLessThan': value.viewsLessThan,
		'favoritesLessThan': value.favoritesLessThan,
		'quantityAvailableLessThanOrEqual': value.quantityAvailableLessThanOrEqual,
		'listedOnLessThan': value.listedOnLessThan,
		'listedOnAtLeast': value.listedOnAtLeast,
		'brandContains': value.brandContains,
		'hasAnyLabels': value.hasAnyLabels,
		'hasNoneLabels': value.hasNoneLabels,
		'condition': value.condition,
	};
}
