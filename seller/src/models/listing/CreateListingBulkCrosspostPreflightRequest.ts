import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkDeleteRequestFilters,
  CreateListingBulkDeleteRequestFiltersFromJSON,
  CreateListingBulkDeleteRequestFiltersFromJSONTyped,
  CreateListingBulkDeleteRequestFiltersToJSON,
} from './CreateListingBulkDeleteRequestFilters.ts';

export interface CreateListingBulkCrosspostPreflightRequest {
  listingIds: Array<string>;
  filters?: CreateListingBulkDeleteRequestFilters;
  /**
   * The marketplaces to check; omitted = every marketplace the seller has an account on.
   */
  platforms?: Array<string>;
}

export function CreateListingBulkCrosspostPreflightRequestFromJSON(json: any): CreateListingBulkCrosspostPreflightRequest {
  return CreateListingBulkCrosspostPreflightRequestFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
  };
}

export function CreateListingBulkCrosspostPreflightRequestToJSON(value?: CreateListingBulkCrosspostPreflightRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
    'platforms': value.platforms,
  };
}

