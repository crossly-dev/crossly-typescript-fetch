export interface CreateOrderRefundRequest {
	amount?: number;
	reason?: string;
}
export function CreateOrderRefundRequestFromJSON(json: any): CreateOrderRefundRequest {
	return CreateOrderRefundRequestFromJSONTyped(json, false);
}
export function CreateOrderRefundRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundRequest {
	if (json == null) return json;
	return {
		'amount': json['amount'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateOrderRefundRequestToJSON(value?: CreateOrderRefundRequest | null): any {
	if (value == null) return value;
	return {
		'amount': value.amount,
		'reason': value.reason,
	};
}
