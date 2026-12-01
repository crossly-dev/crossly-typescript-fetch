import { exists } from '../../runtime.ts';
import { CreateListingBulkDeleteRequestFilters, CreateListingBulkDeleteRequestFiltersFromJSON, CreateListingBulkDeleteRequestFiltersToJSON } from './CreateListingBulkDeleteRequestFilters.ts';
export interface CreateListingBulkRelistRequest {
	listingIds: Array<string>;
	platforms?: Array<string>;
	/**
	 * Same opt-in escape hatch as CrosspostInputSchema — confirms the
	 * seller accepts eBay's per-listing overage fee for the listings
	 * past the free tier. The server returns 402 with details when
	 * the guard would block.
	 */
	confirmOverFreeQuota?: boolean;
	filters?: CreateListingBulkDeleteRequestFilters;
}
export function CreateListingBulkRelistRequestFromJSON(json: any): CreateListingBulkRelistRequest {
	return CreateListingBulkRelistRequestFromJSONTyped(json, false);
}
export function CreateListingBulkRelistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkRelistRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'platforms': json['platforms'] ?? undefined,
		'confirmOverFreeQuota': json['confirmOverFreeQuota'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
	};
}
export function CreateListingBulkRelistRequestToJSON(value?: CreateListingBulkRelistRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'platforms': value.platforms,
		'confirmOverFreeQuota': value.confirmOverFreeQuota,
		'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
	};
}
