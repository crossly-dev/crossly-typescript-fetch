import { exists } from '../../runtime.ts';
import { CreateListingBulkUpdateResponseRows, CreateListingBulkUpdateResponseRowsFromJSON, CreateListingBulkUpdateResponseRowsToJSON } from './CreateListingBulkUpdateResponseRows.ts';
import { CreateListingBulkUpdateResponseSkipped, CreateListingBulkUpdateResponseSkippedFromJSON, CreateListingBulkUpdateResponseSkippedToJSON } from './CreateListingBulkUpdateResponseSkipped.ts';
export interface CreateListingBulkUpdateResponse {
	skipped?: CreateListingBulkUpdateResponseSkipped | null;
	rows: Array<CreateListingBulkUpdateResponseRows>;
	updated: number;
	/** One coordinator job per group of rows sharing the same ops (the job each row's marketplace push runs in). */
	bulkJobIds: Array<string>;
	/** The whole save's change set (one Undo), or null when none was recorded. */
	changeSetId?: string | null;
	success: boolean;
}
export function CreateListingBulkUpdateResponseFromJSON(json: any): CreateListingBulkUpdateResponse {
	return CreateListingBulkUpdateResponseFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateResponse {
	if (json == null) return json;
	return {
		'skipped': !exists(json, 'skipped') ? undefined : CreateListingBulkUpdateResponseSkippedFromJSON(json['skipped']),
		'rows': ((json['rows'] as Array<any>).map(CreateListingBulkUpdateResponseRowsFromJSON)),
		'updated': json['updated'],
		'bulkJobIds': json['bulkJobIds'],
		'changeSetId': json['changeSetId'] ?? undefined,
		'success': json['success'],
	};
}
export function CreateListingBulkUpdateResponseToJSON(value?: CreateListingBulkUpdateResponse | null): any {
	if (value == null) return value;
	return {
		'skipped': CreateListingBulkUpdateResponseSkippedToJSON(value.skipped),
		'rows': ((value.rows as Array<any>).map(CreateListingBulkUpdateResponseRowsToJSON)),
		'updated': value.updated,
		'bulkJobIds': value.bulkJobIds,
		'changeSetId': value.changeSetId,
		'success': value.success,
	};
}
