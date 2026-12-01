import { exists } from '../../runtime.ts';
import { CreateListingBulkDuplicateResponseResultsError, CreateListingBulkDuplicateResponseResultsErrorFromJSON, CreateListingBulkDuplicateResponseResultsErrorToJSON } from './CreateListingBulkDuplicateResponseResultsError.ts';
export interface CreateListingBulkDuplicateResponseResults {
	sourceListingId: string;
	listingIds: Array<string>;
	error?: CreateListingBulkDuplicateResponseResultsError | null;
}
export function CreateListingBulkDuplicateResponseResultsFromJSON(json: any): CreateListingBulkDuplicateResponseResults {
	return CreateListingBulkDuplicateResponseResultsFromJSONTyped(json, false);
}
export function CreateListingBulkDuplicateResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDuplicateResponseResults {
	if (json == null) return json;
	return {
		'sourceListingId': json['sourceListingId'],
		'listingIds': json['listingIds'],
		'error': !exists(json, 'error') ? undefined : CreateListingBulkDuplicateResponseResultsErrorFromJSON(json['error']),
	};
}
export function CreateListingBulkDuplicateResponseResultsToJSON(value?: CreateListingBulkDuplicateResponseResults | null): any {
	if (value == null) return value;
	return {
		'sourceListingId': value.sourceListingId,
		'listingIds': value.listingIds,
		'error': CreateListingBulkDuplicateResponseResultsErrorToJSON(value.error),
	};
}
