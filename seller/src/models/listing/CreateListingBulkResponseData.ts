import { exists } from '../../runtime.ts';
import { CreateListingBulkDuplicateResponseResultsError, CreateListingBulkDuplicateResponseResultsErrorFromJSON, CreateListingBulkDuplicateResponseResultsErrorToJSON } from './CreateListingBulkDuplicateResponseResultsError.ts';
export interface CreateListingBulkResponseData {
	index: number;
	clientReferenceId?: string | null;
	status: CreateListingBulkResponseDataStatusEnum;
	httpStatus: number;
	listingId?: string | null;
	jobs?: Array<any> | null;
	skipped?: Array<any> | null;
	warnings?: Array<any> | null;
	error?: CreateListingBulkDuplicateResponseResultsError | null;
}
export enum CreateListingBulkResponseDataStatusEnum {
	Error = 'error',
	Created = 'created',
	Existing = 'existing'
}
export function CreateListingBulkResponseDataFromJSON(json: any): CreateListingBulkResponseData {
	return CreateListingBulkResponseDataFromJSONTyped(json, false);
}
export function CreateListingBulkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkResponseData {
	if (json == null) return json;
	return {
		'index': json['index'],
		'clientReferenceId': json['clientReferenceId'] ?? undefined,
		'status': json['status'],
		'httpStatus': json['httpStatus'],
		'listingId': json['listingId'] ?? undefined,
		'jobs': json['jobs'] ?? undefined,
		'skipped': json['skipped'] ?? undefined,
		'warnings': json['warnings'] ?? undefined,
		'error': !exists(json, 'error') ? undefined : CreateListingBulkDuplicateResponseResultsErrorFromJSON(json['error']),
	};
}
export function CreateListingBulkResponseDataToJSON(value?: CreateListingBulkResponseData | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'clientReferenceId': value.clientReferenceId,
		'status': value.status,
		'httpStatus': value.httpStatus,
		'listingId': value.listingId,
		'jobs': value.jobs,
		'skipped': value.skipped,
		'warnings': value.warnings,
		'error': CreateListingBulkDuplicateResponseResultsErrorToJSON(value.error),
	};
}
