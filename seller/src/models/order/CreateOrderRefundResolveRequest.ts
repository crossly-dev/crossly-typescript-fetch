export interface CreateOrderRefundResolveRequest {
	outcome: CreateOrderRefundResolveRequestOutcomeEnum;
	/** Dollars, when the marketplace refunded a different amount than requested. */
	amount?: number;
	platformRefundId?: string;
}
export enum CreateOrderRefundResolveRequestOutcomeEnum {
	Failed = 'failed',
	Succeeded = 'succeeded'
}
export function CreateOrderRefundResolveRequestFromJSON(json: any): CreateOrderRefundResolveRequest {
	return CreateOrderRefundResolveRequestFromJSONTyped(json, false);
}
export function CreateOrderRefundResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundResolveRequest {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
		'amount': json['amount'] ?? undefined,
		'platformRefundId': json['platformRefundId'] ?? undefined,
	};
}
export function CreateOrderRefundResolveRequestToJSON(value?: CreateOrderRefundResolveRequest | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'amount': value.amount,
		'platformRefundId': value.platformRefundId,
	};
}
