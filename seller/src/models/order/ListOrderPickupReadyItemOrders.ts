export interface ListOrderPickupReadyItemOrders {
	orderId: string;
	trackingNumber?: string | null;
}
export function ListOrderPickupReadyItemOrdersFromJSON(json: any): ListOrderPickupReadyItemOrders {
	return ListOrderPickupReadyItemOrdersFromJSONTyped(json, false);
}
export function ListOrderPickupReadyItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupReadyItemOrders {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'trackingNumber': json['trackingNumber'] ?? undefined,
	};
}
export function ListOrderPickupReadyItemOrdersToJSON(value?: ListOrderPickupReadyItemOrders | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'trackingNumber': value.trackingNumber,
	};
}
