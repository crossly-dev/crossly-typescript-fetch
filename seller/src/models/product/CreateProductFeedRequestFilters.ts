import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductFeedRequestFiltersConditionsItem,
  CreateProductFeedRequestFiltersConditionsItemFromJSON,
  CreateProductFeedRequestFiltersConditionsItemFromJSONTyped,
  CreateProductFeedRequestFiltersConditionsItemToJSON,
} from './CreateProductFeedRequestFiltersConditionsItem.ts';
import {
  CreateProductFeedRequestFiltersStatusesItem,
  CreateProductFeedRequestFiltersStatusesItemFromJSON,
  CreateProductFeedRequestFiltersStatusesItemFromJSONTyped,
  CreateProductFeedRequestFiltersStatusesItemToJSON,
} from './CreateProductFeedRequestFiltersStatusesItem.ts';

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
    'statuses': !exists(json, 'statuses') ? undefined : ((json['statuses'] as Array<any>).map(CreateProductFeedRequestFiltersStatusesItemFromJSON)),
    'conditions': !exists(json, 'conditions') ? undefined : ((json['conditions'] as Array<any>).map(CreateProductFeedRequestFiltersConditionsItemFromJSON)),
    'onPlatforms': !exists(json, 'onPlatforms') ? undefined : json['onPlatforms'],
    'notOnPlatforms': !exists(json, 'notOnPlatforms') ? undefined : json['notOnPlatforms'],
    'listedWithinDays': !exists(json, 'listedWithinDays') ? undefined : json['listedWithinDays'],
  };
}

export function CreateProductFeedRequestFiltersToJSON(value?: CreateProductFeedRequestFilters | null): any {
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
    'statuses': value.statuses === undefined ? undefined : ((value.statuses as Array<any>).map(CreateProductFeedRequestFiltersStatusesItemToJSON)),
    'conditions': value.conditions === undefined ? undefined : ((value.conditions as Array<any>).map(CreateProductFeedRequestFiltersConditionsItemToJSON)),
    'onPlatforms': value.onPlatforms,
    'notOnPlatforms': value.notOnPlatforms,
    'listedWithinDays': value.listedWithinDays,
  };
}

