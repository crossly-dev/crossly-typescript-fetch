import { exists } from '../../runtime.ts';
import { CreateListingBulkDeleteRequestFilters, CreateListingBulkDeleteRequestFiltersFromJSON, CreateListingBulkDeleteRequestFiltersToJSON } from './CreateListingBulkDeleteRequestFilters.ts';
export interface CreateListingBulkCrosspostPreflightRequest {
	listingIds: Array<string>;
	filters?: CreateListingBulkDeleteRequestFilters;
	/** The marketplaces to check; omitted = every marketplace the seller has an account on. */
	platforms?: Array<string>;
}
export function CreateListingBulkCrosspostPreflightRequestFromJSON(json: any): CreateListingBulkCrosspostPreflightRequest {
	return CreateListingBulkCrosspostPreflightRequestFromJSONTyped(json, false);
}
export function CreateListingBulkCrosspostPreflightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
		'platforms': json['platforms'] ?? undefined,
	};
}
export function CreateListingBulkCrosspostPreflightRequestToJSON(value?: CreateListingBulkCrosspostPreflightRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
		'platforms': value.platforms,
	};
}
