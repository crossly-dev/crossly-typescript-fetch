export interface CreateOrderBulkMarkShippedResponse {
	updated: number;
	/**
	 * Cancelled/refunded orders in the request that were left untouched
	 * — reported so a caller can't mistake a partial success for "all
	 * done" and miss that a closed order was in the batch.
	 */
	skipped: number;
}
export function CreateOrderBulkMarkShippedResponseFromJSON(json: any): CreateOrderBulkMarkShippedResponse {
	return CreateOrderBulkMarkShippedResponseFromJSONTyped(json, false);
}
export function CreateOrderBulkMarkShippedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkShippedResponse {
	if (json == null) return json;
	return {
		'updated': json['updated'],
		'skipped': json['skipped'],
	};
}
export function CreateOrderBulkMarkShippedResponseToJSON(value?: CreateOrderBulkMarkShippedResponse | null): any {
	if (value == null) return value;
	return {
		'updated': value.updated,
		'skipped': value.skipped,
	};
}
