export interface CreateOrderCancelResponseRefund {
	id?: string | null;
	amount: number;
	totalRefunded?: number | null;
	status?: string | null;
	rewardsReturned?: boolean | null;
}
export function CreateOrderCancelResponseRefundFromJSON(json: any): CreateOrderCancelResponseRefund {
	return CreateOrderCancelResponseRefundFromJSONTyped(json, false);
}
export function CreateOrderCancelResponseRefundFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelResponseRefund {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'amount': json['amount'],
		'totalRefunded': json['totalRefunded'] ?? undefined,
		'status': json['status'] ?? undefined,
		'rewardsReturned': json['rewardsReturned'] ?? undefined,
	};
}
export function CreateOrderCancelResponseRefundToJSON(value?: CreateOrderCancelResponseRefund | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'amount': value.amount,
		'totalRefunded': value.totalRefunded,
		'status': value.status,
		'rewardsReturned': value.rewardsReturned,
	};
}
