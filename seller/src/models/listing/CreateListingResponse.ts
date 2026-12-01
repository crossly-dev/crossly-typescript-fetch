import { exists } from '../../runtime.ts';
import { CreateListingResponseJobs, CreateListingResponseJobsFromJSON, CreateListingResponseJobsToJSON } from './CreateListingResponseJobs.ts';
import { CreateListingResponseSkipped, CreateListingResponseSkippedFromJSON, CreateListingResponseSkippedToJSON } from './CreateListingResponseSkipped.ts';
import { CreateListingResponseWarnings, CreateListingResponseWarningsFromJSON, CreateListingResponseWarningsToJSON } from './CreateListingResponseWarnings.ts';
import { IdResponse, IdResponseFromJSON, IdResponseToJSON } from '../common/IdResponse.ts';
export interface CreateListingResponse {
	listing: IdResponse;
	/** One dispatched crosspost job per accepted platform. */
	jobs: Array<CreateListingResponseJobs>;
	/**
	 * Platforms not dispatched, and why (category gate, dropship_not_allowed_on_platform, a dispatch
	 * refusal such as validation_error "Add a weight before listing", ...). The listing itself was created.
	 */
	skipped: Array<CreateListingResponseSkipped>;
	bulkJobId?: string | null;
	clientReferenceId?: string | null;
	existing?: boolean | null;
	/** Soft item-specifics problems (strictItemSpecifics off) and eBay fields accepted but mapped or ignored. */
	warnings?: Array<CreateListingResponseWarnings> | null;
}
export function CreateListingResponseFromJSON(json: any): CreateListingResponse {
	return CreateListingResponseFromJSONTyped(json, false);
}
export function CreateListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingResponse {
	if (json == null) return json;
	return {
		'listing': IdResponseFromJSON(json['listing']),
		'jobs': ((json['jobs'] as Array<any>).map(CreateListingResponseJobsFromJSON)),
		'skipped': ((json['skipped'] as Array<any>).map(CreateListingResponseSkippedFromJSON)),
		'bulkJobId': json['bulkJobId'] ?? undefined,
		'clientReferenceId': json['clientReferenceId'] ?? undefined,
		'existing': json['existing'] ?? undefined,
		'warnings': !exists(json, 'warnings') ? undefined : (json['warnings'] === null ? null : (json['warnings'] as Array<any>).map(CreateListingResponseWarningsFromJSON)),
	};
}
export function CreateListingResponseToJSON(value?: CreateListingResponse | null): any {
	if (value == null) return value;
	return {
		'listing': IdResponseToJSON(value.listing),
		'jobs': ((value.jobs as Array<any>).map(CreateListingResponseJobsToJSON)),
		'skipped': ((value.skipped as Array<any>).map(CreateListingResponseSkippedToJSON)),
		'bulkJobId': value.bulkJobId,
		'clientReferenceId': value.clientReferenceId,
		'existing': value.existing,
		'warnings': value.warnings === undefined ? undefined : (value.warnings === null ? null : (value.warnings as Array<any>).map(CreateListingResponseWarningsToJSON)),
	};
}
