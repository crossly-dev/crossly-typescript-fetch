import { CreateOrderBulkMarkCompletedResponseResults, CreateOrderBulkMarkCompletedResponseResultsFromJSON, CreateOrderBulkMarkCompletedResponseResultsToJSON } from './CreateOrderBulkMarkCompletedResponseResults.ts';
export interface CreateOrderBulkMarkCompletedResponse {
	updated: number;
	skipped: number;
	results: Array<CreateOrderBulkMarkCompletedResponseResults>;
}
export function CreateOrderBulkMarkCompletedResponseFromJSON(json: any): CreateOrderBulkMarkCompletedResponse {
	return CreateOrderBulkMarkCompletedResponseFromJSONTyped(json, false);
}
export function CreateOrderBulkMarkCompletedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkCompletedResponse {
	if (json == null) return json;
	return {
		'updated': json['updated'],
		'skipped': json['skipped'],
		'results': ((json['results'] as Array<any>).map(CreateOrderBulkMarkCompletedResponseResultsFromJSON)),
	};
}
export function CreateOrderBulkMarkCompletedResponseToJSON(value?: CreateOrderBulkMarkCompletedResponse | null): any {
	if (value == null) return value;
	return {
		'updated': value.updated,
		'skipped': value.skipped,
		'results': ((value.results as Array<any>).map(CreateOrderBulkMarkCompletedResponseResultsToJSON)),
	};
}
