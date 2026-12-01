import { exists } from '../../runtime.ts';
import { CreateProductFeedRequestFiltersConditionsItem, CreateProductFeedRequestFiltersConditionsItemFromJSON, CreateProductFeedRequestFiltersConditionsItemToJSON } from './CreateProductFeedRequestFiltersConditionsItem.ts';
import { CreateProductFeedRequestFiltersStatusesItem, CreateProductFeedRequestFiltersStatusesItemFromJSON, CreateProductFeedRequestFiltersStatusesItemToJSON } from './CreateProductFeedRequestFiltersStatusesItem.ts';
export interface CreateProductFeedRequestFilters {
	includeCategories?: Array<string>;
	excludeCategories?: Array<string>;
	includeBrands?: Array<string>;
	excludeBrands?: Array<string>;
	includeTags?: Array<string>;
	excludeTags?: Array<string>;
	includeListingIds?: Array<string>;
	excludeListingIds?: Array<string>;
	minPrice?: number;
	maxPrice?: number;
	includeOutOfStock?: boolean;
	minQuantity?: number;
	statuses?: Array<CreateProductFeedRequestFiltersStatusesItem>;
	conditions?: Array<CreateProductFeedRequestFiltersConditionsItem>;
	onPlatforms?: Array<string>;
	notOnPlatforms?: Array<string>;
	listedWithinDays?: number;
}
export function CreateProductFeedRequestFiltersFromJSON(json: any): CreateProductFeedRequestFilters {
	return CreateProductFeedRequestFiltersFromJSONTyped(json, false);
}
export function CreateProductFeedRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestFilters {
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
		'statuses': !exists(json, 'statuses') ? undefined : ((json['statuses'] as Array<any>).map(CreateProductFeedRequestFiltersStatusesItemFromJSON)),
		'conditions': !exists(json, 'conditions') ? undefined : ((json['conditions'] as Array<any>).map(CreateProductFeedRequestFiltersConditionsItemFromJSON)),
		'onPlatforms': json['onPlatforms'] ?? undefined,
		'notOnPlatforms': json['notOnPlatforms'] ?? undefined,
		'listedWithinDays': json['listedWithinDays'] ?? undefined,
	};
}
export function CreateProductFeedRequestFiltersToJSON(value?: CreateProductFeedRequestFilters | null): any {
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
		'statuses': value.statuses === undefined ? undefined : ((value.statuses as Array<any>).map(CreateProductFeedRequestFiltersStatusesItemToJSON)),
		'conditions': value.conditions === undefined ? undefined : ((value.conditions as Array<any>).map(CreateProductFeedRequestFiltersConditionsItemToJSON)),
		'onPlatforms': value.onPlatforms,
		'notOnPlatforms': value.notOnPlatforms,
		'listedWithinDays': value.listedWithinDays,
	};
}
