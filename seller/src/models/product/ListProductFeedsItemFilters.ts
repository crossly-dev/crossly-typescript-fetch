import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductFeedsItemFiltersConditionsItem,
  ListProductFeedsItemFiltersConditionsItemFromJSON,
  ListProductFeedsItemFiltersConditionsItemFromJSONTyped,
  ListProductFeedsItemFiltersConditionsItemToJSON,
} from './ListProductFeedsItemFiltersConditionsItem.ts';
import {
  ListProductFeedsItemFiltersStatusesItem,
  ListProductFeedsItemFiltersStatusesItemFromJSON,
  ListProductFeedsItemFiltersStatusesItemFromJSONTyped,
  ListProductFeedsItemFiltersStatusesItemToJSON,
} from './ListProductFeedsItemFiltersStatusesItem.ts';

export interface ListProductFeedsItemFilters {
  /**
   * Only listings in one of these categories, at ANY level (main, sub or leaf name).
   */
  includeCategories?: Array<string> | null;
  /**
   * Never listings in one of these categories, at any level.
   */
  excludeCategories?: Array<string> | null;
  /**
   * Only these brands.
   */
  includeBrands?: Array<string> | null;
  /**
   * Never these brands.
   */
  excludeBrands?: Array<string> | null;
  /**
   * Only listings carrying at least one of these tags.
   */
  includeTags?: Array<string> | null;
  /**
   * Never listings carrying any of these tags.
   */
  excludeTags?: Array<string> | null;
  /**
   * Only these listings (listing ids).
   */
  includeListingIds?: Array<string> | null;
  /**
   * Never these listings (listing ids) — the per-item "leave out" switch.
   */
  excludeListingIds?: Array<string> | null;
  /**
   * Price floor in the FEED's currency (settings.currency, USD when unset), on the shop price.
   */
  minPrice?: number | null;
  /**
   * Price ceiling in the feed's currency.
   */
  maxPrice?: number | null;
  /**
   * Keep listings with no stock as availability=out_of_stock (default true). Off drops them.
   */
  includeOutOfStock?: boolean | null;
  /**
   * Only listings with at least this many in stock (0/absent = no floor).
   */
  minQuantity?: number | null;
  /**
   * Stock / sale status: empty = all. `on_sale` = a storefront sale is running on it.
   */
  statuses?: Array<ListProductFeedsItemFiltersStatusesItem> | null;
  /**
   * Item condition as the channels read it: empty = all.
   */
  conditions?: Array<ListProductFeedsItemFiltersConditionsItem> | null;
  /**
   * Only listings ALSO live on one of these marketplaces (platform ids, e.g. 'ebay').
   */
  onPlatforms?: Array<string> | null;
  /**
   * Never listings live on any of these marketplaces.
   */
  notOnPlatforms?: Array<string> | null;
  /**
   * Only listings put on the storefront in the last N days (new arrivals).
   */
  listedWithinDays?: number | null;
}

export function ListProductFeedsItemFiltersFromJSON(json: any): ListProductFeedsItemFilters {
  return ListProductFeedsItemFiltersFromJSONTyped(json, false);
}

export function ListProductFeedsItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'includeCategories': !exists(json, 'includeCategories') ? undefined : json['includeCategories'],
    'excludeCategories': !exists(json, 'excludeCategories') ? undefined : json['excludeCategories'],
    'includeBrands': !exists(json, 'includeBrands') ? undefined : json['includeBrands'],
    'excludeBrands': !exists(json, 'excludeBrands') ? undefined : json['excludeBrands'],
    'includeTags': !exists(json, 'includeTags') ? undefined : json['includeTags'],
    'excludeTags': !exists(json, 'excludeTags') ? undefined : json['excludeTags'],
    'includeListingIds': !exists(json, 'includeListingIds') ? undefined : json['includeListingIds'],
    'excludeListingIds': !exists(json, 'excludeListingIds') ? undefined : json['excludeListingIds'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'includeOutOfStock': !exists(json, 'includeOutOfStock') ? undefined : json['includeOutOfStock'],
    'minQuantity': !exists(json, 'minQuantity') ? undefined : json['minQuantity'],
    'statuses': !exists(json, 'statuses') ? undefined : (json['statuses'] === null ? null : (json['statuses'] as Array<any>).map(ListProductFeedsItemFiltersStatusesItemFromJSON)),
    'conditions': !exists(json, 'conditions') ? undefined : (json['conditions'] === null ? null : (json['conditions'] as Array<any>).map(ListProductFeedsItemFiltersConditionsItemFromJSON)),
    'onPlatforms': !exists(json, 'onPlatforms') ? undefined : json['onPlatforms'],
    'notOnPlatforms': !exists(json, 'notOnPlatforms') ? undefined : json['notOnPlatforms'],
    'listedWithinDays': !exists(json, 'listedWithinDays') ? undefined : json['listedWithinDays'],
  };
}

export function ListProductFeedsItemFiltersToJSON(value?: ListProductFeedsItemFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

