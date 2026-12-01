import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkDeleteRequestFilters,
  CreateListingBulkDeleteRequestFiltersFromJSON,
  CreateListingBulkDeleteRequestFiltersFromJSONTyped,
  CreateListingBulkDeleteRequestFiltersToJSON,
} from './CreateListingBulkDeleteRequestFilters.ts';
import {
  CreateListingBulkUpdatePreviewRequestUpdates,
  CreateListingBulkUpdatePreviewRequestUpdatesFromJSON,
  CreateListingBulkUpdatePreviewRequestUpdatesFromJSONTyped,
  CreateListingBulkUpdatePreviewRequestUpdatesToJSON,
} from './CreateListingBulkUpdatePreviewRequestUpdates.ts';

export interface CreateListingBulkUpdatePreviewRequest {
  listingIds: Array<string>;
  updates: CreateListingBulkUpdatePreviewRequestUpdates;
  /**
   * bulk-hard-delete only: also delete listings that are NOT archived/sold.
   * They stay live on the marketplaces (delete never delists — archive does)
   * and Crossly stops tracking them. Without it, such a request 409s with
   * the counts a confirmation needs.
   */
  allowLive?: boolean;
  /**
   * bulk-hard-delete only: return the counts (found / live / per
   * marketplace) without deleting — what the confirmation dialog shows.
   */
  dryRun?: boolean;
  filters?: CreateListingBulkDeleteRequestFilters;
}

export function CreateListingBulkUpdatePreviewRequestFromJSON(json: any): CreateListingBulkUpdatePreviewRequest {
  return CreateListingBulkUpdatePreviewRequestFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'updates': CreateListingBulkUpdatePreviewRequestUpdatesFromJSON(json['updates']),
    'allowLive': !exists(json, 'allowLive') ? undefined : json['allowLive'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
    'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
  };
}

export function CreateListingBulkUpdatePreviewRequestToJSON(value?: CreateListingBulkUpdatePreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'updates': CreateListingBulkUpdatePreviewRequestUpdatesToJSON(value.updates),
    'allowLive': value.allowLive,
    'dryRun': value.dryRun,
    'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
  };
}

