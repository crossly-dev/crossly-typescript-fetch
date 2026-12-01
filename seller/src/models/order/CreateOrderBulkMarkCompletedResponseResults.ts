export interface CreateOrderBulkMarkCompletedResponseResults {
	orderId: string;
	ok: boolean;
	error?: string | null;
}
export function CreateOrderBulkMarkCompletedResponseResultsFromJSON(json: any): CreateOrderBulkMarkCompletedResponseResults {
	return CreateOrderBulkMarkCompletedResponseResultsFromJSONTyped(json, false);
}
export function CreateOrderBulkMarkCompletedResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkCompletedResponseResults {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'ok': json['ok'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateOrderBulkMarkCompletedResponseResultsToJSON(value?: CreateOrderBulkMarkCompletedResponseResults | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'ok': value.ok,
		'error': value.error,
	};
}
