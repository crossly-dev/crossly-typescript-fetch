import { exists } from '../../runtime.ts';
import { CreateOrderBulkCancelResponseEligible, CreateOrderBulkCancelResponseEligibleFromJSON, CreateOrderBulkCancelResponseEligibleToJSON } from './CreateOrderBulkCancelResponseEligible.ts';
import { CreateOrderBulkCancelResponseIneligible, CreateOrderBulkCancelResponseIneligibleFromJSON, CreateOrderBulkCancelResponseIneligibleToJSON } from './CreateOrderBulkCancelResponseIneligible.ts';
import { CreateOrderBulkCancelResponseResults, CreateOrderBulkCancelResponseResultsFromJSON, CreateOrderBulkCancelResponseResultsToJSON } from './CreateOrderBulkCancelResponseResults.ts';
import { CreateOrderBulkCancelResponseSummary, CreateOrderBulkCancelResponseSummaryFromJSON, CreateOrderBulkCancelResponseSummaryToJSON } from './CreateOrderBulkCancelResponseSummary.ts';
export interface CreateOrderBulkCancelResponse {
	/** True when nothing was cancelled: the answer is the check alone. */
	preview: boolean;
	eligible: Array<CreateOrderBulkCancelResponseEligible>;
	ineligible: Array<CreateOrderBulkCancelResponseIneligible>;
	/** confirm only: what happened to each eligible order. */
	results?: Array<CreateOrderBulkCancelResponseResults> | null;
	summary: CreateOrderBulkCancelResponseSummary;
}
export function CreateOrderBulkCancelResponseFromJSON(json: any): CreateOrderBulkCancelResponse {
	return CreateOrderBulkCancelResponseFromJSONTyped(json, false);
}
export function CreateOrderBulkCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponse {
	if (json == null) return json;
	return {
		'preview': json['preview'],
		'eligible': ((json['eligible'] as Array<any>).map(CreateOrderBulkCancelResponseEligibleFromJSON)),
		'ineligible': ((json['ineligible'] as Array<any>).map(CreateOrderBulkCancelResponseIneligibleFromJSON)),
		'results': !exists(json, 'results') ? undefined : (json['results'] === null ? null : (json['results'] as Array<any>).map(CreateOrderBulkCancelResponseResultsFromJSON)),
		'summary': CreateOrderBulkCancelResponseSummaryFromJSON(json['summary']),
	};
}
export function CreateOrderBulkCancelResponseToJSON(value?: CreateOrderBulkCancelResponse | null): any {
	if (value == null) return value;
	return {
		'preview': value.preview,
		'eligible': ((value.eligible as Array<any>).map(CreateOrderBulkCancelResponseEligibleToJSON)),
		'ineligible': ((value.ineligible as Array<any>).map(CreateOrderBulkCancelResponseIneligibleToJSON)),
		'results': value.results === undefined ? undefined : (value.results === null ? null : (value.results as Array<any>).map(CreateOrderBulkCancelResponseResultsToJSON)),
		'summary': CreateOrderBulkCancelResponseSummaryToJSON(value.summary),
	};
}
