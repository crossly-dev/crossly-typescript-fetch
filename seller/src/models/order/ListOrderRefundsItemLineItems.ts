export interface ListOrderRefundsItemLineItems {
	/** This order's id. An order is one line, so a line item names how many of its units. */
	orderId?: string | null;
	quantity: number;
	/** Dollars for this line; defaults to the unit price × quantity. */
	amount?: number | null;
}
export function ListOrderRefundsItemLineItemsFromJSON(json: any): ListOrderRefundsItemLineItems {
	return ListOrderRefundsItemLineItemsFromJSONTyped(json, false);
}
export function ListOrderRefundsItemLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderRefundsItemLineItems {
	if (json == null) return json;
	return {
		'orderId': json['orderId'] ?? undefined,
		'quantity': json['quantity'],
		'amount': json['amount'] ?? undefined,
	};
}
export function ListOrderRefundsItemLineItemsToJSON(value?: ListOrderRefundsItemLineItems | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'quantity': value.quantity,
		'amount': value.amount,
	};
}
