import { exists } from '../../runtime.ts';
import { CreateListingBulkDeleteRequestFilters, CreateListingBulkDeleteRequestFiltersFromJSON, CreateListingBulkDeleteRequestFiltersToJSON } from './CreateListingBulkDeleteRequestFilters.ts';
export interface CreateListingBulkDeleteRequest {
	listingIds: Array<string>;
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
export function CreateListingBulkDeleteRequestFromJSON(json: any): CreateListingBulkDeleteRequest {
	return CreateListingBulkDeleteRequestFromJSONTyped(json, false);
}
export function CreateListingBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDeleteRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'allowLive': json['allowLive'] ?? undefined,
		'dryRun': json['dryRun'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
	};
}
export function CreateListingBulkDeleteRequestToJSON(value?: CreateListingBulkDeleteRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'allowLive': value.allowLive,
		'dryRun': value.dryRun,
		'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
	};
}
