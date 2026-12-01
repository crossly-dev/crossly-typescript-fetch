import { exists } from '../../runtime.ts';
import { ListProductFeedsItemFiltersConditionsItem, ListProductFeedsItemFiltersConditionsItemFromJSON, ListProductFeedsItemFiltersConditionsItemToJSON } from './ListProductFeedsItemFiltersConditionsItem.ts';
import { ListProductFeedsItemFiltersStatusesItem, ListProductFeedsItemFiltersStatusesItemFromJSON, ListProductFeedsItemFiltersStatusesItemToJSON } from './ListProductFeedsItemFiltersStatusesItem.ts';
export interface ListProductFeedsItemFilters {
	/** Only listings in one of these categories, at ANY level (main, sub or leaf name). */
	includeCategories?: Array<string> | null;
	/** Never listings in one of these categories, at any level. */
	excludeCategories?: Array<string> | null;
	/** Only these brands. */
	includeBrands?: Array<string> | null;
	/** Never these brands. */
	excludeBrands?: Array<string> | null;
	/** Only listings carrying at least one of these tags. */
	includeTags?: Array<string> | null;
	/** Never listings carrying any of these tags. */
	excludeTags?: Array<string> | null;
	/** Only these listings (listing ids). */
	includeListingIds?: Array<string> | null;
	/** Never these listings (listing ids) — the per-item "leave out" switch. */
	excludeListingIds?: Array<string> | null;
	/** Price floor in the FEED's currency (settings.currency, USD when unset), on the shop price. */
	minPrice?: number | null;
	/** Price ceiling in the feed's currency. */
	maxPrice?: number | null;
	/** Keep listings with no stock as availability=out_of_stock (default true). Off drops them. */
	includeOutOfStock?: boolean | null;
	/** Only listings with at least this many in stock (0/absent = no floor). */
	minQuantity?: number | null;
	/** Stock / sale status: empty = all. `on_sale` = a storefront sale is running on it. */
	statuses?: Array<ListProductFeedsItemFiltersStatusesItem> | null;
	/** Item condition as the channels read it: empty = all. */
	conditions?: Array<ListProductFeedsItemFiltersConditionsItem> | null;
	/** Only listings ALSO live on one of these marketplaces (platform ids, e.g. 'ebay'). */
	onPlatforms?: Array<string> | null;
	/** Never listings live on any of these marketplaces. */
	notOnPlatforms?: Array<string> | null;
	/** Only listings put on the storefront in the last N days (new arrivals). */
	listedWithinDays?: number | null;
}
export function ListProductFeedsItemFiltersFromJSON(json: any): ListProductFeedsItemFilters {
	return ListProductFeedsItemFiltersFromJSONTyped(json, false);
}
export function ListProductFeedsItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFilters {
	if (json == null) return json;
	return {
		'includeCategories': json['includeCategories'] ?? undefined,
		'excludeCategories': json['excludeCategories'] ?? undefined,
		'includeBrands': json['includeBrands'] ?? undefined,
		'excludeBrands': json['excludeBrands'] ?? undefined,
		'includeTags': json['includeTags'] ?? undefined,
		'excludeTags': json['excludeTags'] ?? undefined,
		'includeListingIds': json['includeListingIds'] ?? undefined,
		'excludeListingIds': json['excludeListingIds'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'includeOutOfStock': json['includeOutOfStock'] ?? undefined,
		'minQuantity': json['minQuantity'] ?? undefined,
		'statuses': !exists(json, 'statuses') ? undefined : (json['statuses'] === null ? null : (json['statuses'] as Array<any>).map(ListProductFeedsItemFiltersStatusesItemFromJSON)),
		'conditions': !exists(json, 'conditions') ? undefined : (json['conditions'] === null ? null : (json['conditions'] as Array<any>).map(ListProductFeedsItemFiltersConditionsItemFromJSON)),
		'onPlatforms': json['onPlatforms'] ?? undefined,
		'notOnPlatforms': json['notOnPlatforms'] ?? undefined,
		'listedWithinDays': json['listedWithinDays'] ?? undefined,
	};
}
export function ListProductFeedsItemFiltersToJSON(value?: ListProductFeedsItemFilters | null): any {
	if (value == null) return value;
	return {
		'includeCategories': value.includeCategories,
		'excludeCategories': value.excludeCategories,
		'includeBrands': value.includeBrands,
		'excludeBrands': value.excludeBrands,
		'includeTags': value.includeTags,
		'excludeTags': value.excludeTags,
		'includeListingIds': value.includeListingIds,
		'excludeListingIds': value.excludeListingIds,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
		'includeOutOfStock': value.includeOutOfStock,
		'minQuantity': value.minQuantity,
		'statuses': value.statuses === undefined ? undefined : (value.statuses === null ? null : (value.statuses as Array<any>).map(ListProductFeedsItemFiltersStatusesItemToJSON)),
		'conditions': value.conditions === undefined ? undefined : (value.conditions === null ? null : (value.conditions as Array<any>).map(ListProductFeedsItemFiltersConditionsItemToJSON)),
		'onPlatforms': value.onPlatforms,
		'notOnPlatforms': value.notOnPlatforms,
		'listedWithinDays': value.listedWithinDays,
	};
}
