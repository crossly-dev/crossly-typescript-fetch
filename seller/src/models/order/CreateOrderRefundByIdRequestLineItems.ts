export interface CreateOrderRefundByIdRequestLineItems {
	quantity: number;
	orderId?: string;
	amount?: number;
}
export function CreateOrderRefundByIdRequestLineItemsFromJSON(json: any): CreateOrderRefundByIdRequestLineItems {
	return CreateOrderRefundByIdRequestLineItemsFromJSONTyped(json, false);
}
export function CreateOrderRefundByIdRequestLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundByIdRequestLineItems {
	if (json == null) return json;
	return {
		'quantity': json['quantity'],
		'orderId': json['orderId'] ?? undefined,
		'amount': json['amount'] ?? undefined,
	};
}
export function CreateOrderRefundByIdRequestLineItemsToJSON(value?: CreateOrderRefundByIdRequestLineItems | null): any {
	if (value == null) return value;
	return {
		'quantity': value.quantity,
		'orderId': value.orderId,
		'amount': value.amount,
	};
}
