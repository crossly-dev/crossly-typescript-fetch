export interface CreateOrderRefundResponse {
	refundId: string;
	amount: number;
	id: string;
	totalRefunded: number;
	remaining?: number | null;
	replayed: boolean;
}
export function CreateOrderRefundResponseFromJSON(json: any): CreateOrderRefundResponse {
	return CreateOrderRefundResponseFromJSONTyped(json, false);
}
export function CreateOrderRefundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundResponse {
	if (json == null) return json;
	return {
		'refundId': json['refundId'],
		'amount': json['amount'],
		'id': json['id'],
		'totalRefunded': json['totalRefunded'],
		'remaining': json['remaining'] ?? undefined,
		'replayed': json['replayed'],
	};
}
export function CreateOrderRefundResponseToJSON(value?: CreateOrderRefundResponse | null): any {
	if (value == null) return value;
	return {
		'refundId': value.refundId,
		'amount': value.amount,
		'id': value.id,
		'totalRefunded': value.totalRefunded,
		'remaining': value.remaining,
		'replayed': value.replayed,
	};
}
