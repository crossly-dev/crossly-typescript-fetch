export interface CreateOrderBulkCancelResponseResults {
	orderId: string;
	ok: boolean;
	/** The marketplace outcome ('sent', 'failed', 'recorded_only', ...) when Crossly cancelled it. */
	platformCancel?: string | null;
	/** Major units refunded to a Crossly-marketplace buyer. */
	refundAmount?: number | null;
	error?: string | null;
	code?: string | null;
}
export function CreateOrderBulkCancelResponseResultsFromJSON(json: any): CreateOrderBulkCancelResponseResults {
	return CreateOrderBulkCancelResponseResultsFromJSONTyped(json, false);
}
export function CreateOrderBulkCancelResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseResults {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'ok': json['ok'],
		'platformCancel': json['platformCancel'] ?? undefined,
		'refundAmount': json['refundAmount'] ?? undefined,
		'error': json['error'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateOrderBulkCancelResponseResultsToJSON(value?: CreateOrderBulkCancelResponseResults | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'ok': value.ok,
		'platformCancel': value.platformCancel,
		'refundAmount': value.refundAmount,
		'error': value.error,
		'code': value.code,
	};
}
