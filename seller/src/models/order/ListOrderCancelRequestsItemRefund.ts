/** What the buyer gets back on an approve (the reported amount, else the order's sale price); null when unknown. */
export interface ListOrderCancelRequestsItemRefund {
	amount: number;
	currency?: string | null;
}
export function ListOrderCancelRequestsItemRefundFromJSON(json: any): ListOrderCancelRequestsItemRefund {
	return ListOrderCancelRequestsItemRefundFromJSONTyped(json, false);
}
export function ListOrderCancelRequestsItemRefundFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderCancelRequestsItemRefund {
	if (json == null) return json;
	return {
		'amount': json['amount'],
		'currency': json['currency'] ?? undefined,
	};
}
export function ListOrderCancelRequestsItemRefundToJSON(value?: ListOrderCancelRequestsItemRefund | null): any {
	if (value == null) return value;
	return {
		'amount': value.amount,
		'currency': value.currency,
	};
}
